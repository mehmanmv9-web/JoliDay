/* Local QR handoff and private same-Wi-Fi data channel, without a signaling server. */
let offlineQrReady;
function loadOfflineQr(){
 if(typeof qrcode==='function'&&typeof jsQR==='function')return Promise.resolve();
 if(!offlineQrReady)offlineQrReady=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='offline-qr.js';
  script.onload=resolve;
  script.onerror=()=>{script.remove();offlineQrReady=null;reject(new Error('QR'))};
  document.head.appendChild(script);
 });
 return offlineQrReady;
}
function offlineCode(kind,data){
 return 'JD1.'+b64u(new TextEncoder().encode(JSON.stringify({kind,data})));
}
function readOfflineCode(value){
 const code=String(value).trim();
 if(code.length>10000||!/^JD1\.[\w-]+$/.test(code))throw new Error('code');
 return JSON.parse(new TextDecoder().decode(ub64(code.slice(4))));
}
async function paintOfflineQR(target,code){
 target.replaceChildren();
 if(!code)return;
 try{
  if(code.length>2700)throw new Error('long QR');
  await loadOfflineQr();
  if(!target.isConnected)return;
  const qr=qrcode(0,'L');
  qr.addData(code);
  qr.make();
  const canvas=document.createElement('canvas');
  const count=qr.getModuleCount(), cell=Math.floor(320/(count+8));
  canvas.width=canvas.height=(count+8)*cell;
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','QR-код JoliDay');
  const context=canvas.getContext('2d');
  context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);
  context.fillStyle='#261927';
  for(let y=0;y<count;y++)for(let x=0;x<count;x++)if(qr.isDark(y,x))context.fillRect((x+4)*cell,(y+4)*cell,cell,cell);
  target.replaceChildren(canvas);
 }catch{target.textContent='Для этого кода используйте «Скопировать».'}
}
function bindOfflineScanner(root,receipt){
 const video=root.querySelector('video');
 const control=root.querySelector('[data-od-camera]');
 const file=root.querySelector('[data-od-image]');
 const status=root.querySelector('[data-od-scan-status]');
 const canvas=document.createElement('canvas'), context=canvas.getContext('2d',{willReadFrequently:true});
 let stream=null, loop=0, generation=0;
 const stop=()=>{
  generation++;clearTimeout(loop);stream?.getTracks().forEach(track=>track.stop());stream=null;video.srcObject=null;
  document.removeEventListener('visibilitychange',stopHidden);
  video.hidden=true;control.textContent='Сканировать камерой';
 };
 const stopHidden=()=>{if(document.hidden)stop()};
 const decode=frame=>{
  const width=frame.videoWidth||frame.width,height=frame.videoHeight||frame.height;
  if(!width||!height)return '';
  const factor=Math.min(1,960/Math.max(width,height));
  canvas.width=Math.max(1,Math.round(width*factor));canvas.height=Math.max(1,Math.round(height*factor));
  context.drawImage(frame,0,0,canvas.width,canvas.height);
  return jsQR(context.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height)?.data||'';
 };
 control.onclick=async()=>{
  if(stream){stop();return}
  if(!navigator.mediaDevices?.getUserMedia){status.textContent='Используйте снимок QR или вставьте код.';return}
  const start=++generation;
  document.addEventListener('visibilitychange',stopHidden);
  try{
   await loadOfflineQr();
   if(!root.isConnected||start!==generation)return;
   const feed=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
   if(!root.isConnected||start!==generation){feed.getTracks().forEach(track=>track.stop());return}
   stream=feed;video.srcObject=feed;video.hidden=false;await video.play();
   if(!root.isConnected||start!==generation)return;
   control.textContent='Закрыть камеру';
   status.textContent='Наведите камеру на QR-код JoliDay.';
   const frame=()=>{
    if(start!==generation)return;
    try{
     if(video.readyState>=2){
      const value=decode(video);
      if(value){stop();receipt(value);status.textContent='QR-код прочитан.';return}
     }
    }catch{stop();status.textContent='Не удалось прочитать QR-код.';return}
    loop=setTimeout(frame,190);
   };
   frame();
  }catch{if(start===generation){stop();status.textContent='Камера недоступна. Используйте снимок QR или вставьте код.'}}
 };
 file.onchange=async()=>{
  const image=file.files[0];file.value='';
  if(!image)return;
  if(image.size>12*1024*1024){status.textContent='Выберите снимок до 12 МБ.';return}
  let bitmap;
  try{
   await loadOfflineQr();bitmap=await createImageBitmap(image);
   if(!root.isConnected)return;
   const value=decode(bitmap);
   if(value){receipt(value);status.textContent='QR-код прочитан.'}
   else status.textContent='QR-код не найден на снимке.';
  }catch{status.textContent='Не удалось прочитать снимок.'}
  finally{bitmap?.close()}
 };
 return stop;
}
function offlineScannerMarkup(prefix){
 return `<div class="od-scan"><button class="act" type="button" data-od-camera>Сканировать камерой</button>
 <label class="act" for="${prefix}-image">Прочитать QR со снимка</label><input class="od-file" type="file" id="${prefix}-image" data-od-image accept="image/*">
 <video hidden muted playsinline></video><p class="j-section-note" data-od-scan-status role="status"></p></div>`;
}
async function offlineCopy(text,field,status){
 try{await navigator.clipboard.writeText(text);status.textContent='Код скопирован.'}
 catch{field.focus();field.select();status.textContent='Выделили код. Скопируйте его через меню телефона.'}
}
function gatherOfflineCandidates(peer){
 return new Promise(resolve=>{
  if(peer.iceGatheringState==='complete'){resolve();return}
  const end=()=>{
   clearTimeout(timeout);peer.removeEventListener('icegatheringstatechange',change);resolve();
  };
  const change=()=>{if(peer.iceGatheringState==='complete')end()};
  const timeout=setTimeout(end,4500);
  peer.addEventListener('icegatheringstatechange',change);
 });
}
function localPeerDescription(value,type){
 const payload=readOfflineCode(value);
 const description=payload.data;
 if(payload.kind!=='peer'||description?.type!==type||typeof description.sdp!=='string'||description.sdp.length>7000||
 !/^a=fingerprint:sha-256 (?:[0-9a-f]{2}:){31}[0-9a-f]{2}\r?$/im.test(description.sdp))throw new Error('peer');
 const lines=description.sdp.split(/\r?\n/);
 const media=lines.filter(line=>line.startsWith('m='));
 if(media.length!==1||!/^m=application \d+ UDP\/DTLS\/SCTP webrtc-datachannel$/.test(media[0])||
    lines.some(line=>line.startsWith('a=remote-candidates:')))throw Error('data channel');
 const candidates=lines.filter(line=>line.startsWith('a=candidate:'));
 const localAddress=/^(?:[a-z0-9-]+\.local|(?:10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|169\.254\.|127\.)\d[\d.]*|::1|fe80:[\da-f:]+|f[cd][\da-f]{2}:[\da-f:]*)$/i;
 const local=address=>localAddress.test(address||'');
 const connections=lines.filter(line=>line.startsWith('c='));
 if(connections.some(line=>!/^c=IN IP[46] /.test(line)||!['0.0.0.0','::'].includes(line.split(' ')[2])&&!local(line.split(' ')[2]))||
    !candidates.length||candidates.length>24||candidates.some(line=>{
     const parts=line.split(/\s+/),port=Number(parts[5]);
     return parts[6]!=='typ'||parts[7]!=='host'||!local(parts[4])||!Number.isInteger(port)||port<1||port>65535;
    }))throw new Error('network');
 return description;
}
async function offlinePairCheck(peer){
 const find=entry=>entry?.sdp.match(/^a=fingerprint:sha-256 ([\da-f:]+)\r?$/im)?.[1].toUpperCase()||'';
 const joined=[find(peer.localDescription),find(peer.remoteDescription)].sort().join('/');
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(joined));
 return String(new DataView(digest).getUint32(0)%1000000).padStart(6,'0');
}
function showOfflineNearby(){
 page('Найти рядом',`<div class="j-editorial-head"><p class="j-kicker">Семья офлайн</p><h3>Два телефона, одна сеть Wi‑Fi</h3><p>Интернет в этой сети не нужен. Откройте JoliDay на обоих телефонах и оставьте экран открытым.</p></div>
 <section class="card od-panel" id="od-peer">
  <ol class="od-steps"><li>На первом телефоне создайте приглашение.</li><li>На втором примите его и покажите ответ.</li><li>Первый телефон принимает ответ. На обоих сверьте шестизначный код.</li></ol>
  <div class="j-stage-actions"><button class="act pri" id="od-offer">Создать приглашение</button><button class="act" id="od-reset">Сбросить связь</button></div>
  <label class="lab" for="od-peer-input">Код со второго телефона</label><textarea class="inp" id="od-peer-input" rows="2" maxlength="10000" dir="ltr"></textarea>
  ${offlineScannerMarkup('od-peer')}
  <div class="j-stage-actions"><button class="act" id="od-answer">Принять приглашение</button><button class="act" id="od-finish">Принять ответ</button></div>
  <div id="od-peer-output" hidden><div class="od-qr" id="od-peer-qr"></div><textarea class="inp" id="od-peer-code" rows="2" readonly dir="ltr" aria-label="Ваш код"></textarea><button class="act" id="od-peer-copy">Скопировать код</button></div>
  <div id="od-verify" hidden><p>Сверьте код на двух экранах</p><strong id="od-check" dir="ltr"></strong> <button class="act pri" id="od-confirm">Код совпадает</button></div>
  <p class="j-section-note" id="od-peer-status" role="status">Связь не установлена.</p>
  <div id="od-peer-chat" hidden><div class="j-stage-actions"><button class="act" id="od-ring">Подать сигнал</button><button class="act" id="od-send-point">Отправить мою точку</button></div>
  <form id="od-peer-msg" class="od-form"><input class="inp" maxlength="180" placeholder="Например, я у входа" required aria-label="Сообщение"><button class="act pri">Отправить</button></form><ul class="od-messages" id="od-peer-log" aria-live="polite"></ul></div>
 </section>
 <div class="j-stage-actions"><button class="act" data-v="offlineQR">Передать сообщение или точку по QR</button><button class="act" data-v="offlineRadar">Посмотреть пример поиска</button></div>
 <p class="foot">Обнаружение через общую сеть Wi‑Fi. Гостевые сети могут изолировать телефоны. При отключённом втором телефоне доступна только ранее сохранённая точка.</p>`);
 const root=$('#od-peer'), status=$('#od-peer-status'), input=$('#od-peer-input'), output=$('#od-peer-code'), outputBox=$('#od-peer-output');
 const verify=$('#od-verify'), chat=$('#od-peer-chat'), log=$('#od-peer-log');
 let peer, channel, audio, verified=false, incoming=false, ringAt=0, busy=false, connectTimer;
 const stopScan=bindOfflineScanner(root,value=>{input.value=value});
 const say=text=>{status.textContent=text};
 const clean=()=>{
  stopScan();clearTimeout(connectTimer);const old=peer;peer=null;
  channel?.close();old?.close();channel=null;
  audio?.close().catch(()=>{});audio=null;verified=incoming=false;
  chat.hidden=true;verify.hidden=true;outputBox.hidden=true;
 };
 leaveOffline=clean;
 const add=(text,target=log)=>{
  const item=document.createElement('li');item.textContent=text;target.append(item);
  if(target.children.length>15)target.firstElementChild.remove();
 };
 const update=()=>{
  if(verified&&incoming&&channel?.readyState==='open'){verify.hidden=true;chat.hidden=false;say('Оба телефона подтвердили код. Связь установлена.')}
 };
 const signal=()=>{
  if(!audio||audio.state!=='running'||Date.now()-ringAt<4000)return;
  ringAt=Date.now();
  for(const [i,hz] of [660,880,990].entries()){
   const oscillator=audio.createOscillator(), volume=audio.createGain(), when=audio.currentTime+i*.15;
   oscillator.frequency.value=hz;oscillator.connect(volume);volume.connect(audio.destination);
   volume.gain.setValueAtTime(.16,when);volume.gain.exponentialRampToValueAtTime(.002,when+.24);
   oscillator.start(when);oscillator.stop(when+.25);
  }
 };
 const emit=packet=>{
  if(channel?.readyState!=='open')return false;
  channel.send(JSON.stringify(packet));return true;
 };
 const attach=wire=>{
  channel=wire;
  wire.onopen=async()=>{
   if(channel!==wire)return;
   clearTimeout(connectTimer);
   const code=await offlinePairCheck(peer).catch(()=>'');
   if(channel!==wire||!root.isConnected)return;
   if(!code){clean();say('Не удалось проверить связь.');return}
   $('#od-check').textContent=code;verify.hidden=false;say('Сверьте код и подтвердите связь на обоих телефонах.');
  };
  if(wire.readyState==='open')void wire.onopen();
  wire.onclose=()=>{if(channel===wire){chat.hidden=true;verify.hidden=true;say('Связь завершилась. Можно подключиться заново.')}};
  wire.onmessage=event=>{
   if(channel!==wire||typeof event.data!=='string'||event.data.length>1100)return;
   let entry;try{entry=JSON.parse(event.data)}catch{return}
   if(!entry||typeof entry!=='object')return;
   if(entry.kind==='verified'){incoming=true;update();return}
   if(!verified||!incoming)return;
   if(entry.kind==='msg'&&typeof entry.text==='string')add('Семья · '+entry.text.slice(0,180));
   if(entry.kind==='ring'){signal();add('Получен звуковой сигнал.')}
   if(entry.kind==='point'&&validOfflinePoint(entry)){
    saveOfflineLocalPoint(entry);add('Получена отметка · '+fmtD(ymdTz(Date.now(),T.dest.tz))+' '+hm(Date.now(),T.dest.tz));
   }
  };
 };
 const open=()=>{
  if(typeof RTCPeerConnection!=='function')throw new Error('browser');
  const fresh=new RTCPeerConnection({iceServers:[]});peer=fresh;
  fresh.ondatachannel=event=>{if(peer===fresh)attach(event.channel)};
  fresh.onconnectionstatechange=()=>{if(peer===fresh&&fresh.connectionState==='failed'){chat.hidden=true;verify.hidden=true;say('Телефоны не видят друг друга в этой сети. Попробуйте другую Wi‑Fi сеть.')}};
  return fresh;
 };
 const publish=async connection=>{
  await gatherOfflineCandidates(connection);
  if(peer!==connection||!root.isConnected)return;
  const {type,sdp}=connection.localDescription;
  const signaled=sdp.includes('a=end-of-candidates')?sdp:sdp+'a=end-of-candidates\r\n';
  const code=offlineCode('peer',{type,sdp:signaled});
  localPeerDescription(code,type);
  output.value=code;outputBox.hidden=false;void paintOfflineQR($('#od-peer-qr'),code);
  say(type==='offer'?'Покажите приглашение второму телефону.':'Покажите ответ первому телефону.');
 };
 const run=fn=>async()=>{
  if(busy)return;
  busy=true;try{await fn()}catch{
   if(root.isConnected)say('Код или соединение не подходят. Проверьте порядок действий и общую сеть Wi‑Fi.');
  }finally{busy=false}
 };
 $('#od-offer').onclick=run(async()=>{clean();const connection=open();attach(connection.createDataChannel('joliday'));await connection.setLocalDescription(await connection.createOffer());await publish(connection)});
 $('#od-answer').onclick=run(async()=>{const offer=localPeerDescription(input.value,'offer');clean();const connection=open();await connection.setRemoteDescription(offer);await connection.setLocalDescription(await connection.createAnswer());await publish(connection)});
 $('#od-finish').onclick=run(async()=>{
  if(!peer||peer.signalingState!=='have-local-offer')throw new Error('step');
  await peer.setRemoteDescription(localPeerDescription(input.value,'answer'));
  say('Соединяем телефоны…');
  const connection=peer;
  connectTimer=setTimeout(()=>{if(peer===connection&&channel?.readyState!=='open')say('Связь пока не установлена. Проверьте общую Wi‑Fi сеть или обменяйтесь сообщением по QR.')},14000);
 });
 $('#od-reset').onclick=()=>{clean();input.value='';output.value='';log.replaceChildren();say('Связь сброшена.')};
 $('#od-peer-copy').onclick=()=>offlineCopy(output.value,output,status);
 $('#od-confirm').onclick=async()=>{
  if(channel?.readyState!=='open')return;
  const Sound=window.AudioContext||window.webkitAudioContext;
  try{if(Sound){audio ||= new Sound();await audio.resume()}}catch{}
  if(!emit({kind:'verified'}))return;
  verified=true;say('Ждём подтверждения на втором телефоне.');update();
 };
 $('#od-ring').onclick=()=>{if(emit({kind:'ring'}))add('Сигнал отправлен.')};
 $('#od-send-point').onclick=()=>{
  if(!navigator.geolocation){say('Геолокация недоступна на этом телефоне.');return}
  const intended=channel;
  navigator.geolocation.getCurrentPosition(({coords})=>{
   if(!verified||!incoming||channel!==intended||!root.isConnected)return;
   if(emit({kind:'point',lat:+coords.latitude.toFixed(5),lng:+coords.longitude.toFixed(5),accuracy:Math.round(coords.accuracy)}))add('Ваша точка передана второму телефону.');
  },()=>say('Не удалось определить местоположение.'),{maximumAge:30000,timeout:10000});
 };
 $('#od-peer-msg').onsubmit=event=>{
  event.preventDefault();const field=event.target.querySelector('input'),text=field.value.trim();
  if(text&&emit({kind:'msg',text})){add('Вы · '+text);field.value=''}
 };
}
function validOfflinePoint(value){
 return value&&Number.isFinite(value.lat)&&Number.isFinite(value.lng)&&Math.abs(value.lat)<=90&&Math.abs(value.lng)<=180;
}
