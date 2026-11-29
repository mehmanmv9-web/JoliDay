'use strict';

const get = id => document.getElementById(id);
const auth = get('vault-auth');
const content = get('vault-content');
const status = get('vault-status');
const fileInput = get('vault-file');
const preview = get('vault-preview');
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const settingsId = 'configuration';
const marker = 'Joliday document vault v1';
const iterations = 600000;
const limit = 12 * 1024 * 1024;
let database;
let key = null;
let generation = 0;
let lockTimer;
let previewUrl;
let previewEpoch = 0;

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('joliday-private-vault', 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore('settings');
      request.result.createObjectStore('files', {keyPath:'id'});
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function dbRequest(store, mode, operation) {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(store, mode);
    const request = operation(transaction.objectStore(store));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error || request.error);
  });
}

async function deriveKey(password, salt) {
  const secret = encoder.encode(password);
  try {
    const material = await crypto.subtle.importKey('raw', secret, 'PBKDF2', false, ['deriveKey']);
    return await crypto.subtle.deriveKey({name:'PBKDF2', salt, iterations, hash:'SHA-256'},
      material, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
  } finally {
    secret.fill(0);
  }
}

async function encrypt(access, bytes, purpose) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  try {
    const cipher = await crypto.subtle.encrypt({name:'AES-GCM', iv, additionalData:encoder.encode(purpose)}, access, bytes);
    return {iv,cipher};
  } finally {
    bytes.fill(0);
  }
}

async function decrypt(access, envelope, purpose) {
  const bytes = await crypto.subtle.decrypt({name:'AES-GCM', iv:envelope.iv,
    additionalData:encoder.encode(purpose)}, access, envelope.cipher);
  return new Uint8Array(bytes);
}

async function showLock() {
  const generationAtStart = generation;
  const config = await dbRequest('settings','readonly',store => store.get(settingsId));
  if (generationAtStart !== generation || key) return;
  const creating = !config;
  auth.hidden = false;
  get('vault-auth-title').textContent = creating ? 'Создайте пароль' : 'Откройте хранилище';
  get('vault-confirm-row').hidden = !creating;
  get('vault-confirm').required = creating;
  get('vault-password').minLength = creating ? 12 : 1;
  get('vault-submit').textContent = creating ? 'Создать хранилище' : 'Разблокировать';
}

function clearPreview() {
  previewEpoch++;
  if (preview.open) preview.close();
  get('vault-preview-body').replaceChildren();
  get('vault-preview-title').textContent = 'Документ';
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = null;
}

function lock(message = '') {
  generation++;
  key = null;
  clearTimeout(lockTimer);
  clearPreview();
  content.hidden = true;
  fileInput.value = '';
  get('vault-files').replaceChildren();
  auth.reset();
  status.textContent = message;
  if (database) void showLock().catch(() => {
    status.textContent = 'Хранилище временно недоступно.';
  });
}

function resetLockTimer() {
  if (!key) return;
  clearTimeout(lockTimer);
  lockTimer = setTimeout(() => lock('Хранилище закрыто.'), 120000);
}

auth.onsubmit = async event => {
  event.preventDefault();
  const button = get('vault-submit');
  if (button.disabled) return;
  button.disabled = true;
  status.textContent = 'Разблокируем…';
  const password = get('vault-password').value;
  const repeated = get('vault-confirm').value;
  auth.reset();
  const revision = generation;
  try {
    const stored = await dbRequest('settings','readonly',store => store.get(settingsId));
    if (!stored && (password.length < 12 || password !== repeated)) {
      status.textContent = 'Введите одинаковую парольную фразу длиной от 12 символов.';
      return;
    }
    const salt = stored ? stored.salt : crypto.getRandomValues(new Uint8Array(16));
    const access = await deriveKey(password,salt);
    if (stored) {
      let check;
      try {
        check = await decrypt(access,stored.verifier,marker);
        if (decoder.decode(check) !== marker) throw new Error('Invalid password');
      } catch (error) {
        if (revision === generation) status.textContent = 'Пароль неверный или хранилище повреждено.';
        return;
      } finally {
        check?.fill(0);
      }
    } else {
      const verifier = await encrypt(access,encoder.encode(marker),marker);
      if (revision !== generation) return;
      // add() prevents a second tab from replacing a vault created concurrently.
      await dbRequest('settings','readwrite',store => store.add({salt,verifier},settingsId));
    }
    if (revision !== generation) return;
    key = access;
    auth.hidden = true;
    content.hidden = false;
    status.textContent = '';
    resetLockTimer();
    await renderFiles(access);
  } catch (error) {
    if (revision !== generation) return;
    status.textContent = 'Не удалось открыть хранилище. Попробуйте ещё раз.';
    if (!key) await showLock().catch(() => {});
  } finally {
    button.disabled = false;
  }
};

function detectType(bytes) {
  const matches = (offset, signature) => signature.every((value,index) => bytes[offset+index] === value);
  if (matches(0,[0xff,0xd8,0xff])) return 'image/jpeg';
  if (matches(0,[0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a])) return 'image/png';
  if (matches(0,[82,73,70,70]) && matches(8,[87,69,66,80])) return 'image/webp';
  if (matches(0,[37,80,68,70,45])) return 'application/pdf';
  return '';
}

fileInput.onchange = async () => {
  const [file] = fileInput.files;
  fileInput.value = '';
  const access = key;
  if (!file || !access) return;
  if (!file.size || file.size > limit) {
    status.textContent = 'Выберите непустой файл до 12 МБ.';
    return;
  }
  fileInput.disabled = true;
  status.textContent = 'Шифруем на устройстве…';
  let bytes;
  try {
    bytes = new Uint8Array(await file.arrayBuffer());
    const type = detectType(bytes);
    if (!type) {
      status.textContent = 'Формат файла не поддерживается. Выберите JPG, PNG, WebP или PDF.';
      return;
    }
    const id = crypto.randomUUID();
    const info = await encrypt(access,encoder.encode(JSON.stringify({name:file.name,type})),id+':metadata');
    const document = await encrypt(access,bytes,id+':document');
    if (key !== access) return;
    await dbRequest('files','readwrite',store => store.add({id,info,document}));
    if (key !== access) return;
    await renderFiles(access);
    status.textContent = 'Документ сохранён в зашифрованном виде.';
  } catch (error) {
    if (key === access) status.textContent = 'Не удалось сохранить документ. Проверьте свободное место.';
  } finally {
    bytes?.fill(0);
    fileInput.disabled = false;
  }
};

async function renderFiles(access) {
  const ids = await dbRequest('files','readonly',store => store.getAllKeys());
  const list = get('vault-files');
  const rows = [];
  for (const id of ids) {
    if (key !== access) return;
    const entry = await dbRequest('files','readonly',store => store.get(id));
    if (!entry) continue;
    const metadata = await decrypt(access,entry.info,id+':metadata');
    let info;
    try {
      info = JSON.parse(decoder.decode(metadata));
    } finally {
      metadata.fill(0);
    }
    const row = document.createElement('li');
    const name = document.createElement('strong');
    name.textContent = info.name;
    row.append(name,
      makeButton('Открыть', () => openPreview(access,id,info)),
      makeButton('Удалить', () => confirmRemoval(access,id,info.name),'vault-danger'));
    rows.push(row);
  }
  if (key !== access) return;
  list.replaceChildren(...rows);
  get('vault-empty').hidden = rows.length > 0;
}

function makeButton(label, action, extra = '') {
  const button = document.createElement('button');
  button.textContent = label;
  button.className = 'vault-secondary '+extra;
  button.onclick = action;
  return button;
}

async function openPreview(access,id,info) {
  clearPreview();
  const pending = previewEpoch;
  let bytes;
  try {
    const entry = await dbRequest('files','readonly',store => store.get(id));
    if (!entry || key !== access || pending !== previewEpoch) return;
    bytes = await decrypt(access,entry.document,id+':document');
    if (key !== access || pending !== previewEpoch) return;
    previewUrl = URL.createObjectURL(new Blob([bytes], {type:info.type}));
    const holder = get('vault-preview-body');
    if (info.type === 'application/pdf') {
      const pdf = document.createElement('iframe');
      pdf.title = 'Просмотр PDF';
      pdf.setAttribute('sandbox','');
      pdf.src = previewUrl;
      const copy = document.createElement('a');
      copy.className = 'vault-secondary';
      copy.href = previewUrl;
      copy.download = info.name;
      copy.textContent = 'Скачать незашифрованную копию PDF';
      holder.replaceChildren(pdf,copy);
    } else {
      const image = document.createElement('img');
      image.src = previewUrl;
      image.alt = 'Копия документа';
      holder.replaceChildren(image);
    }
    get('vault-preview-title').textContent = info.name;
    preview.showModal();
  } catch (error) {
    if (key === access) status.textContent = 'Этот документ не удалось открыть.';
  } finally {
    bytes?.fill(0);
  }
}

function confirmRemoval(access,id,name) {
  clearPreview();
  get('vault-preview-title').textContent = 'Удалить документ?';
  const description = document.createElement('p');
  description.textContent = 'Копия «'+name+'» будет удалена из хранилища.';
  get('vault-preview-body').replaceChildren(description, makeButton('Удалить копию',async () => {
    if (key !== access) return;
    try {
      await dbRequest('files','readwrite',store => store.delete(id));
      clearPreview();
      await renderFiles(access);
      if (key === access) status.textContent = 'Копия удалена.';
    } catch (error) {
      if (key === access) status.textContent = 'Не удалось удалить копию.';
    }
  },'vault-danger'));
  preview.showModal();
}

get('vault-lock').onclick = () => lock('Хранилище закрыто.');
get('vault-close-preview').onclick = clearPreview;
preview.addEventListener('cancel',event => {event.preventDefault();clearPreview()});
document.addEventListener('visibilitychange',() => {
  // A system file picker can briefly hide this page.
  if (document.hidden && document.activeElement !== fileInput) lock();
});
window.addEventListener('pagehide',() => lock());
document.addEventListener('pointerdown',resetLockTimer);
document.addEventListener('keydown',resetLockTimer);

(async () => {
  if (!window.isSecureContext || !window.crypto?.subtle || !window.indexedDB) {
    status.textContent = 'Для хранилища нужен современный браузер и защищённое соединение HTTPS.';
    return;
  }
  try {
    database = await openDatabase();
    await showLock();
  } catch (error) {
    status.textContent = 'Браузер не разрешил сохранить данные на устройстве.';
  }
})();
