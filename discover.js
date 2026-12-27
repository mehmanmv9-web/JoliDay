/* Shared navigation, map previews and the trip's local record of visits. */
const tripIconPaths={
 delighted:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M7 9l2 2 2-2m2 0 2 2 2-2M8 15q4 5 8 0',
 happy:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M8 9h.01m8 0h.01m-8 6q4 5 8 0',
 surprise:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M7 9h2m6 0h2m-7 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0',
 rest:'M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12z M16 4v4m-2-2h4',
 sun:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19',
 rain:'M5 14a4 4 0 1 1 .5-8A6 6 0 0 1 17 6a4 4 0 0 1 2 8z M8 17l-1 3m6-3-1 3m6-3-1 3',
 party:'M3 21l4-13 9 9z M13 4v3m5 2h3m-3-5-2 2m2 8 3 1',
 beach:'M2 12a10 10 0 0 1 20 0z M12 12v8m-9 1h18m-9-18c-3 2-4 5-4 9m4-9c3 2 4 5 4 9',
 favorite:'M12 21l-8-8a5 5 0 0 1 8-6 5 5 0 0 1 8 6z',
 budget:'M3 6h17v14H3z m0 0 14-3m-2 10h6v4h-6z',
 clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l3 2',
 bag:'M4 8h16v13H4z M8 8V4h8v4',
 help:'M12 3l9 5v5c0 4-4 7-9 9-5-2-9-5-9-9V8z M12 8v5m0 3v.01',
 globe:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20M12 2a6 10 0 0 0 0 20 6 10 0 0 0 0-20z',
 home:'M3 10l9-7 9 7v10H3z M9 20v-6h6v6',map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15m6-12v15',
 chat:'M4 5h16v11H9l-5 4z M8 9h8m-8 3h5',kids:'M6 8a3 3 0 1 1 3-4m9 4a3 3 0 1 0-3-4M12 4c5 0 8 3 8 8s-3 8-8 8-8-3-8-8 3-8 8-8z M9 11h.01m6 0h.01m-5 4q2 2 4 0',
 cab:'M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0z M4 21v-2a8 5 0 0 1 16 0v2',
 food:'M4 3v7a3 3 0 0 0 6 0V3M7 3v18m12 0V3q-5 2-5 9h5',
 shop:'M4 8h16l1 13H3z M8 10V7a4 4 0 0 1 8 0v3',sight:'M12 22s6-5 6-11a6 6 0 1 0-12 0c0 6 6 11 6 11z M12 9a2 2 0 1 0 .01 0',
 plan:'M5 5h14v16H5z M8 3v4m8-4v4M5 10h14m-10 5h6',
 hotel:'M3 20V8m18 12v-7H3m3 0V9h5v4m0 0v-4h6a4 4 0 0 1 4 4',
 language:'M3 5h11M8 2v3M5 7q0 5 8 8m-1-10q0 7-9 11m9 4 4-9 5 9m-7-3h5',
 flight:'M2 12l8 2 5 7h2l-2-8 6-6a2 2 0 0 0-3-3l-6 6-8-2z',walk:'M11 5a2 2 0 1 0 .01 0m0 4-3 5-4 2m7-7 4 4h4m-8-4-1 7 5 5m-5-5-4 5',
 diary:'M6 3h13v18H6a3 3 0 0 1 0-6h13M6 3a3 3 0 0 0-3 3v12m6-9h7',
 photo:'M3 7h5l2-3h4l2 3h5v13H3z M9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 plus:'M12 5v14M5 12h14',more:'M4 12h.01M12 12h.01M20 12h.01',tools:'M4 4h6v6H4z m10 0h6v6h-6z M4 14h6v6H4z m10 0h6v6h-6z'
};
const tripIconName={unifiedMap:'map',unifiedKids:'kids',meetings:'plan',ideas:'sight',installHelp:'help',time:'clock',favorites:'favorite',weather:'sun',sun:'sun',docs:'diary',plan:'plan',exp:'budget',money:'budget',prices:'budget',card:'photo',budget:'budget',offline:'bag',pack:'bag',facts:'diary',rules:'help',emb:'help',notif:'clock',share:'chat',taxi:'map',sights:'sight',myplan:'plan',today:'plan',days:'plan',trans:'language',phrases:'language',road:'map',driver:'map',near:'sight',pretty:'photo',album:'photo',film:'photo',explore:'time',memoryMap:'diary',familyChoice:'kids',fam:'kids',tours:'walk'};
const journalMoods={
 '😍':['delighted','В восторге'],'😊':['happy','Радостно'],'🤩':['surprise','Удивительно'],'😴':['rest','Устали'],
 '🥵':['sun','Жарко'],'🌧️':['rain','Дождливо'],'🎉':['party','Праздник'],'🍽️':['food','Вкусно'],'🏖️':['beach','Отдых']
};
const titleIcons={'✈️':'flight','🗓️':'plan','💼':'bag','🏛️':'sight','☀️':'sun','🪶':'diary','🧳':'bag','🛍️':'shop','🚤':'beach','🚕':'map','🗳️':'chat','🔔':'clock','📷':'photo','📔':'diary','📎':'diary','📍':'sight','📋':'plan','📅':'plan','💱':'budget','💰':'budget','💬':'language','💌':'chat','👨‍👩‍👧':'kids','🧑‍🤝‍🧑':'kids','👤':'cab','🏨':'hotel','🆘':'help','⚖️':'help','🧸':'kids','🏷️':'shop','📲':'chat','📇':'cab'};
function titleWithIcon(title){
 const found=Object.keys(titleIcons).find(sign=>title.startsWith(sign));
 return found?`<span class="j-title-icon" aria-hidden="true">${tripIcon(titleIcons[found])}</span>${title.slice(found.length).trim()}`:title;
}
function tripIcon(name){
 return '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle class="ti-dot" cx="17.5" cy="6.5" r="5.5" stroke="none"/><path d="'+(tripIconPaths[tripIconName[name]||name]||tripIconPaths.tools)+'"/></svg>';
}

function visitState(trip){
 return LS.get('place_visits_'+trip.id,{days:{},photos:{}});
}
function recordVisit(trip,place,day=tripDay(trip)){
 if(!place||day<trip.from||day>trip.to||!Number.isFinite(place.lat)||!Number.isFinite(place.lng))return;
 const state=visitState(trip);
 const visits=state.days[day]||[];
 if(visits.some(item=>item.id===place.id)){toast('Место уже в дневнике');return}
 state.days[day]=[...visits,place];
 LS.set('place_visits_'+trip.id,state);
 toast('Место добавлено в дневник');
}
function movingDirections(origin,stops,mode,finish){
 const points=[...stops];
 const destination=finish||points.pop();
 const ll=p=>p.lat+','+p.lng;
 const query=new URLSearchParams({api:'1',origin:ll(origin),destination:ll(destination),travelmode:mode});
 if(points.length)query.set('waypoints',points.map(ll).join('|'));
 return 'https://www.google.com/maps/dir/?'+query;
}

function mapCoordinates(points,width,height){
 const first=points[0];
 const wrap=(lng,base)=>((lng-base+540)%360)-180;
 const normalized=points.map(p=>{
  const angle=Math.max(-85,Math.min(85,p.lat))*Math.PI/180;
  return [(first.lng+wrap(p.lng,first.lng)+180)/360,(1-Math.asinh(Math.tan(angle))/Math.PI)/2];
 });
 const x=normalized.map(p=>p[0]),y=normalized.map(p=>p[1]);
 const left=Math.min(...x),right=Math.max(...x),top=Math.min(...y),bottom=Math.max(...y);
 const scale=Math.min((width-82)/Math.max(1e-6,right-left),(height-82)/Math.max(1e-6,bottom-top));
 const zoom=Math.max(1,Math.min(17,Math.floor(Math.log2(scale/256))));
 const tileCount=2**zoom, world=256*tileCount;
 return {zoom,tileCount,world,x0:(left+right)*world/2-width/2,y0:(top+bottom)*world/2-height/2,normalized};
}

function paintTripMap(element,points,{route=false,street=false,select=()=>{}}={}){
 const width=element.clientWidth||320,height=element.clientHeight||220;
 const valid=points.filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lng));
 if(!valid.length){element.hidden=true;return}
 element.hidden=false;
 const {zoom,tileCount,world,x0,y0,normalized}=mapCoordinates(valid,width,height);
 const fit=normalized.map(([x,y])=>[x*world-x0,y*world-y0]);
 const showTiles=street&&navigator.onLine&&!ECO();
 let tiles='';
 if(showTiles){
  const tileUrl=document.querySelector('meta[name="joliday-map-tiles"]')?.content||'https://tile.openstreetmap.org';
  for(let y=Math.floor(y0/256);y<=Math.floor((y0+height)/256);y++){
   if(y<0||y>=tileCount)continue;
   for(let x=Math.floor(x0/256);x<=Math.floor((x0+width)/256);x++){
    const wrapped=(x%tileCount+tileCount)%tileCount;
    tiles+='<img class="j-picker-tile" alt="" aria-hidden="true" src="'+tileUrl+'/'+zoom+'/'+wrapped+'/'+y+
      '.png" style="left:'+(x*256-x0)+'px;top:'+(y*256-y0)+'px" width="256" height="256" decoding="async">';
   }
  }
 }
 element.innerHTML=tiles+(route&&fit.length>1?'<svg viewBox="0 0 '+width+' '+height+'" class="j-map-trace" aria-hidden="true"><polyline points="'+fit.map(p=>p.join(',')).join(' ')+'"/></svg>':'')+
  fit.map(([x,y],i)=>'<button type="button" class="j-picker-pin" data-map-point="'+i+'" style="left:'+x+'px;top:'+y+'px" aria-label="'+esc(valid[i].name)+'" aria-pressed="false">'+(i+1)+'</button>').join('')+
  (showTiles?'<a class="j-map-attribution" translate="no" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>':'<span class="j-map-attribution">Схема</span>');
 element.onclick=event=>{
  const marker=event.target.closest('[data-map-point]');
  if(marker)select(Number(marker.dataset.mapPoint));
 };
}
function selectTripPin(element,index){
 element.querySelectorAll('[data-map-point]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
}

function showMemoryMap(){
 const trip=T;
 let day=tripDay(trip), selected=0, photos=[], urls=[];
 page('Дневник на карте',`<div class="j-memory-controls">
  <label>День поездки${plannerDateInput(trip,day,'j-memory-day')}</label>
  <button class="act" type="button" id="j-memory-notes">Заметки дня</button><button class="act pri" data-v="film">Собрать фильм</button>
 </div><label class="act j-memory-add" for="j-memory-add">Добавить фото этого дня</label>
 <input class="j-film-files" id="j-memory-add" type="file" accept="image/*" multiple>
 <p class="j-section-note">Добавляйте свои снимки или фото с разрешением автора.</p><p class="j-section-note" id="j-memory-status" role="status"></p><div id="j-memory-content"></div>`);
 const root=$('#j-memory-content'), date=$('#j-memory-day');
 $('#j-memory-notes').onclick=()=>VIEWS.diary(day);
 const add=$('#j-memory-add'), status=$('#j-memory-status');
 add.onchange=async()=>{
  const files=[...add.files].slice(0,12), chosenDay=day;
  if(!files.length)return;
  add.value='';add.disabled=true;
  let added=0;
  for(const file of files){
   if(!file.type.startsWith('image/')||file.size>20*1024*1024)continue;
   try{
    const blob=await shrink(file);
    if(!blob)continue;
    const photo={id:crypto.randomUUID(),trip:trip.id,blob,ts:Date.now(),day:chosenDay,n:'',e:''};
    await phPut(photo);
    photos.push(photo);added++;
   }catch{}
  }
  if(!root.isConnected)return;
  add.disabled=false;
  status.textContent=added?'Фото добавлено на выбранный день.':'Не удалось добавить фото. Выберите изображения до 20 МБ.';
  render();
 };
 const clearPhotos=()=>{urls.forEach(url=>URL.revokeObjectURL(url));urls=[]};
 leaveMemory=clearPhotos;
 const render=()=>{
  if(!root.isConnected||SCR!=='page'||T!==trip)return;
  clearPhotos();
  const state=visitState(trip);
  const visits=state.days[day]||[];
  const candidates=(plannerState(trip).days[day]||[]).filter(p=>Number.isFinite(p.lat)&&!visits.some(v=>v.id===p.id));
  const frames=photos.filter(p=>p.day===day);
  const point=visits[selected];
  const figure=(photo,linked)=>{
   const url=URL.createObjectURL(photo.blob);urls.push(url);
   return `<figure class="j-memory-photo"><button type="button" data-memory-photo="${esc(photo.id)}" aria-label="Открыть фото"><img src="${url}" alt="" loading="lazy"></button>
    ${visits.length?`<select class="inp" data-memory-link="${esc(photo.id)}" aria-label="Привязать фото к месту"><option value="">Привязать к месту</option>${visits.map((p,i)=>`<option value="${i}" ${p.id===linked?'selected':''}>${esc(p.name)}</option>`).join('')}</select>`:''}</figure>`;
  };
  root.innerHTML=`<div class="j-picker-map" id="j-memory-map" aria-label="Схема посещённых мест" ${visits.length?'':'hidden'}></div>
   ${visits.length?`<div class="j-memory-stops">${visits.map((p,i)=>`<button class="act" data-memory-stop="${i}" aria-pressed="${i===selected}">${i+1} · ${esc(p.name)}</button>`).join('')}</div>`:
    '<p class="card">Отметьте посещённое место в плане дня или в поиске. Здесь появится маршрут.</p>'}
   ${point?`<div class="card j-memory-point"><h3>${esc(point.name)}</h3><div class="j-stage-actions">${plannerLink(point)}<button class="act" type="button" data-memory-unmark>Убрать отметку</button></div>
    <div class="j-memory-photos">${frames.filter(p=>state.photos[p.id]?.place===point.id&&state.photos[p.id]?.day===day).map(p=>figure(p,point.id)).join('')}</div></div>`:''}
   ${candidates.length?`<details class="j-memory-plans"><summary>Отметить место из плана</summary>${candidates.map((p,i)=>`<button class="act" data-memory-visit="${i}">${esc(p.name)}</button>`).join('')}</details>`:''}
   <h3>Фото дня</h3><div class="j-memory-photos">${frames.filter(p=>!state.photos[p.id]?.place||state.photos[p.id]?.day!==day).map(p=>figure(p,'')).join('')}</div>
   ${frames.length?'':'<p class="j-section-note">В альбоме пока нет фото за этот день.</p>'}
   <button class="act" data-v="album">Открыть фотоальбом</button>`;
  const activate=index=>{selected=index;render()};
  if(visits.length){
   const map=root.querySelector('#j-memory-map');
   const area=offlineArea(trip);
   if(area&&visits.every(visit=>onOfflineMap(area,visit))){
    map.className='od-street-map';
    map.setAttribute('aria-label','Карта посещённых мест');
    renderOfflineStreetMap(map,area,visits,{select:activate,selected,route:true,labels:false});
   }else{
    paintTripMap(map,visits,{route:true,select:activate});
    selectTripPin(map,selected);
   }
   map.insertAdjacentHTML('afterend','<p class="j-section-note">Линия соединяет посещённые места по прямой.</p>');
  }
  root.onclick=event=>{
   const stop=event.target.closest('[data-memory-stop]');
   if(stop){activate(Number(stop.dataset.memoryStop));return}
   const photo=event.target.closest('[data-memory-photo]');
   if(photo){showFull('<img class="j-memory-enlarged" src="'+photo.querySelector('img').src+'" alt="Фото поездки">');return}
   const mark=event.target.closest('[data-memory-visit]');
   if(mark){recordVisit(trip,candidates[Number(mark.dataset.memoryVisit)],day);render();return}
   if(point&&event.target.closest('[data-memory-unmark]')){
    state.days[day]=visits.filter(p=>p.id!==point.id);
    for(const [id,link] of Object.entries(state.photos))if(link.day===day&&link.place===point.id)delete state.photos[id];
    LS.set('place_visits_'+trip.id,state);
    selected=0;render();
   }
  };
  root.onchange=event=>{
   const select=event.target.closest('[data-memory-link]');
   if(!select)return;
   const id=select.dataset.memoryLink;
   if(select.value==='')delete state.photos[id];
   else{
    const index=Number(select.value);
    state.photos[id]={day,place:visits[index].id};
    selected=index;
   }
   LS.set('place_visits_'+trip.id,state);
   render();
  };
 };
 date.onchange=()=>{if(date.validity.valid){day=date.value;selected=0;render()}};
 render();
 phList(trip.id).then(items=>{photos=[...new Map([...items,...photos].map(photo=>[photo.id,photo])).values()];render()}).catch(()=>{});
}

function installDiscovery(){
 VIEWS.memoryMap=showMemoryMap;
 document.querySelectorAll('#tabs [data-tab]').forEach(button=>{
  button.querySelector('i').innerHTML=tripIcon(button.dataset.tab);
 });
 document.addEventListener('click',event=>{
  const category=event.target.closest('[data-discover]');
  if(category&&T){placeCatalog(category.dataset.discover);return}
  const control=event.target.closest('[data-direct-plan],[data-record-visit]');
  if(!control||!T)return;
  const place=JSON.parse(control.dataset.directPlan||control.dataset.recordVisit);
  if(control.hasAttribute('data-record-visit'))recordVisit(T,place);
  else if(appendPlannedPlace(T,place,tripDay(T)))toast('Место добавлено в план · '+fmtD(tripDay(T)));
 });
}

function discoverActions(place,{visit=true}={}){
 const data=esc(JSON.stringify(place));
 return '<button class="act" type="button" data-direct-plan="'+data+'">В план</button>'+
   (visit?'<button class="act j-compact-visit" type="button" data-record-visit="'+data+'">Отметить посещение</button>':'');
}
