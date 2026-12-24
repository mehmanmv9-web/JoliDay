/* Nearby ideas, family choice, and the offline driver card. */
const exploreTags={
 any:'Любой вариант',food:'Поесть',kids:'С детьми',inside:'Под крышей',
 culture:'Культура',outside:'Прогуляться'
};
const exploreIndoor=new Set(['museum','mall','show','food','culture']);
const exploreOutdoor=new Set(['park','view','beach']);
const exploreDwell={food:45,kids:55,museum:50,mall:40,show:65,beach:35,park:25,view:25,sight:35};

function explorePlaces(trip) {
 const cache=trip.cache||{}, results=new Map();
 const put=(item,kind,stamp)=>{
  const place=plannerPlace(item);
  if(!place || !Number.isFinite(place.lat))return;
  const existing=results.get(place.id);
  const indoor=exploreIndoor.has(kind)||item.a==='restaurant'||item.a==='cafe';
  const record={...place,kind,indoor,outdoor:exploreOutdoor.has(kind),
   family:kind==='kids'||kind==='park'||kind==='beach',hrs:item.hrs||'',hoursAt:stamp||0,rank:item.s||0};
  if(!existing)results.set(place.id,record);
  else if(record.hrs&&record.hoursAt>=existing.hoursAt)results.set(place.id,{...existing,hrs:record.hrs,hoursAt:record.hoursAt});
 };
 for(const [kind,entry] of Object.entries(cache.near||{})){
  if(['food','halal','home','kids','museum','sight','beach','mall','culture'].includes(kind)){
   const key=kind==='halal'||kind==='home'?'food':kind;
   for(const item of entry.d||[])put(item,key,entry.t);
  }
 }
 for(const item of cache.pool?.d||[])put(item,item.k||'sight',cache.pool.t);
 for(const item of (cache.sights||[]).filter(place=>suggestedPlace(place.t)))put(item,'sight',0);
 return [...results.values()];
}

function basicOpeningHours(schedule,now,tz) {
 const value=schedule.trim();
 if(value==='24/7')return true;
 if(!value)return null;
 const names=['Mo','Tu','We','Th','Fr','Sa','Su'];
 const clock=tzParts(now,tz);
 const day=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(clock.weekday);
 const minute=Number(clock.hour)%24*60+Number(clock.minute);
 if(day<0)return null;
 const rules=value.split(';').map(text=>text.trim());
 let opens=false;
 for(const rule of rules){
  const firstTime=rule.search(/\d/);
  if(firstTime<0)return null;
  const weekdays=rule.slice(0,firstTime).trim()||'Mo-Su';
  const ranges=rule.slice(firstTime).split(',').map(part=>part.trim());
  const timeRange=/^(?:[01]\d|2[0-3]):[0-5]\d-(?:(?:[01]\d|2[0-3]):[0-5]\d|24:00)$/;
  if(ranges.some(part=>!timeRange.test(part)))return null;
  const days=new Set();
  for(const part of weekdays.split(',')){
   if(!/^(Mo|Tu|We|Th|Fr|Sa|Su)(-(Mo|Tu|We|Th|Fr|Sa|Su))?$/.test(part.trim()))return null;
   const [start,end]=part.trim().split('-');
   let index=names.indexOf(start), last=names.indexOf(end||start);
   days.add(index);
   while(index!==last){index=(index+1)%7;days.add(index)}
  }
  const toMinute=value=>Number(value.slice(0,2))*60+Number(value.slice(3));
  for(const part of ranges){
   const [start,end]=part.trim().split('-').map(toMinute);
   if(start===end)return null;
   if(start<end && days.has(day) && minute>=start && minute<end)opens=true;
   if(start>end && ((days.has(day)&&minute>=start)||(days.has((day+6)%7)&&minute<end)))opens=true;
  }
 }
 return opens;
}

function exploreWeather(trip,now=Date.now()){
 const forecast=trip.cache?.fc;
 if(!forecast || now-forecast.t>6*3600000)return null;
 const today=ymdTz(now,trip.dest.tz), data=forecast.d?.daily;
 const index=data?.time?.indexOf(today)??-1;
 const current=forecast.d?.current;
 if(index<0&&!current)return null;
 const code=current?.weather_code;
 return {rain:code>=51&&code<=67 || code>=80&&code<=82 || code>=95 || (data?.precipitation_probability_max?.[index]||0)>=65,
  temperature:Number.isFinite(current?.temperature_2m)?Math.round(current.temperature_2m):null};
}

function exploreIdeas(trip,choices,now=Date.now()){
 const hotel=trip.hotel&&!trip.hotel.approx?trip.hotel:trip.dest;
 const weather=exploreWeather(trip,now);
 const favoriteIds=new Set(plannerState(trip).favorites.map(item=>item.id));
 const speed=choices.mode==='walk'?78:310, extra=choices.mode==='walk'?1:8;
 const ranked=[];
 for(const place of explorePlaces(trip)){
  const meters=dist(hotel.lat,hotel.lng,place.lat,place.lng);
  const travel=Math.max(3,Math.ceil(meters*1.25/speed)+extra);
  if(!choices.all&&travel*2+(exploreDwell[place.kind]||35)>choices.minutes)continue;
  if(choices.interest==='food'&&place.kind!=='food')continue;
  if(choices.interest==='kids'&&!place.family)continue;
  if(choices.interest==='inside'&&!place.indoor)continue;
  if(choices.interest==='culture'&&!['museum','culture','show','sight'].includes(place.kind))continue;
  if(choices.interest==='outside'&&!place.outdoor)continue;
  const schedule=now-place.hoursAt<=2*864e5?basicOpeningHours(place.hrs,now+travel*60000,trip.dest.tz):null;
  if(!choices.all&&schedule===false)continue;
  const wet=weather?.rain&&place.indoor;
  const family=choices.family&&place.family;
  const saved=favoriteIds.has(place.id);
  const score=(wet?18:0)+(family?12:0)+(saved?11:0)+(schedule===true?7:0)+(place.rank||0)/2-travel*.7;
  const reason=wet?'Можно укрыться от осадков':family?'Подходит для семейной остановки':saved?'Сохранено в избранном':travel<=12?'Близко к месту проживания':'Укладывается в выбранное время';
  ranked.push({...place,travel,meters,schedule,score,reason});
 }
 ranked.sort((a,b)=>b.score-a.score);
 if(choices.all)return ranked;
 const chosen=[];
 for(const place of ranked){
  if(choices.interest==='any'&&chosen.some(item=>item.kind===place.kind))continue;
  chosen.push(place);
  if(chosen.length===3)break;
 }
 for(const place of ranked){
  if(chosen.length===3)break;
  if(!chosen.includes(place))chosen.push(place);
 }
 return chosen;
}

function nextTripDeadline(trip,now){
 const today=ymdTz(now,trip.dest.tz);
 const timed=(plannerState(trip).days[today]||[]).filter(item=>/^\d{2}:\d{2}$/.test(item.time||''))
  .map(item=>({time:zoned(today+'T'+item.time,trip.dest.tz),label:item.name,point:Number.isFinite(item.lat)?item:null}));
 if(trip.back?.dep?.slice(0,10)===today)timed.push({
  time:zoned(trip.back.dep,trip.dest.tz)-180*60000,label:'Выезд перед обратным рейсом',point:null
 });
 const planned=timed.filter(item=>item.time>now).sort((a,b)=>a.time-b.time)[0];
 return planned||null;
}
function buildTimedRoutes(trip,choices,now=Date.now()){
 const origin=trip.hotel&&!trip.hotel.approx?trip.hotel:trip.dest;
 const deadline=nextTripDeadline(trip,now);
 const limit=Math.min(choices.minutes,deadline?Math.max(0,Math.floor((deadline.time-now)/60000)-10):Infinity);
 const end=deadline?.point||origin;
 const weather=exploreWeather(trip,now);
 const indoor=choices.interest==='inside'||weather?.rain&&choices.interest==='any';
 const effective={...choices,minutes:limit,interest:indoor?'inside':choices.interest};
 const speed=choices.mode==='walk'?75:310;
 const leg=(a,b)=>{
  const meters=dist(a.lat,a.lng,b.lat,b.lng);
  return meters<35?0:Math.max(2,Math.ceil(meters*1.28/speed)+(choices.mode==='walk'?1:6));
 };
 const dwell=place=>limit<=35?Math.min(18,exploreDwell[place.kind]||18):exploreDwell[place.kind]||35;
 const candidates=exploreIdeas(trip,{...effective,minutes:Math.max(limit,75),all:true},now);
 const routes=[];
 for(const start of candidates.slice(0,24)){
  let time=0, at=origin;
  const stops=[];
  const add=point=>{
   const arrive=time+leg(at,point), leave=arrive+dwell(point);
   if(leave+leg(point,end)>limit)return false;
   const scheduled=now-point.hoursAt<=2*864e5;
   const open=scheduled?basicOpeningHours(point.hrs,now+arrive*60000,trip.dest.tz):null;
   const stillOpen=scheduled?basicOpeningHours(point.hrs,now+(leave-1)*60000,trip.dest.tz):null;
   if(open===false||stillOpen===false)return false;
   stops.push({...point,arrive,leave,whenOpen:open===true&&stillOpen===true});
   time=leave;at=point;
   return true;
  };
  if(!add(start))continue;
  if(limit>=70){
   const remaining=candidates.filter(p=>p.id!==start.id).sort((a,b)=>leg(start,a)-leg(start,b)||b.score-a.score);
   for(const place of remaining){
    add(place);
    if(stops.length>=(limit>=180?3:2))break;
   }
  }
  const signature=stops.map(point=>point.id).sort().join('\u0000');
  if(!routes.some(route=>route.signature===signature))routes.push({signature,stops,total:time+leg(at,end)});
  if(routes.length===3)break;
 }
 return {routes,origin,end,deadline,limit};
}

function showExplore(initialInterest='any'){
 const trip=T, hotel=trip.hotel&&!trip.hotel.approx?trip.hotel:null;
 const weather=exploreWeather(trip);
 page('У нас есть час',`<div class="j-editorial-head"><p class="j-kicker">${esc(trip.dest.name)}</p><h3>Маршрут на свободное время</h3><p>Старт от ${esc(hotel?.name||'центра города')}${weather?.rain?' · Подбираем места под крышей при дожде':''}</p></div>
 <form class="card j-explore-form" id="j-explore-form">
 <fieldset class="j-route-durations"><legend>Сколько есть времени?</legend>
 <label><input name="time" type="radio" value="30"><span>30 минут</span></label>
 <label><input name="time" type="radio" value="60" checked><span>1 час</span></label>
 <label><input name="time" type="radio" value="240"><span>Полдня</span></label></fieldset>
 <div class="j-explore-options">
 <label>Как добраться<select class="inp" name="travel"><option value="walk">Пешком</option><option value="car">На машине</option></select></label>
 <label>Что хочется<select class="inp" name="interest">${Object.entries(exploreTags).map(([key,label])=>`<option value="${key}" ${key===initialInterest?'selected':''}>${label}</option>`).join('')}</select></label>
 <label class="j-check"><input type="checkbox" name="family" ${trip.people.some(person=>person.age!=='a')?'checked':''}> Учитывать детей</label></div>
 ${initialInterest!=='inside'?'<button class="act" type="button" id="j-route-covered">Поменять маршрут · под крышей</button>':''}
 </form><p class="j-section-note" id="j-route-deadline"></p><div id="j-explore-results" aria-live="polite"></div>
 <button class="act" id="j-explore-refresh">Обновить места рядом</button><p class="j-section-note" id="j-explore-status" role="status"></p>
 <p class="foot">Время в пути приблизительное. Перед выходом проверьте дорогу и часы работы.</p>`);
 const form=$('#j-explore-form'), holder=$('#j-explore-results'), status=$('#j-explore-status'), boundary=$('#j-route-deadline');
 const paint=()=>{
  if(!form.isConnected||T!==trip)return;
  const fields=form.elements;
  const choices={minutes:Number(fields.time.value),mode:fields.travel.value,interest:fields.interest.value,family:fields.family.checked};
  const {routes,origin,end,deadline,limit}=buildTimedRoutes(trip,choices);
  boundary.textContent=deadline?'До следующего пункта — '+limit+' мин для прогулки · '+deadline.label+' в '+hm(deadline.time,trip.dest.tz):'Время включает дорогу обратно.';
  holder.innerHTML=routes.length?routes.map((route,i)=>`<article class="card j-explore-result">
   <div class="j-explore-label">Вариант ${i+1} · около ${route.total} мин</div>
   <ol>${route.stops.map(place=>`<li><b dir="auto">${esc(place.name)}</b><small>${place.leave-place.arrive} мин на месте · ${place.whenOpen?'По графику открыто':'Часы работы уточняйте'}</small></li>`).join('')}</ol>
   <div class="j-stage-actions"><a class="act pri" href="${movingDirections(origin,route.stops,choices.mode==='walk'?'walking':'driving',end)}" target="_blank" rel="noopener noreferrer">Маршрут ↗</a>
   <button class="act" type="button" data-save-route="${i}">Маршрут в план</button></div></article>`).join(''):
   '<div class="li">Под эти условия пока нет маршрута. Попробуйте выбрать больше времени, другой способ передвижения или обновить места.</div>';
  holder.onclick=event=>{
   const target=event.target.closest('[data-save-route]');
   if(!target)return;
   const day=tripDay(trip),state=plannerState(trip),current=state.days[day]||[];
   const entries=routes[Number(target.dataset.saveRoute)].stops.filter(place=>!current.some(item=>item.id===place.id))
    .map(place=>({id:place.id,name:place.name,lat:place.lat,lng:place.lng,address:place.address}));
   if(!entries.length){toast('Этот маршрут уже в плане');return}
   state.days[day]=[...current,...entries];
   if(savePlanner(trip,state))toast('Маршрут добавлен в план · '+fmtD(day));
  };
 };
 form.onchange=paint;
 const covered=$('#j-route-covered');
 if(covered)covered.onclick=()=>{form.elements.interest.value='inside';paint()};
 const refresh=$('#j-explore-refresh');
 refresh.onclick=async()=>{
  if(!navigator.onLine){status.textContent='Для обновления нужен интернет. Сейчас показаны сохранённые места.';return}
  refresh.disabled=true;
  status.textContent='Ищем места рядом…';
  await Promise.allSettled(['food','museum','kids','sight'].map(kind=>nearLoad(kind).then(paint)));
  if(!form.isConnected)return;
  status.textContent=explorePlaces(trip).length?'Показаны места, доступные для этой поездки.':'Данных о местах пока нет. Попробуйте позже.';
  refresh.disabled=false;
 };
 paint();
 if(!explorePlaces(trip).length&&navigator.onLine)refresh.click();
}

const driverWords={
 'ru':'Пожалуйста, отвезите меня по этому адресу.', 'en':'Please take me to this address.',
 'ar':'يرجى إيصالي إلى هذا العنوان.', 'kk':'Мені осы мекенжайға апарып тастаңызшы.',
 'tr':'Lütfen beni bu adrese götürür müsünüz?', 'fr':'Pouvez-vous me conduire à cette adresse, s’il vous plaît ?',
 'es':'¿Puede llevarme a esta dirección, por favor?', 'it':'Mi può portare a questo indirizzo, per favore?',
 'de':'Bringen Sie mich bitte zu dieser Adresse.', 'th':'กรุณาพาฉันไปที่อยู่นี้',
 'vi':'Xin vui lòng đưa tôi đến địa chỉ này.', 'zh':'请带我去这个地址。',
 'ja':'この住所までお願いします。', 'ko':'이 주소로 가 주세요.', 'ka':'გთხოვთ, წამიყვანოთ ამ მისამართზე.',
 'az':'Zəhmət olmasa, məni bu ünvana aparın.', 'uz':'Iltimos, meni shu manzilga olib boring.'
};
const driverLocales={AE:'ar',EG:'ar',SA:'ar',MA:'ar',KZ:'kk',UZ:'uz',TR:'tr',AZ:'az',GE:'ka',DE:'de',ES:'es',FR:'fr',IT:'it',TH:'th',VN:'vi',CN:'zh',HK:'zh',TW:'zh',JP:'ja',KR:'ko',RU:'ru'};

function localMapPoints(points,width,height,padding){
 if(!points.length)return [];
 const ref=points[0], scale=Math.max(.1,Math.cos(ref.lat*Math.PI/180));
 const longitude=point=>(((point.lng-ref.lng+540)%360)-180)*scale;
 const xy=points.map(point=>[longitude(point),point.lat-ref.lat]);
 const xs=xy.map(p=>p[0]), ys=xy.map(p=>p[1]);
 const xMin=Math.min(...xs), yMin=Math.min(...ys);
 const dx=Math.max(...xs)-xMin,dy=Math.max(...ys)-yMin;
 const zoom=Math.min((width-padding*2)/Math.max(.002,dx),(height-padding*2)/Math.max(.002,dy));
 return xy.map(([x,y])=>[width/2+(x-xMin-dx/2)*zoom,height/2-(y-yMin-dy/2)*zoom]);
}

function guestDriverCard(){
 const trip=T, h=trip.hotel||{};
 const hasAddress=Boolean(h.localAddress||h.addr), precise=!h.approx&&Number.isFinite(h.lat)&&Number.isFinite(h.lng);
 const language=driverLocales[trip.dest.cc]||(PK()?.lang||'en').split('-')[0];
 const lang=driverWords[language]?language:'en';
 const areaPoints=precise?explorePlaces(trip).filter(place=>dist(h.lat,h.lng,place.lat,place.lng)<1700).slice(0,9):[];
 const points=precise?localMapPoints([h,...areaPoints],320,118,23):[];
 const address=h.localAddress||h.addr||'';
 showFull(`<div class="j-driver-pass">
  <p class="j-kicker">Покажите водителю</p><p class="j-driver-say notranslate" lang="${lang}" dir="auto">${esc(driverWords[lang])}</p>
  <div class="big notranslate" dir="auto">${esc(h.name&&h.name!=='Отель'?h.name:trip.dest.name)}</div>
  ${hasAddress?`<p class="j-driver-address notranslate" dir="auto">${esc(address)}</p>`:'<p>Добавьте точный адрес отеля в настройках поездки.</p>'}
  ${h.landmark?`<p class="j-driver-landmark" dir="auto">${esc(h.landmark)}</p>`:''}
  ${precise?`<div class="j-driver-map" aria-label="Офлайн-схема с точкой отеля"><span class="j-north">↑ N</span>${points.map(([x,y],i)=>`<i class="${i===0?'j-map-pin':'j-map-dot'}" style="left:${x/3.2}%;top:${y/1.18}%"></i>`).join('')}</div><p class="j-map-caption">Точка отеля · ${h.lat.toFixed(5)}, ${h.lng.toFixed(5)}</p>`:''}
  <div class="j-stage-actions">${hasAddress?'<button class="act pri" id="j-copy-address">Копировать адрес</button>':''}
  ${precise?`<a class="act" href="${gm(h.lat,h.lng)}" target="_blank" rel="noopener noreferrer">Открыть карту ↗</a>`:''}</div>
 </div>`);
 const copy=$('#j-copy-address');
 if(copy)copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(address);toast('Адрес скопирован')}
  catch(error){toast('Выделите адрес, чтобы скопировать')}
 };
}

function familyShortlist(options,votes){
 const total=votes.length;
 const selected=options.map((place,i)=>({place,i,count:votes.reduce((sum,vote)=>sum+Number(vote.picks.includes(i)),0)}));
 return {total,items:selected.filter(item=>item.count).sort((a,b)=>b.count-a.count||a.i-b.i)};
}

function familyRoute(trip,chosen){
 const origin=trip.hotel&&!trip.hotel.approx?trip.hotel:trip.dest;
 const pool=chosen.filter(place=>Number.isFinite(place.lat)&&Number.isFinite(place.lng));
 const route=[];
 let previous=origin, length=0;
 while(pool.length&&route.length<3){
  pool.sort((a,b)=>dist(previous.lat,previous.lng,a.lat,a.lng)-dist(previous.lat,previous.lng,b.lat,b.lng));
  const next=pool.shift(), leg=dist(previous.lat,previous.lng,next.lat,next.lng);
  const nextLength=length+leg;
  if((route.length+1)*45+(nextLength/310+12)>240)break;
  route.push(next);previous=next;length=nextLength;
 }
 return {route,length};
}

function showFamilyChoice(){
 const trip=T;
 const options=[...plannerState(trip).favorites,...explorePlaces(trip)].filter((place,index,all)=>all.findIndex(other=>other.id===place.id)===index).slice(0,10);
 page('Семейный выбор',`<div class="j-editorial-head"><p class="j-kicker">Общий план</p><h3>Куда идём вместе?</h3><p>Каждый может отметить несколько мест. JoliDay соберёт общий список и предложит порядок остановок.</p></div>
 <div id="j-family-current"></div>
 <details class="card j-family-create" id="j-family-create"><summary>Создать голосование</summary>
 <form id="j-family-form"><label class="lab">Вопрос<input class="inp" name="prompt" maxlength="90" placeholder="Куда пойдём завтра?"></label>
 ${options.length?`<p class="j-section-note">Выберите варианты из этой поездки.</p><div class="j-family-options">${options.map((place,i)=>`<label class="j-check"><input type="checkbox" name="option" value="${i}"> ${esc(place.name)}</label>`).join('')}</div>`:''}
 <label class="lab">Свои варианты · по одному на строку<textarea class="inp" name="custom" rows="3" maxlength="400"></textarea></label>
 <button class="act pri" type="submit">Открыть голосование</button></form></details>
 <p class="foot">Чтобы проголосовать с другого телефона, откройте ту же поездку по семейной ссылке.</p><div class="j-stage-actions"><button class="act" data-v="share">Пригласить семью</button><button class="act" id="j-family-switch">Сменить участника</button></div>`);
 const holder=$('#j-family-current'), creation=$('#j-family-create'), form=$('#j-family-form');
 const voter=me(trip);
 const member=Number.isInteger(voter.member)?voter.member:trip.people.findIndex(person=>person.n===voter.n&&person.e===voter.e);
 const identity=member>=0?'member:'+member:'uid:'+voter.uid;
 $('#j-family-switch').onclick=()=>pickMe(showFamilyChoice);
 let draft=new Set(), shown=null, dirty=false, busy=false;
 const draw=()=>{
  if(!holder.isConnected||SCR!=='page'||T!==trip)return;
  const messages=MSGS(), current=[...messages].reverse().find(msg=>msg.k==='choice-set'&&typeof msg.pid==='string'&&Array.isArray(msg.options));
  if(!current){holder.innerHTML='<p class="j-section-note">Пока открытых голосований нет.</p>';return}
  const places=current.options.slice(0,8).map(item=>item&&plannerPlace({n:item.name,lat:item.lat,lng:item.lng,addr:item.address}));
  if(places.some(place=>!place))return;
  const votes=new Map();
  for(const msg of messages){
   if(msg.k==='choice-vote'&&msg.pid===current.pid&&typeof msg.uid==='string'&&Array.isArray(msg.picks)){
    const picks=[...new Set(msg.picks)].filter(pick=>Number.isInteger(pick)&&pick>=0&&pick<places.length);
    const id=Number.isInteger(msg.member)&&msg.member>=0&&msg.member<trip.people.length?'member:'+msg.member:'uid:'+msg.uid;
    votes.set(id,{picks});
   }
  }
  if(shown!==current.pid){shown=current.pid;dirty=false}
  if(!dirty)draft=new Set(votes.get(identity)?.picks||[]);
  const {total,items}=familyShortlist(places,[...votes.values()].filter(vote=>vote.picks.length));
  const agreement=items.filter(item=>item.count===total);
  const {route,length}=familyRoute(trip,(agreement.length?agreement:items).map(item=>item.place));
  holder.innerHTML=`<section class="card j-family-ballot"><h3>${esc(current.question||'Куда идём?')}</h3><p class="j-section-note">Голосует ${esc(voter.n)} · Отметили варианты: ${total}</p>
  <div class="j-family-options">${places.map((place,i)=>`<label class="j-check"><input type="checkbox" data-family-vote="${i}" ${draft.has(i)?'checked':''}><span>${esc(place.name)}</span><small>${items.find(item=>item.i===i)?.count||0}</small></label>`).join('')}</div>
  <button class="act pri" id="j-family-submit" ${busy?'disabled':''}>Сохранить мой выбор</button></section>
  ${agreement.length?`<p class="j-section-note">Нравится всем проголосовавшим · ${agreement.map(item=>esc(item.place.name)).join(', ')}</p>`:''}
  ${route.length?`<section class="card j-family-route"><h3>${agreement.length?'Ваш маршрут':'Маршрут по популярным местам'}</h3>
  <ol>${route.map(place=>`<li>${esc(place.name)}</li>`).join('')}</ol><p class="j-section-note">${esc(dTxt(length))} по прямой между точками. Время и порядок можно уточнить в картах.</p>
  <div class="j-stage-actions"><a class="act pri" href="${familyMapLink(trip,route)}" target="_blank" rel="noopener noreferrer">Открыть маршрут ↗</a><button class="act" id="j-family-plan">Добавить в план</button></div></section>`:''}`;
  $('#j-family-submit').onclick=async()=>{
   if(busy)return;
   if(!draft.size&&!votes.get(identity))return toast('Отметьте хотя бы один вариант');
   busy=true;draw();
   try{await send({k:'choice-vote',pid:current.pid,member,picks:[...draft]});dirty=false}
   finally{busy=false;draw()}
  };
  const add=$('#j-family-plan');
  if(add)add.onclick=()=>familyPlanDialog(trip,route);
 };
 holder.onchange=event=>{
  const item=event.target.closest('[data-family-vote]');
  if(!item)return;
  const i=Number(item.dataset.familyVote);
  if(item.checked)draft.add(i);else draft.delete(i);
  dirty=true;
 };
 form.onsubmit=async event=>{
  event.preventDefault();
  if(busy)return;
  const fields=new FormData(form);
  const typed=String(fields.get('custom')).split('\n').map(n=>plannerPlace({n})).filter(Boolean);
  const chosen=[...fields.getAll('option').map(key=>options[Number(key)]),...typed].filter(Boolean);
  const unique=[...new Map(chosen.map(item=>[item.name.toLocaleLowerCase(),item])).values()].slice(0,8);
  if(unique.length<2)return toast('Добавьте хотя бы два разных места');
  busy=true;
  try{
   await send({k:'choice-set',question:String(fields.get('prompt')).trim()||'Куда идём?',options:unique,pid:crypto.randomUUID()});
   if(form.isConnected){form.reset();creation.open=false}
  }finally{busy=false;draw()}
 };
 onMsgCb=draw;
 draw();
 if(navigator.onLine){sync();live()}
}

function familyMapLink(trip,route){
 const position=place=>place.lat+','+place.lng;
 const base=trip.hotel&&!trip.hotel.approx?trip.hotel:trip.dest;
 const last=route.at(-1);
 const params=new URLSearchParams({api:'1',origin:position(base),destination:position(last),travelmode:'driving'});
 if(route.length>1)params.set('waypoints',route.slice(0,-1).map(position).join('|'));
 return 'https://www.google.com/maps/dir/?'+esc(params.toString());
}

function familyPlanDialog(trip,route){
 showFull(`<div class="j-phrase-dialog"><div class="big">Добавить маршрут</div><form class="j-add-planned" id="j-route-plan"><label>День поездки${plannerDateInput(trip,tripDay(trip))}</label><button class="act pri">Сохранить</button></form></div>`);
 $('#j-route-plan').onsubmit=event=>{
  event.preventDefault();
  const day=event.currentTarget.querySelector('input').value;
  if(!day||day<trip.from||day>trip.to)return;
  const state=plannerState(trip), current=state.days[day]||[];
  state.days[day]=[...current,...route.filter(place=>!current.some(item=>item.id===place.id))];
  if(savePlanner(trip,state)){closeFull();toast('Маршрут в вашем плане')}
 };
}

function installExperiences(){
 VIEWS.near=()=>placeCatalog();
 VIEWS.explore=showExplore;
 VIEWS.familyChoice=need(showFamilyChoice);
 VIEWS.driver=guestDriverCard;
 VIEWS.film=showTripFilm;
}
