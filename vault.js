'use strict';

const get = id => document.getElementById(id);
const auth = get('vault-auth');
const content = get('vault-content');
const status = get('vault-status');
const fileInput = get('vault-file');
const preview = get('vault-preview');
const migration = get('import');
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
  get('legacy-files').replaceChildren();
  migration.open = false;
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
    if (location.hash==='#import' && key===access) {migration.open=true;migration.scrollIntoView({block:'nearest'})}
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

async function saveEncryptedFile(access,blob,name,legacy=null) {
  if (!blob.size || blob.size>limit) throw new Error('size');
  const bytes=new Uint8Array(await blob.arrayBuffer());
  try {
    const type=detectType(bytes);
    if (!type) throw new Error('format');
    const id=crypto.randomUUID();
    const info=await encrypt(access,encoder.encode(JSON.stringify({name,type,...(legacy?{legacy}:{})})),id+':metadata');
    const document=await encrypt(access,bytes,id+':document');
    if (key!==access) throw new Error('locked');
    await dbRequest('files','readwrite',store=>store.add({id,info,document}));
  } finally {
    bytes.fill(0);
  }
}

fileInput.onchange = async () => {
  const [file]=fileInput.files;
  fileInput.value='';
  const access=key;
  if (!file||!access) return;
  fileInput.disabled=true;
  status.textContent='Шифруем на устройстве…';
  try {
    await saveEncryptedFile(access,file,file.name);
    if (key!==access) return;
    await renderFiles(access);
    if (key===access) status.textContent='Документ сохранён в зашифрованном виде.';
  } catch (error) {
    if (key===access) showSaveError(error);
  } finally {
    fileInput.disabled=false;
  }
};

function showSaveError(error) {
  status.textContent=error.message==='size'?'Выберите непустой файл до 12 МБ.':
    error.message==='format'?'Формат файла не поддерживается. Выберите JPG, PNG, WebP или PDF.':
    'Не удалось сохранить документ. Проверьте свободное место.';
}

function openLegacy() {
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('voyalo');
    request.onupgradeneeded=()=>{request.transaction.abort();resolve(null)};
    request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{
      const db=request.result;
      if (!db.objectStoreNames.contains('docs')) {db.close();resolve(null);return}
      resolve(db);
    };
  });
}

async function legacyRequest(mode,operation) {
  const db=await openLegacy();
  if (!db) return null;
  try {
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction('docs',mode);
      const result=operation(tx.objectStore('docs'));
      tx.oncomplete=()=>resolve(result());
      tx.onabort=()=>reject(tx.error);
    });
  } finally {db.close()}
}

async function renderLegacy(access) {
  if (!migration.open||key!==access) return;
  const list=get('legacy-files'), empty=get('legacy-empty');
  try {
    const entries=await legacyRequest('readonly',store=>{
      const request=store.getAll();
      return ()=>request.result;
    })||[];
    if (key!==access||!migration.open) return;
    const supported=entries.filter(entry=>entry.blob instanceof Blob && entry.blob.size>0 && entry.blob.size<=limit &&
       (/\.(?:pdf|jpe?g|png|webp)$/i.test(entry.name) || /^(?:application\/pdf|image\/(?:jpeg|png|webp))$/.test(entry.type)));
    const migrated=new Set([...get('vault-files').querySelectorAll('[data-legacy]')].map(row=>row.dataset.legacy));
    const rows=supported.map(entry=>{
      const row=document.createElement('li');
      const name=document.createElement('strong');
      name.textContent=entry.name;
      const copied=migrated.has(entry.id);
      const button=makeButton(copied?'Копия в хранилище':'Скопировать',async()=>{
        if (key!==access||button.disabled) return;
        button.disabled=true;
        status.textContent='Шифруем копию…';
        try {
          await saveEncryptedFile(access,entry.blob,entry.name,{id:entry.id,stamp:entry.t,size:entry.blob.size});
          if (key!==access) return;
          await renderFiles(access);
          if (key===access) status.textContent='Копия зашифрована. Откройте её в списке выше и проверьте перед удалением старого файла.';
        } catch (error) {
          if (key===access) {showSaveError(error);button.disabled=false}
        }
      });
      button.disabled=copied;
      row.append(name,button);
      return row;
    });
    list.replaceChildren(...rows);
    empty.textContent='Подходящих старых фото и PDF на этом устройстве нет.';
    empty.hidden=rows.length>0;
  } catch (error) {
    if (key===access) {empty.textContent='Не удалось проверить старые документы.';empty.hidden=false}
  }
}

function withFileLock(id,operation) {
  return navigator.locks ? navigator.locks.request('joliday-vault-file:'+id,operation) : operation();
}

async function removeLegacyCopy(access,id,legacy) {
  const removed=await withFileLock(id,async()=>{
    if (key!==access) return false;
    const copy=await dbRequest('files','readonly',store=>store.get(id));
    if (!copy) throw new Error('missing copy');
    const verified=await decrypt(access,copy.document,id+':document');
    verified.fill(0);
    if (key!==access) return false;
    return legacyRequest('readwrite',store=>{
      const request=store.get(legacy.id);
      let removed=false;
      request.onsuccess=()=>{
        const record=request.result;
        if (key===access && record && record.t===legacy.stamp && record.blob?.size===legacy.size) {
          store.delete(legacy.id);
          removed=true;
        }
      };
      return ()=>removed;
    });
  });
  if (key!==access) return;
  await renderLegacy(access);
  if (key===access) status.textContent=removed?'Старая копия удалена. Зашифрованная сохранена.':'Старая копия уже удалена или изменена.';
}

migration.addEventListener('toggle',()=>{
  if (migration.open&&key) void renderLegacy(key);
  else get('legacy-files').replaceChildren();
});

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
    if (info.legacy) row.dataset.legacy=info.legacy.id;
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
  if (migration.open) await renderLegacy(access);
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
    if (info.legacy) {
      const source=await legacyRequest('readonly',store=>{
        const request=store.get(info.legacy.id);
        return ()=>Boolean(request.result);
      }).catch(()=>false);
      if (key!==access||pending!==previewEpoch) return;
      if (source) holder.append(makeButton('Удалить старую копию…',()=>confirmLegacyRemoval(access,id,info.legacy),'vault-danger'));
    }
    preview.showModal();
  } catch (error) {
    if (key === access) status.textContent = 'Этот документ не удалось открыть.';
  } finally {
    bytes?.fill(0);
  }
}

function confirmLegacyRemoval(access,id,legacy) {
  clearPreview();
  get('vault-preview-title').textContent='Удалить старую копию?';
  const description=document.createElement('p');
  description.textContent='Убедитесь, что зашифрованная копия открылась и хорошо читается. Удаление старой копии необратимо.';
  get('vault-preview-body').replaceChildren(description,makeButton('Удалить старую копию',async()=>{
    clearPreview();
    try {await removeLegacyCopy(access,id,legacy)}
    catch (error) {if (key===access) status.textContent='Не удалось удалить старую копию.'}
  },'vault-danger'));
  preview.showModal();
}

function confirmRemoval(access,id,name) {
  clearPreview();
  get('vault-preview-title').textContent = 'Удалить документ?';
  const description = document.createElement('p');
  description.textContent = 'Копия «'+name+'» будет удалена из хранилища.';
  get('vault-preview-body').replaceChildren(description, makeButton('Удалить копию',async () => {
    if (key !== access) return;
    try {
      await withFileLock(id,()=>key===access?dbRequest('files','readwrite',store=>store.delete(id)):undefined);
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
