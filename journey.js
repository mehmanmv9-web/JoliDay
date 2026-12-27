/* Local trip dashboard, personal itinerary, and offline readiness. */
function tripDay(trip, stamp = Date.now()) {
 const day = ymdTz(stamp, trip.dest.tz);
 return day < trip.from ? trip.from : day > trip.to ? trip.to : day;
}

function journeyPhase(trip, stamp = Date.now()) {
 const today = ymdTz(stamp, trip.dest.tz);
 const depart = trip.out?.dep ? zoned(trip.out.dep, trip.home.tz) : null;
 const arrive = trip.out?.arr ? zoned(trip.out.arr, trip.dest.tz) : null;
 if (today > trip.to) return {stage:'returned', today};
 if (depart && stamp < depart) return {stage:'before', today, depart};
 if (depart && arrive && stamp >= depart && stamp < arrive) return {stage:'transit', today};
 if (today < trip.from) return {stage:'before', today, depart};
 if (today === (trip.back?.dep?.slice(0,10) || trip.to) && trip.from !== trip.to) return {stage:'return', today};
 if (today === (trip.out?.arr?.slice(0,10) || trip.from)) return {stage:'arrival', today};
 return {stage:'stay', today};
}

function journeyCard(trip) {
 const {stage,today,depart} = journeyPhase(trip);
 const hotel = trip.hotel || {};
 const address = hotel.localAddress || hotel.addr;
 let heading, note, actions, detail = '';
 if (stage === 'before') {
  const flight = trip.out?.no ? 'Рейс '+trip.out.no : 'Дата начала поездки';
  heading = 'Подготовка к поездке';
  note = depart ? flight+' · '+fmtD(trip.out.dep.slice(0,10))+' в '+trip.out.dep.slice(11,16)+' · '+trip.home.name : fmtD(trip.from);
  detail = depart ? '<strong class="j-stage-time" id="trip-countdown" aria-label="До вылета">'+esc(journeyCountdown(depart))+'</strong>' : '';
  actions = '<button class="act pri" data-v="flight">Рейс и чек-лист</button><button class="act" data-v="offline">Готовность офлайн</button>';
 } else if (stage === 'arrival' || stage === 'transit') {
  heading = stage === 'transit' ? 'В пути' : 'День заезда';
  note = hotel.name && hotel.name !== 'Отель' ? hotel.name : 'Добавьте данные отеля, чтобы показать их водителю.';
  detail = (address ? '<span dir="auto">'+esc(address)+'</span>' : '')+
    (hotel.checkIn ? '<span>Заселение с '+esc(hotel.checkIn)+' по местному времени</span>' : '');
  actions = (address ? '<button class="act pri" data-v="driver">Показать водителю</button>' : '<button class="act pri" data-v="hotel">Мой отель</button>')+
    '<button class="act" data-v="road">Из аэропорта</button>';
 } else if (stage === 'return' || stage === 'returned') {
  heading = stage === 'return' ? 'День отъезда' : 'Поездка завершена';
  note = stage === 'return' && trip.back?.dep ? (trip.back.no ? 'Рейс '+trip.back.no+' · ' : '')+'вылет в '+trip.back.dep.slice(11,16)+' по местному времени' : fmtD(trip.to);
  actions = stage === 'return' ? '<button class="act pri" data-v="flight">Обратный рейс</button><button class="act" data-v="docs">Документы</button>' :
    '<button class="act pri" data-v="memoryMap">Дневник на карте</button><button class="act" data-tab="cab">Мои поездки</button>';
 } else {
  const weather = fcDay(today);
  const entries = plannerState(trip).days[today] || [];
  const next=nextTripDeadline(trip,Date.now());
  heading = 'Сегодня в поездке';
  note = fmtD(today)+(weather ? ' · '+weather.mx+'° / '+weather.mn+'° · '+WMO(weather.c)[1] : '');
  detail = next ? '<span>Далее · '+esc(hm(next.time,trip.dest.tz)+' · '+next.label)+'</span>' : entries.length ? '<span>В вашем плане · '+esc(entries[0].name)+'</span>' : '';
  actions = '<button class="act pri" data-v="myplan">План на сегодня</button><button class="act" data-v="favorites">Избранное</button>';
 }
 return '<section class="card j-stage" data-stage="'+stage+'"><p class="j-step">'+esc(fmtD(today))+'</p><h2>'+heading+'</h2><p>'+esc(note)+'</p>'+
   (detail ? '<div class="j-stage-detail">'+detail+'</div>' : '')+'<div class="j-stage-actions">'+actions+'</div></section>';
}

function journeyCountdown(timestamp) {
 const minutes = Math.ceil((timestamp-Date.now())/60000);
 if (minutes <= 0) return 'Время вылета наступило';
 const days = Math.floor(minutes/1440), hours = Math.floor(minutes/60)%24;
 return 'До вылета '+[days ? days+' дн.' : '', hours ? hours+' ч' : '', !days ? minutes%60+' мин' : ''].filter(Boolean).join(' ');
}

function plannerState(trip) {
 const state = LS.get('plan_v1_'+trip.id, {});
 return {favorites:Array.isArray(state.favorites)?state.favorites:[], days:state.days||{}};
}

function savePlanner(trip,state) {
 const storageKey = 'voy_plan_v1_'+trip.id;
 try { localStorage.setItem(storageKey,JSON.stringify(state)); return true; }
 catch (error) { toast('Не удалось сохранить план на устройстве'); return false; }
}

function plannerPlace(place) {
 const name = String(place.n || place.t || '').trim().slice(0,120);
 if (!name) return null;
 const lat = place.lat, lng = place.lng;
 const hasPoint = Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat)<=90 && Math.abs(lng)<=180;
 const point = hasPoint ? {lat,lng} : {};
 const id = name.toLocaleLowerCase()+'|'+(hasPoint?lat.toFixed(4)+','+lng.toFixed(4):'');
 return {id,name,...point, address:String(place.addr||'').slice(0,250)};
}

function plannerSaveButton(place) {
 const safe = plannerPlace(place);
 if (!safe) return '';
 const selected = plannerState(T).favorites.some(entry=>entry.id===safe.id);
 return '<button class="act j-save-place" type="button" data-save-place="'+esc(JSON.stringify(safe))+
  '" aria-pressed="'+selected+'">'+(selected?'В избранном':'Сохранить себе')+'</button>'+
  unifiedPlaceButton(T,place);
}

function plannerDateInput(trip,day,id='') {
 return '<input type="date" class="inp"'+(id?' id="'+id+'"':'')+' min="'+esc(trip.from)+'" max="'+esc(trip.to)+'" value="'+esc(day)+'" required>';
}

function plannerLink(place) {
 return Number.isFinite(place.lat) && Number.isFinite(place.lng) ?
  '<a class="act" href="'+gm(place.lat,place.lng)+'" target="_blank" rel="noopener noreferrer">На карте ↗</a>' : '';
}

function appendPlannedPlace(trip,place,day) {
 if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || day<trip.from || day>trip.to) return false;
 const state = plannerState(trip);
 const list = state.days[day] || [];
 if (list.some(item=>item.id===place.id)) {toast('Это место уже есть в плане на этот день');return false}
 state.days[day] = [...list,place];
 return savePlanner(trip,state);
}

function showFavoritePlaces() {
 const trip = T;
 page('Избранные места','<div id="j-favorites"></div>');
 const root = $('#j-favorites');
 const paint = () => {
  const favorites = plannerState(trip).favorites;
  root.innerHTML = '<p class="j-section-note">Места сохраняются на этом устройстве. Добавьте их в нужный день или откройте на карте.</p>'+
   (favorites.length ? favorites.map(place=>'<div class="card j-plan-card"><b>'+esc(place.name)+'</b>'+
    (place.address?'<p>'+esc(place.address)+'</p>':'')+
    '<form class="j-add-planned" data-add-plan="'+esc(place.id)+'"><label>День'+plannerDateInput(trip,tripDay(trip))+'</label>'+
    '<button class="act pri">Добавить в план</button></form><div class="j-stage-actions">'+plannerLink(place)+
    '<button class="act" data-remove-favorite="'+esc(place.id)+'">Убрать из избранного</button></div></div>').join('') :
    '<div class="li">Сохраняйте места из карты, списка рядом с отелем или автоматической программы.</div>')+
    '<div class="acts2"><button class="act" data-tab="map">Карта</button><button class="act" data-v="myplan">Мой план</button></div>';
 };
 root.onsubmit = event => {
  const form = event.target.closest('[data-add-plan]');
  if (!form) return;
  event.preventDefault();
  const place = plannerState(trip).favorites.find(item=>item.id===form.dataset.addPlan);
  if (place && appendPlannedPlace(trip,place,form.querySelector('input').value)) toast('Место добавлено в план');
 };
 root.onclick = event => {
  const remove = event.target.closest('[data-remove-favorite]');
  if (!remove) return;
  const state = plannerState(trip);
  state.favorites=state.favorites.filter(place=>place.id!==remove.dataset.removeFavorite);
  if (savePlanner(trip,state)) paint();
 };
 paint();
}

function showPersonalPlan() {
 const trip = T;
 let day = tripDay(trip);
 page('Мой план','<div id="j-planner"></div>','plan');
 const root = $('#j-planner');
 const paint = () => {
  const places = plannerState(trip).days[day] || [];
  const meetings=unifiedMeetings(trip).filter(m=>m.d===day);
  root.innerHTML = '<label class="lab" for="j-plan-day">День поездки</label>'+plannerDateInput(trip,day,'j-plan-day')+
   '<div class="u-home-actions"><button class="act" data-v="meetings">＋ Встреча / событие</button><button class="act" data-v="ideas">Идеи</button></div>'+
   meetings.map(m=>'<div class="card u-agenda-row"><span>'+esc(m.t)+'</span><div><b>'+esc(m.n)+'</b><small>Встреча · '+esc(m.a||'')+'</small><button class="act" data-u-ics="'+esc(String(m.id))+'">В календарь (.ics)</button></div></div>').join('')+
   '<ol class="j-personal-list">'+places.map((place,i)=>'<li class="card j-plan-card"><b>'+esc(place.name)+'</b>'+
    (place.address?'<p>'+esc(place.address)+'</p>':'')+
    '<label class="j-planner-time">Время (по желанию)<input class="inp" type="time" data-plan-time="'+i+'" value="'+esc(place.time||'')+'"></label>'+
    '<div class="j-stage-actions">'+plannerLink(place)+
    (Number.isFinite(place.lat)?'<button class="act" data-plan-visited="'+i+'">Посетили</button>':'')+
    '<button class="act" data-reorder="up" data-plan-index="'+i+'"'+(i===0?' disabled':'')+' aria-label="Выше: '+esc(place.name)+'">↑</button>'+
    '<button class="act" data-reorder="down" data-plan-index="'+i+'"'+(i===places.length-1?' disabled':'')+' aria-label="Ниже: '+esc(place.name)+'">↓</button>'+
    '<button class="act" data-reorder="remove" data-plan-index="'+i+'">Убрать</button></div></li>').join('')+'</ol>'+
   (!places.length?'<p class="j-section-note">В этом дне пока нет мест. Добавьте своё или выберите из избранного.</p>':'')+
   '<form id="j-manual-place" class="j-add-planned"><label>Своё место<input class="inp" name="place" maxlength="120" required placeholder="Например, завтрак у моря"></label><button class="act pri">Добавить</button></form>'+
   '<div class="acts2"><button class="act" data-v="favorites">Избранное</button><button class="act" data-v="plan">Автопрограмма</button></div>';
 };
 root.onchange = event => {
  const field=event.target;
  if(field.id==='j-plan-day'&&field.value&&field.validity.valid){day=field.value;paint();$('#j-plan-day').focus();return}
  if(!field.hasAttribute('data-plan-time'))return;
  const state=plannerState(trip), entry=state.days[day]?.[Number(field.dataset.planTime)];
  if(entry){entry.time=field.value;savePlanner(trip,state)}
 };
 root.onsubmit = event => {
  event.preventDefault();
  const place=plannerPlace({n:event.target.elements.place.value});
  if (place && appendPlannedPlace(trip,place,day)) paint();
 };
 root.onclick = event => {
  const visited=event.target.closest('[data-plan-visited]');
  if(visited){recordVisit(trip,plannerState(trip).days[day][Number(visited.dataset.planVisited)],day);return}
  const button=event.target.closest('[data-reorder]');
  if (!button) return;
  const state=plannerState(trip), list=state.days[day]||[];
  const index=Number(button.dataset.planIndex);
  if (!list[index]) return;
  if (button.dataset.reorder==='remove') list.splice(index,1);
  else {
   const target=index+(button.dataset.reorder==='up'?-1:1);
   if (!list[target]) return;
   [list[index],list[target]]=[list[target],list[index]];
  }
  if (savePlanner(trip,state)) paint();
 };
 paint();
}

function showMapPlaces(category, onPlaces) {
 const trip = T;
 const root = $('#j-map-places');
 const lists = trip.cache?.near || {};
 const draw = records => {
  if (T!==trip || SCR!=='map' || !root.isConnected || root.dataset.category!==category) return;
  const unique=new Map();
  for(const item of records){
   const safe=plannerPlace(item);
   if(safe&&!unique.has(safe.id))unique.set(safe.id,{item,safe});
   if(unique.size>=8)break;
  }
  const places=[...unique.values()];
  onPlaces?.(places.map(record=>record.safe));
  root.innerHTML = '<h3>Места в этой области</h3>'+(places.length?places.map(({item,safe})=>
   '<div class="li j-map-place"><b>'+esc(safe.name)+'</b><div class="j-stage-actions">'+plannerLink(safe)+plannerSaveButton(item)+'</div></div>').join(''):
   '<p class="j-section-note">По этой категории пока нет сохранённых мест. Выберите другую категорию или откройте избранное.</p>')+
   '<button class="act" data-v="favorites">Избранные места</button>';
 };
 root.dataset.category=category;
 const cached = category ? lists[category]?.d : [...plannerState(trip).favorites.map(item=>({n:item.name,lat:item.lat,lng:item.lng,addr:item.address})), ...(trip.cache?.pool?.d||[])];
 draw(cached || []);
 if (category && !cached && navigator.onLine) {
  root.insertAdjacentHTML('afterbegin','<p class="j-section-note">Загружаем места рядом…</p>');
  nearLoad(category).then(draw,()=>draw([]));
 }
}

/* Offline readiness is reported by the active service worker, not a stale duplicate manifest. */
async function offlineWorkerCommand(type,onProgress){
 if(!navigator.serviceWorker||!window.caches||!window.MessageChannel)throw Error('Офлайн-хранилище не поддерживается этим браузером.');
 // An installed worker can cache assets even before it controls this tab.
 let reg=await navigator.serviceWorker.getRegistration();
 if(!reg?.active)reg=await Promise.race([navigator.serviceWorker.ready,new Promise(resolve=>setTimeout(()=>resolve(null),9000))]);
 if(!reg?.active)throw Error('Офлайн-модуль ещё устанавливается. Откройте JoliDay снова и повторите.');
 const channel=new MessageChannel();
 return new Promise((resolve,reject)=>{
  let finished=false;
  const cleanup=()=>{finished=true;clearTimeout(timer);channel.port1.close()};
  const timer=setTimeout(()=>{if(finished)return;cleanup();reject(Error('Офлайн-модуль не ответил. Обновите страницу и попробуйте снова.'))},type==='JOLIDAY_OFFLINE_DOWNLOAD'?105000:7000);
  channel.port1.onmessage=event=>{
   const data=event.data;
   if(finished||!data)return;
   if(data.kind==='progress'){onProgress?.(data);return;}
   if(data.kind==='result'&&data.protocol===1){cleanup();resolve({...data,controlled:Boolean(navigator.serviceWorker.controller)});return;}
   if(data.kind==='error'){cleanup();reject(Error(data.message||'Не удалось проверить офлайн-пакет.'))}
  };
  try{reg.active.postMessage({type},[channel.port2])}
  catch(error){cleanup();reject(error)}
 });
}
function countLocalTripData(trip,persisted){
 if(!trip)return {tripSaved:false,documents:null,hasStoredHotel:false,hasPlan:false,planned:0,meetings:0,favorites:0,nearby:0,places:0,autoPlaces:0,weather:false,rates:false};
 const planner=plannerState(trip),days=Object.values(planner.days||{}).filter(Array.isArray);
 const planned=days.reduce((sum,list)=>sum+list.length,0);
 const localCache=persisted?.cache||{};
 const categories=Object.values(localCache.near||{}).filter(c=>Array.isArray(c?.d)&&c.d.length>0);
 const meetings=LS.get('meet_'+trip.id,[]);
 return {tripSaved:Boolean(persisted),hasStoredHotel:Boolean(persisted?.hotel?.localAddress||persisted?.hotel?.addr),
  hasPlan:planned>0,planned,meetings:Array.isArray(meetings)?meetings.length:0,favorites:planner.favorites.length,
  nearby:categories.length,places:categories.reduce((n,c)=>n+c.d.length,0),autoPlaces:Array.isArray(localCache.pool?.d)?localCache.pool.d.length:0,
  weather:Boolean(localCache.fc?.d),rates:Boolean(localCache.rates?.r),documents:null};
}
async function readOfflineReadiness(trip){
 let assets=null,assetError='';
 try{assets=await offlineWorkerCommand('JOLIDAY_OFFLINE_STATUS')}catch(error){assetError=error.message}
 const saved=LS.get('trips',[]),persisted=trip&&Array.isArray(saved)?saved.find(t=>t.id===trip.id):null;
 const data=countLocalTripData(trip,persisted);
 if(trip)try{data.documents=(await docList(trip.id)).filter(entry=>entry.blob instanceof Blob&&entry.blob.size>0).length}catch{}
 return {...data,assets,assetError,shell:Boolean(assets?.coreReady&&assets?.controlled)};
}
async function offlineProbe() {
 if(!navigator.onLine)return false;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),3500);
 try{
  const url=new URL('editorial.css',location.href);
  url.searchParams.set('joliday-check',Date.now());
  const response=await fetch(url,{cache:'no-store',signal:controller.signal});
  return response.ok;
 }catch{return false}finally{clearTimeout(timer)}
}
function showOfflineReadiness(autoDownload=false) {
 const trip=T||null;
 page('Скачать для работы офлайн', '<div class="card"><b style="font-size:20px">Ваш путеводитель без интернета</b><p>Скачайте приложение, разговорник, фото городов, карту-демо и другие встроенные ресурсы. Полный набор — примерно до 9 МБ; уже сохранённые ресурсы повторно не скачиваются. Если открыта поездка, проверим её сохранённые данные и документы на этом устройстве.</p>'+
  '<button class="bigbtn" style="width:100%;min-height:64px;font-size:18px;font-weight:900;background:#145b50;color:white;margin-top:8px" id="j-off-save">⬇ Скачать для работы офлайн</button>'+
  '<div id="j-off-progressbox" hidden><progress id="j-off-progress" style="width:100%;margin-top:14px" value="0" max="1" aria-label="Скачанные ресурсы"></progress><p id="j-off-count" role="status"></p></div>'+
  '<button class="act" style="width:100%;margin-top:10px" id="j-off-check">Проверить сохранённое</button>'+
  '<p class="foot" id="j-off-note" role="status"></p></div>'+
  '<div class="card" id="j-offline-report" aria-live="polite"><p>Проверяем сохранённые данные…</p></div>'+
  '<div class="li"><b>Паспорта и документы</b><p>Оригиналы не отправляются в сеть. Хранилище паспортов отдельное: проверьте нужную копию после разблокировки. Локальные файлы остаются в этом браузере.</p><a class="act" href="vault.html">Хранилище паспортов</a></div>'+
  '<div class="li"><b>Что не работает без интернета</b><p>Живые карты и навигация, новые места и цены, актуальная погода, отправка семейного чата/SOS через интернет, внешние билеты и услуги. Сохранённый прогноз — не текущий. Звонки зависят от сети. Офлайн-карта района в примерах — демо, а не карта любой страны.</p></div>'+
  '<p class="foot">Добавьте JoliDay на экран «Домой», проверьте его в авиарежиме. Не очищайте данные сайта. Браузер может освобождать хранилище при нехватке места. Чувствительные файлы не копируются в публичный кэш.</p>',trip?'more':'home');
 const report=$('#j-offline-report'),note=$('#j-off-note'),save=$('#j-off-save'),check=$('#j-off-check'),progressbox=$('#j-off-progressbox'),progress=$('#j-off-progress'),count=$('#j-off-count');
 let checkId=0,busy=false;
 const displayProgress=(state)=>{
  if(!progressbox.isConnected||!Number.isFinite(state?.total)||state.total<=0)return;
  progressbox.hidden=false;progress.max=state.total;progress.value=Math.min(state.done,state.total);
  count.textContent=state.done+' из '+state.total+' ресурсов сохранено'+(state.failed?' · не удалось '+state.failed:'');
 };
 const paint=async probe=>{
  const checkRun=++checkId;
  const [state,online]=await Promise.all([readOfflineReadiness(trip),probe?offlineProbe():Promise.resolve(null)]);
  if(!report.isConnected||checkRun!==checkId)return state;
  const a=state.assets;
  if(a)displayProgress(a);
  const row=(label,ready,details)=>'<li><span>'+label+'</span><strong class="'+(ready?'j-ready':'')+'">'+details+'</strong></li>';
  report.innerHTML='<p class="j-step">'+(online===null?'Проверено на устройстве':online?'Интернет доступен':'Сервер недоступен · проверены локальные данные')+'</p>'+
   '<ul class="j-offline-list">'+
   row('Приложение и разговорник',state.shell,state.shell?'Сохранены':a?.coreReady?'Ресурсы сохранены · переоткройте приложение':'Офлайн-кэш не готов')+
   row('Все встроенные ресурсы и фото',a?.allReady,a?a.done+' / '+a.total:'Не удалось проверить')+
   (trip?row('Поездка на устройстве',state.tripSaved,state.tripSaved?'Сохранена':'Не найдена в локальном хранилище')+
   row('Адрес отеля',state.hasStoredHotel,state.hasStoredHotel?'Сохранён':'Не указан')+
   row('План поездки',state.hasPlan,state.planned+' мест')+
   row('Встречи и события',state.meetings>0,String(state.meetings))+
   row('Избранные места',state.favorites>0,String(state.favorites))+
   row('Подборки мест поблизости',state.nearby>0,state.nearby+' категорий · '+state.places+' записей')+
   row('Места автопрограммы',state.autoPlaces>0,String(state.autoPlaces))+
   row('Последний прогноз / курс',state.weather||state.rates,[state.weather?'Погода сохранена':'Погоды нет',state.rates?'курс сохранён':'курса нет'].join(' · '))+
   row('Документы поездки',state.documents>0,state.documents===null?'Не удалось проверить':state.documents+' локальных копий'):'')+
   '</ul>'+(trip?'':'<p>Откройте или создайте поездку, чтобы проверить её план и документы.</p>')+
   (state.assetError?'<p class="foot">'+esc(state.assetError)+'</p>':'')+
   (a?.allReady&&!state.shell?'<p class="foot">Закройте и снова откройте JoliDay, затем проверьте в авиарежиме.</p>':'');
  if(!busy&&a?.allReady)save.textContent='↻ Обновить для работы офлайн';
  return state;
 };
 check.onclick=()=>paint(true);
 save.onclick=async()=>{
  if(busy)return;
  busy=true;save.disabled=true;check.disabled=true;checkId++;
  try{
   // Save only data already loaded by normal app usage. Never start bulk map/geocode/API refreshes here.
   if(trip&&T?.id===trip.id)saveTrips();
   note.textContent='Проверяем и сохраняем встроенные ресурсы…';
   // Request durable browser storage only from this explicit download action; unsupported/declined is normal.
   let storagePersistent=false;
   try{storagePersistent=Boolean(await navigator.storage?.persist?.())}catch{}
   await offlineWorkerCommand('JOLIDAY_OFFLINE_STATUS'); // fail fast if an older worker has not updated yet
   const result=await offlineWorkerCommand('JOLIDAY_OFFLINE_DOWNLOAD',displayProgress);
   displayProgress(result);
   const state=await paint(false);
   if(!note.isConnected)return;
   if(result.allReady&&state?.shell)note.textContent='Все встроенные ресурсы сохранены. '+(trip?(state.tripSaved?'Локальная поездка найдена. ':'Поездка в локальном хранилище не найдена. '):'')+'Проверьте повторное открытие в авиарежиме.';
   else if(result.allReady)note.textContent='Ресурсы сохранены. Переоткройте JoliDay и проверьте офлайн.';
   else note.textContent='Скачано частично: '+result.done+' из '+result.total+'. Подключитесь к интернету и повторите. Сохранённые ресурсы не удаляются.';
   if(!storagePersistent)note.textContent+=' Браузер не подтвердил постоянное хранение.';
  }catch(error){if(note.isConnected)note.textContent=error.message||'Не удалось скачать. Попробуйте ещё раз при подключении.';await paint(false)}
  finally{busy=false;save.disabled=false;check.disabled=false;const state=await paint(false);if(state?.assets?.allReady&&save.isConnected)save.textContent='↻ Обновить для работы офлайн'}
 };
 paint(false);
 if(autoDownload&&!navigator.connection?.saveData&&!['slow-2g','2g'].includes(navigator.connection?.effectiveType))void save.onclick();
}

function installJourneyFeatures() {
 VIEWS.myplan=showPersonalPlan;
 VIEWS.favorites=showFavoritePlaces;
 VIEWS.offline=()=>showOfflineReadiness(false);
 VIEWS.offlineDownload=()=>showOfflineReadiness(true);
 document.addEventListener('click', event=>{
  const button=event.target.closest('[data-save-place]');
  if (!T||!button) return;
  const trip=T, place=JSON.parse(button.dataset.savePlace), state=plannerState(trip);
  const saved=state.favorites.some(item=>item.id===place.id);
  state.favorites=saved?state.favorites.filter(item=>item.id!==place.id):[...state.favorites,place];
  if (!savePlanner(trip,state)) return;
  for (const peer of document.querySelectorAll('[data-save-place]')) {
   if (JSON.parse(peer.dataset.savePlace).id!==place.id) continue;
   peer.setAttribute('aria-pressed',String(!saved));
   peer.textContent=saved?'В избранное':'В избранном';
  }
  toast(saved?'Место убрано из избранного':'Место сохранено в избранное');
 });
 setInterval(()=>{
  if(!T||SCR!=='home')return;
  const current=$('#s-home .j-stage');
  if(current?.dataset.stage!==journeyPhase(T).stage){renderHome();return}
  const countdown=$('#trip-countdown');
  if(countdown&&T.out?.dep)countdown.textContent=journeyCountdown(zoned(T.out.dep,T.home.tz));
 },30000);
}
