/* City cover and weather suggestions use the destination's local clock. */
const coverLabels={morning:'Утро в городе',day:'День в городе',evening:'Вечер в городе',night:'Ночь в городе'};
function cityCoverState(trip,stamp=Date.now()){
 const {dest,cache}=trip;
 const clock=tzParts(stamp,dest.tz);
 const today=clock.year+'-'+clock.month+'-'+clock.day;
 const minute=Number(clock.hour)%24*60+Number(clock.minute);
 const daily=cache?.fc?.d?.daily;
 const index=daily?.time?.indexOf(today)??-1;
 const solarTime=value=>typeof value==='string'?value.match(/T((?:[01]\d|2[0-3]):[0-5]\d)/)?.[1]||null:null;
 const sunriseTime=solarTime(daily?.sunrise?.[index]);
 const sunsetTime=solarTime(daily?.sunset?.[index]);
 const minutes=(value,fallback)=>value?Number(value.slice(0,2))*60+Number(value.slice(3)):fallback;
 const sunrise=minutes(sunriseTime,390);
 const sunset=minutes(sunsetTime,1110);
 const period=minute<sunrise-30||minute>=sunset+65?'night':
  minute<sunrise+115?'morning':minute>=sunset-55?'evening':'day';
 const light=minute>=sunrise-20&&minute<sunset+15;
 const hourColor=period==='evening'||period==='night'&&!light?'dark':'daylight';
 const fresh=cache?.fc?.t && stamp-cache.fc.t<=3*3600000;
 const current=fresh?cache.fc.d?.current:null;
 const code=Number.isFinite(current?.weather_code)?current.weather_code:null;
 const temp=Number.isFinite(current?.temperature_2m)?Math.round(current.temperature_2m):null;
 let condition='clear';
 if(code!=null){
  if(code>=95)condition='storm';
  else if(code>=71&&code<=77||code===85||code===86)condition='snow';
  else if(code>=51&&code<=67||code>=80&&code<=82)condition='rain';
  else if(code===45||code===48)condition='fog';
  else if(temp>=32)condition='heat';
  else if(code===3)condition='cloud';
 }
 const storedMarine=cache?.marine;
 const sea=storedMarine?.t&&stamp-storedMarine.t<=12*3600000?storedMarine.d?.current?.sea_surface_temperature:null;
 const degrees=value=>Number.isFinite(value)?Math.round(value)+'°':null;
 const seaTemperature=degrees(sea);
 const stats=[
  [seaTemperature?'Море':'Днём',seaTemperature||degrees(daily?.temperature_2m_max?.[index])],
  ['Ночью',degrees(daily?.temperature_2m_min?.[index])],
  ['Рассвет',sunriseTime],
  ['Закат',sunsetTime]
 ];
 const recommendation=coverRecommendation(period,condition,code,temp);
 const key=[period,hourColor,condition,code,temp,...stats.flat()].join('|');
 return {period,hourColor,light,condition,code,temp,stats,recommendation,key,sunrise,sunset,solar:!!(sunriseTime&&sunsetTime)};
}

function coverRecommendation(period,condition,code,temp){
 if(condition==='storm')return {text:'Гроза · места под крышей рядом',button:'Места под крышей',filter:'inside'};
 if(condition==='rain')return {text:'Дождь · можно укрыться рядом',button:'Места под крышей',filter:'inside'};
 if(condition==='snow')return {text:'Снег · тёплые места рядом',button:'Места под крышей',filter:'inside'};
 if(condition==='fog')return {text:'Туман · выберите место поближе',button:'Места под крышей',filter:'inside'};
 if(condition==='heat')return {text:'Жарко · прохладные места рядом',button:'Места под крышей',filter:'inside'};
 if(period==='night'||period==='evening')return {text:period==='night'?'Город зажигает огни':'Время вечерних планов',button:'Где поесть',filter:'food'};
 if(period==='morning')return {text:'Утро · время для кофе и завтрака',button:'Где позавтракать',filter:'food'};
 if(code!=null&&temp!=null&&temp>=9&&temp<=30)return {text:'Днём можно прогуляться',button:'Места для прогулки',filter:'outside'};
 return null;
}

function cityCoverPhoto(trip,state){
 const photos=cityGuide(trip.dest)?.photos;
 if(!photos)return null;
 const dark=state?.period==='night'||state?.period==='evening';
 return dark&&photos.find(photo=>photo.time==='night')||photos.find(photo=>photo.time==='day')||photos[0];
}
/* Drawn weather: shaded shapes with slow movement. The sun is the yellow dot of the JoliDay mark. */
function weatherKind(code,night=false){
 if(code==null)return night?'moon':'sun';
 if(code>=95)return 'storm';
 if(code>=71&&code<=77||code===85||code===86)return 'snow';
 if(code>=51)return 'rain';
 if(code===45||code===48)return 'fog';
 if(code===3)return 'cloud';
 return code>0?(night?'mooncloud':'suncloud'):night?'moon':'sun';
}
let weatherArtCount=0;
function weatherArt(kind){
 const uid='wx'+(++weatherArtCount);
 const cloud=(x=0,y=0,k=1)=>`<path transform="translate(${x} ${y}) scale(${k})" fill="url(#${uid}c)" d="M17 47a11 11 0 1 1 1.6-21.9A15 15 0 0 1 47.3 27 10.3 10.3 0 1 1 48 47Z"/>`;
 const rays=Array.from({length:8},(_,i)=>`<path d="M32 6v6" transform="rotate(${i*45} 32 32)"/>`).join('');
 const sun=`<g class="wx-rays" stroke="#f6cf7e" stroke-width="3.2" stroke-linecap="round">${rays}</g><circle cx="32" cy="32" r="13" fill="url(#${uid}s)"/>`;
 const moon=`<path fill="url(#${uid}s)" d="M44.5 40.500A19 19 0 0 1 24 14.5 19.5 19.5 0 1 0 44.5 40.500Z"/><path class="wx-star" fill="#fff6dd" d="m45 14 1.7 4.300L51 20l-4.3 1.700L45 26l-1.7-4.300L39 20l4.3-1.700Z"/>`;
 const small=shape=>`<g transform="translate(20 -5) scale(.72)">${shape}</g>`;
 const drops='<g class="wx-drops" stroke="#8fd0d3" stroke-width="3.2" stroke-linecap="round"><path d="m21 49-2.5 7"/><path d="m33 49-2.5 7"/><path d="m45 49-2.5 7"/></g>';
 const art={
  sun, moon, cloud:cloud(10,-7,.72)+cloud(-2,5),
  suncloud:small(sun)+cloud(-3,7,.95), mooncloud:small(moon)+cloud(-3,7,.95),
  rain:drops+cloud(0,-5), snow:'<g class="wx-drops" fill="#fff"><circle cx="20" cy="51" r="2.6"/><circle cx="32" cy="55" r="2.6"/><circle cx="44" cy="51" r="2.6"/></g>'+cloud(0,-5),
  storm:cloud(0,-6)+`<path class="wx-bolt" fill="url(#${uid}s)" d="M35 34 23 50h8l-3 12 13-17h-8l4-11Z"/>`,
  fog:cloud(0,-9)+'<g class="wx-fog" stroke="#d5e5e0" stroke-width="3.2" stroke-linecap="round"><path d="M13 46h34"/><path d="M19 53h32"/></g>'
 };
 return `<svg class="wx wx-${kind}" viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false"><defs><radialGradient id="${uid}s" cx=".34" cy=".28" r=".85"><stop stop-color="#fff0c2"/><stop offset=".45" stop-color="#f8cd78"/><stop offset="1" stop-color="#d99a3d"/></radialGradient><linearGradient id="${uid}c" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#fffdf6"/><stop offset="1" stop-color="#a9c9c6"/></linearGradient></defs>${art[kind]||art.sun}</svg>`;
}

/* A watch face for each city, light by day and dark at night. */
const dialMarks=Array.from({length:12},(_,i)=>`<path d="M50 ${i%3?13:12}v${i%3?5:9}" transform="rotate(${i*30} 50 50)" stroke-width="${i%3?1.8:3.4}"/>`).join('');
function cityDial(id,tz,label){
 return `<div class="j-dial" data-dial="${esc(tz)}"><svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <circle class="dial-face" cx="50" cy="50" r="43"/><g class="dial-marks">${dialMarks}</g>
  <path class="dial-hand" data-hand="h" d="M50 54V29" stroke-width="5.5"/><path class="dial-hand" data-hand="m" d="M50 56V18" stroke-width="3.4"/>
  <g class="dial-second"><path d="M50 60V15"/><circle cx="50" cy="50" r="4.2"/></g></svg>
  <b id="${id}">${hm(Date.now(),tz)}</b><small>${esc(label)}</small></div>`;
}
function setCityDials(root=document){
 root.querySelectorAll('[data-dial]').forEach(dial=>{
  const now=Date.now(),clock=tzParts(now,dial.dataset.dial);
  const hour=Number(clock.hour)%24,minute=Number(clock.minute),second=Math.floor(now/1000)%60;
  dial.classList.toggle('night',hour<7||hour>=19);
  dial.querySelector('[data-hand=h]').setAttribute('transform',`rotate(${hour%12*30+minute/2} 50 50)`);
  dial.querySelector('[data-hand=m]').setAttribute('transform',`rotate(${minute*6} 50 50)`);
  const hand=dial.querySelector('.dial-second');
  if(!hand.style.animationDelay)hand.style.animationDelay=`-${second}s`;
 });
}

/* The sun follows its real path between sunrise and sunset; at night the moon takes the way back. */
function sunPosition(state,trip){
 const clock=tzParts(Date.now(),trip.dest.tz),minute=Number(clock.hour)%24*60+Number(clock.minute);
 const day=minute>=state.sunrise&&minute<=state.sunset;
 const length=state.sunset-state.sunrise;
 const part=day?(minute-state.sunrise)/length:1-((minute-state.sunset+1440)%1440)/(1440-length);
 const angle=Math.PI*(1-part);
 return {day,part,x:160+140*Math.cos(angle),y:66-54*Math.sin(angle)};
}
function sunArc(state,trip){
 if(!state.solar)return '';
 const spot=sunPosition(state,trip);
 return `<svg class="j-sun-arc" data-day="${spot.day}" viewBox="0 0 320 76" fill="none" aria-hidden="true" focusable="false">
  <path class="arc-way" d="M20 66A140 54 0 0 1 300 66"/>${spot.day?`<path class="arc-done" pathLength="100" stroke-dasharray="${(spot.part*100).toFixed(1)} 200" d="M20 66A140 54 0 0 1 300 66"/>`:''}
  <path class="arc-ground" d="M4 66h312"/><circle class="arc-end" cx="20" cy="66" r="3"/><circle class="arc-end" cx="300" cy="66" r="3"/>
  <g transform="translate(${spot.x.toFixed(1)} ${spot.y.toFixed(1)})"><circle class="arc-glow" r="15"/><circle class="arc-sun" r="7.5"/></g></svg>`;
}

function renderCoverWeather(state,trip){
 const hasCurrent=state.temp!==null||state.code!==null;
 const condition=state.code!==null?WMO(state.code)[1]:'';
 const [first,night,rise,set]=state.stats;
 return `<section class="j-cover-forecast" aria-label="Погода в городе">
   <div class="j-cover-current">
    <div class="j-cover-reading">
     ${hasCurrent?weatherArt(weatherKind(state.code,!state.light)):''}
     ${state.temp!==null?`<strong dir="ltr">${state.temp}°</strong>`:''}
     <span>${condition?'Сейчас · '+esc(condition):hasCurrent?'Сейчас':'Погода пока недоступна'}</span>
    </div>
    <button class="j-cover-weather-link" type="button" data-v="weather" aria-label="Открыть прогноз погоды"><span aria-hidden="true">↗</span></button>
   </div>
   ${sunArc(state,trip)}
   <dl class="j-cover-stats">${[rise,first,night,set].map(([label,value])=>
    `<div><dt>${label}</dt><dd dir="ltr">${value||'—'}</dd></div>`).join('')}</dl>
  </section>`;
}

function renderCityCover(trip,state){
 const dest=trip.dest, pack=PK(), now=Date.now();
 const photo=!ECO()?cityCoverPhoto(trip,state):null;
 const family=trip.people.map(person=>`<span title="${esc(person.n)}">${esc(person.e)}</span>`).join('');
 const lodging=trip.hotel?.name&&!trip.hotel.approx?trip.hotel.name:dest.country;
 return `<div class="hero j-city-cover" data-period="${state.period}" data-weather="${state.condition}" data-cover-key="${esc(state.key)}">
  <div class="j-city-art" aria-hidden="true">${sceneSVG(sceneType(),!state.light,pack?.c||['#16463f','#875535','#27685d'])}</div>
  ${photo?`<img class="j-city-photo" data-time="${photo.time}" src="${esc(photo.src)}" alt="" decoding="async" fetchpriority="high">`:''}
  <div class="j-city-atmosphere" aria-hidden="true"></div>
  <div class="j-cover-masthead notranslate"><span class="j-mark" aria-hidden="true"></span>JoliDay</div>
  <div class="clk">${cityDial('ck1',dest.tz,dest.name)}${trip.home.tz!==dest.tz?cityDial('ck2',trip.home.tz,trip.home.name):''}</div>
  <div class="j-city-content">
   <div class="j-city-intro">
    <div class="j-city-period"><span>${flagE(dest.cc)} ${coverLabels[state.period]}</span></div>
    <h1>${esc(dest.name)}</h1>
    <div class="j-city-meta">${family?`<div class="fam">${family}</div>`:''}<span>${esc([lodging,trip.title].filter(Boolean).join(' · '))}</span></div>
   </div>
   ${renderCoverWeather(state,trip)}
  </div>
  ${photo?'<button class="j-city-credit" type="button" data-cover-credit hidden>Автор фото</button>':''}
 </div>`;
}

function showCoverCredit(photo,state){
 const changes=state.hourColor==='dark'?'Адаптированы размер, кадрирование и затемнение.':'Адаптированы размер и кадрирование.';
 showFull(`<div class="j-phrase-dialog"><p class="j-kicker">Фотография обложки</p><div class="big">${esc(photo.name)}</div>
 <p class="ru">${photoCredit(photo)}</p><p>${changes}</p></div>`);
}
function bindCityCover(trip,state){
 document.documentElement.classList.toggle('eco',ECO());
 const cover=$('#s-home .j-city-cover');
 if(cover)setCityDials(cover);
 const image=cover?.querySelector('.j-city-photo');
 const credit=cover?.querySelector('[data-cover-credit]');
 if(image){
  const enable=()=>{
   if(!image.naturalWidth)return;
   image.classList.add('on');
   if(credit)credit.hidden=false;
  };
  image.addEventListener('load',enable,{once:true});
  image.addEventListener('error',()=>image.remove(),{once:true});
  if(image.complete)enable();
  if(credit)credit.onclick=()=>{
   const photo=cityCoverPhoto(trip,state);
   if(photo)showCoverCredit(photo,state);
  };
 }
}

function refreshCityCover(){
 if(!T||SCR!=='home'||document.hidden)return;
 const cover=$('#s-home .j-city-cover');
 if(cover&&cover.dataset.coverKey!==cityCoverState(T).key)renderHome();
}
