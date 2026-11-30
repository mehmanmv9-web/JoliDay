/* City cover and weather suggestions use the destination's local clock. */
const coverLabels={morning:'Утро в городе',day:'День в городе',evening:'Вечер в городе',night:'Ночь в городе'};
const coversForCities={
 almaty:{
  daylight:{src:'cover-almaty-day.jpg',page:'https://commons.wikimedia.org/wiki/File:Almaty_Skyline.jpg',author:'Dauren Nabijan',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',resized:true},
  dark:{src:'cover-almaty-night.jpg',page:'https://commons.wikimedia.org/wiki/File:Night_Almaty_seen_from_a_Kok_Tobe_viewpoint.jpg',author:'Vmenkov',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',resized:true}
 },
 dubai:{
  daylight:{src:'cover-dubai-day.jpg',page:'https://commons.wikimedia.org/wiki/File:Dubai%27s_skyline_at_dawn.jpg',author:'Jan Michael Pfeiffer',license:'CC BY-SA 2.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/2.0/',resized:true},
  dark:{src:'cover-dubai-night.jpg',page:'https://commons.wikimedia.org/wiki/File:Dubai_city_at_night.jpg',author:'Amzexplorersfamily',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',resized:true}
 }
};
const coverSearches=new Set();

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
 return {period,hourColor,light,condition,code,temp,stats,recommendation,key};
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

function coverCity(trip){
 const name=(trip.dest.name+' '+(trip.cache?.enName||'')).toLocaleLowerCase();
 if(/\balmaty\b|алматы|алма-ата/u.test(name))return 'almaty';
 if(/\bdubai\b|дубай|دبي/u.test(name))return 'dubai';
 return '';
}

function cityCoverPhoto(trip,state){
 return coversForCities[coverCity(trip)]?.[state.hourColor]||trip.cache?.cityCover?.[state.hourColor]?.photo||null;
}

function coverWeatherIcon(state){
 const art={
  moon:'M20 15.2A8.8 8.8 0 0 1 8.8 4 8.8 8.8 0 1 0 20 15.2Z',
  cloud:'M5 17a4 4 0 1 1 .45-7.98A6 6 0 0 1 17 9a4 4 0 1 1 1 8Z',
  snow:'M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5',
  fog:'M3 8h13a2 2 0 0 0 0-4M2 12h18a2 2 0 0 1 0 4h-3M5 16h8m-9 4h13',
  storm:'M6 14a4 4 0 1 1 0-8 6 6 0 0 1 11 0 4 4 0 1 1 1 8h-2m-4-3-4 6h4l-1 5 5-7h-4'
 };
 let icon=state.condition;
 if(icon==='clear')icon=state.period==='night'?'moon':state.code>0?'cloud':'sun';
 if(icon==='heat')icon='sun';
 if(art[icon])return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+art[icon]+'"/></svg>';
 return tripIcon(icon);
}

function renderCoverWeather(state){
 const hasCurrent=state.temp!==null||state.code!==null;
 const condition=state.code!==null?WMO(state.code)[1]:'';
 return `<section class="j-cover-forecast" aria-label="Погода в городе">
   <div class="j-cover-current">
    <div class="j-cover-reading">
     ${hasCurrent?coverWeatherIcon(state):''}
     ${state.temp!==null?`<strong dir="ltr">${state.temp}°</strong>`:''}
     <span>${condition?'Сейчас · '+esc(condition):hasCurrent?'Сейчас':'Погода пока недоступна'}</span>
    </div>
    <button class="j-cover-weather-link" type="button" data-v="weather" aria-label="Открыть прогноз погоды"><span aria-hidden="true">↗</span></button>
   </div>
   <dl class="j-cover-stats">${state.stats.map(([label,value])=>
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
  ${photo?`<img class="j-city-photo" src="${esc(photo.src)}" alt="" decoding="async" fetchpriority="high">`:''}
  <div class="j-city-atmosphere" aria-hidden="true"></div>
  <div class="j-cover-masthead notranslate"><span class="j-mark" aria-hidden="true"></span>JoliDay</div>
  <div class="clk"><div><b id="ck1">${hm(now,dest.tz)}</b><small>Время в городе</small></div>
   ${trip.home.tz!==dest.tz?`<div><b id="ck2">${hm(now,trip.home.tz)}</b><small>${esc(trip.home.name)}</small></div>`:''}</div>
  <div class="j-city-content">
   <div class="j-city-intro">
    <div class="j-city-period"><span>${flagE(dest.cc)} ${coverLabels[state.period]}</span></div>
    <h1>${esc(dest.name)}</h1>
    <div class="j-city-meta">${family?`<div class="fam">${family}</div>`:''}<span>${esc([lodging,trip.title].filter(Boolean).join(' · '))}</span></div>
   </div>
   ${renderCoverWeather(state)}
  </div>
  ${photo?'<button class="j-city-credit" type="button" data-cover-credit hidden>Фото</button>':''}
 </div>`;
}

function showCoverCredit(photo){
 const note=photo.resized?' · адаптировано по размеру для обложки':'';
 showFull(`<div class="j-phrase-dialog"><p class="j-kicker">Фотография обложки</p><div class="big">${esc(photo.author)}</div>
  <p class="ru">${esc(photo.license+note)}</p><div class="acts2">
   <a class="act pri" href="${esc(photo.page)}" target="_blank" rel="noopener noreferrer">Оригинал ↗</a>
   <a class="act" href="${esc(photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">Лицензия ↗</a>
  </div></div>`);
}

function bindCityCover(trip,state){
 document.documentElement.classList.toggle('eco',ECO());
 const cover=$('#s-home .j-city-cover');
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
   if(photo)showCoverCredit(photo);
  };
 }
 if(!image)requestCityCoverPhoto(trip,state.hourColor);
}

function externalCoverUrl(value,host){
 try{
  const url=new URL(value);
  return url.protocol==='https:'&&url.hostname===host?url.href:'';
 }catch(error){return ''}
}

function openCoverLicense(value){
 const url=externalCoverUrl(value,'creativecommons.org');
 return /\/(?:licenses\/(?:by|by-sa)|publicdomain\/zero)\//.test(url)?url:'';
}

async function requestCityCoverPhoto(trip,light){
 if(ECO()||!navigator.onLine||coversForCities[coverCity(trip)]||!trip.cache?.enName)return;
 const store=trip.cache.cityCover ||= {};
 if(store[light]&&Date.now()-store[light].stamp<7*86400000)return;
 const key=trip.id+'|'+light;
 if(coverSearches.has(key))return;
 coverSearches.add(key);
 const city=trip.cache.enName.trim().slice(0,70);
 const token=city.split(/\s/)[0]?.toLowerCase();
 if(!token){coverSearches.delete(key);return}
 const query=new URLSearchParams({action:'query',format:'json',origin:'*',generator:'search',gsrnamespace:'6',gsrlimit:'12',
  gsrsearch:city+(light==='dark'?' night skyline':' skyline panorama')+' filetype:bitmap',
  prop:'imageinfo',iiprop:'url|size|extmetadata',iiurlwidth:'960',iiextmetadatafilter:'Artist|LicenseShortName|LicenseUrl'});
 try{
  const response=await J('https://commons.wikimedia.org/w/api.php?'+query,{},9000);
  const photos=Object.values(response.query?.pages||{}).sort((a,b)=>a.index-b.index);
  const twilight=/\b(night|evening|dusk|sunset|blue hour|nacht|ночь|ночной|вечер)\b/i;
  let photo=null;
  for(const item of photos){
   const details=item.imageinfo?.[0];
   if(!details||details.width<900||details.width/details.height<1.28||!item.title.toLowerCase().includes(token))continue;
   if(/collage|interior|montage|flag|logo|map|diagram/i.test(item.title)||twilight.test(item.title)!==(light==='dark'))continue;
   const metadata=details.extmetadata||{};
   const licenseUrl=openCoverLicense(metadata.LicenseUrl?.value);
   const src=externalCoverUrl(details.thumburl,'upload.wikimedia.org')||externalCoverUrl(details.thumburl,'thumb.wikimedia.org');
   const page=externalCoverUrl(details.descriptionurl,'commons.wikimedia.org');
   const name=new DOMParser().parseFromString(String(metadata.Artist?.value||''),'text/html').body.textContent.trim().slice(0,110);
   if(!licenseUrl||!src||!page||!name)continue;
   photo={src,page,author:name,license:metadata.LicenseShortName?.value||'Creative Commons',licenseUrl};
   break;
  }
  store[light]={stamp:Date.now(),photo};
  saveTrips();
  if(photo&&SCR==='home'&&T===trip&&cityCoverState(trip).hourColor===light)renderHome();
 }catch(error){
  store[light]={stamp:Date.now()-6*86400000,photo:null};
 }finally{coverSearches.delete(key)}
}

function refreshCityCover(){
 if(!T||SCR!=='home'||document.hidden)return;
 const cover=$('#s-home .j-city-cover');
 if(cover&&cover.dataset.coverKey!==cityCoverState(T).key)renderHome();
}
