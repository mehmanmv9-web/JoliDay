/* Category browser. Nearby data is open; review scores come from Google Places when configured. */
const mainPlaceCategories=[
 ['food','🍽️','Рестораны'],['shop','🛒','Магазины'],['kids','🎠','Детям'],
 ['beach','🏖️','Пляжи'],['sight','📍','Что посмотреть'],['pharm','✚','Аптеки']
];
const placePreviewLimit=3, placeExpandedLimit=15;
const placesLanguage=()=>interfaceLanguage()[0].replace(/^iw$/,'he');
let placesLibraryPromise;

function placeDirectory(trip,category){
 const cache=trip.cache||{};
 const base=trip.hotel&&!trip.hotel.approx?trip.hotel:trip.dest;
 const categoryMap={kids:['kids','park'],beach:['beach'],sight:['sight','view','park','wiki'],museum:['museum'],culture:['culture','show'],mall:['mall','market'],food:['food','halal','home'],shop:['shop']};
 const places=new Map();
 const include=item=>{
  const normalized=plannerPlace(item);
  if(!normalized||!Number.isFinite(normalized.lat)||places.has(normalized.id))return;
  places.set(normalized.id,{...item,...normalized,distance:dist(base.lat,base.lng,normalized.lat,normalized.lng)});
 };
 for(const item of cache.near?.[category]?.d||[])include(item);
 for(const item of cache.pool?.d||[]){
  if(categoryMap[category]?.includes(item.k))include(item);
 }
 if(category==='sight')for(const item of (cache.sights||[]).filter(place=>suggestedPlace(place.t)))include(item);
 return [...places.values()].sort((a,b)=>a.distance-b.distance);
}

function mapsRatingSearch(trip,term){
 const params=new URLSearchParams({api:'1',query:'best '+term+' in '+(trip.cache?.enName||trip.dest.name)+' '+(trip.dest.country||'')});
 return 'https://www.google.com/maps/search/?'+params;
}

function officialMapUrl(value){
 try{
  const url=new URL(value);
  return url.protocol==='https:'&&['maps.google.com','www.google.com','maps.app.goo.gl'].includes(url.hostname)?url.href:'';
 }catch(error){return ''}
}

function getGooglePlaces(key){
 if(window.google?.maps?.importLibrary)return window.google.maps.importLibrary('places');
 if(placesLibraryPromise)return placesLibraryPromise;
 placesLibraryPromise=new Promise((resolve,reject)=>{
  const params=new URLSearchParams({key,v:'weekly',loading:'async',language:placesLanguage(),callback:'joliDayPlacesReady'});
  const script=document.createElement('script');
  script.src='https://maps.googleapis.com/maps/api/js?'+params;
  script.async=true;
  let timer;
  const fail=()=>{
   clearTimeout(timer);
   delete window.joliDayPlacesReady;
   script.remove();
   placesLibraryPromise=null;
   reject(new Error('places unavailable'));
  };
  window.joliDayPlacesReady=()=>{
   clearTimeout(timer);
   delete window.joliDayPlacesReady;
   window.google.maps.importLibrary('places').then(resolve,fail);
  };
  script.onerror=fail;
  timer=setTimeout(fail,12000);
  document.head.appendChild(script);
 });
 return placesLibraryPromise;
}

function rankGooglePlaces(places){
 const valid=places.filter(place=>Number.isFinite(place.rating)&&place.rating>=1&&place.rating<=5&&
  Number.isInteger(place.userRatingCount)&&place.userRatingCount>0&&officialMapUrl(place.googleMapsURI));
 const trusted=place=>(place.rating*place.userRatingCount+4.1*35)/(place.userRatingCount+35);
 return [...valid].sort((a,b)=>trusted(b)-trusted(a)||b.userRatingCount-a.userRatingCount);
}

function placeCatalog(initial='food'){
 const trip=T, labels=placeLabels();
 const definition=new Map(mainPlaceCategories.map(([key,icon,label])=>[key,{icon,label}]));
 for(const [key,item] of Object.entries(NEAR)){
  if(!definition.has(key))definition.set(key,{icon:item[0],label:item[1]});
 }
 let category=definition.has(initial)?initial:'food', mode='near', nearbyRun=0, reviewRun=0;
 let location=null;
 const locationLists=new Map();
 const placeTerm=key=>key==='shop'?'shops and supermarkets':gTerm(key);
 const defaultOrigin=trip.hotel&&!trip.hotel.approx?'отеля':'центра города';
 const apiKey=document.querySelector('meta[name="google-maps-browser-key"]')?.content.trim();
 page(labels.find,`<div class="j-editorial-head j-place-intro"><div><p class="j-kicker">${esc(trip.dest.name)}</p><h3>${labels.prompt}</h3></div>${languageButton('near')}</div>
  <div class="j-category-buttons" aria-label="Категории">${mainPlaceCategories.map(([key,icon,label])=>`<button type="button" class="act" data-place-category="${key}">${tripIcon(key)}${labels[key]||esc(label)}</button>`).join('')}</div>
  <details class="j-category-more"><summary>Все категории</summary><div class="j-category-buttons">${[...definition].filter(([key])=>!mainPlaceCategories.some(item=>item[0]===key)).map(([key,{icon,label}])=>`<button class="act" data-place-category="${key}">${tripIcon(key)}${esc(label)}</button>`).join('')}</div></details>
  <div class="j-find-toggle" aria-label="Способ подбора"><button class="act" type="button" data-place-mode="near">${labels.near}</button><button class="act" type="button" data-place-mode="rating">${labels.rating}</button></div>
  <div id="j-place-catalog" class="j-place-catalog">
   <section class="j-catalog-near" aria-labelledby="j-nearby-title"><h3 id="j-nearby-title">${labels.near}</h3><p class="j-section-note" id="j-nearby-origin">От ${defaultOrigin} · ближайшие первыми</p><button class="act j-location-control" id="j-search-location">Рядом со мной</button><p class="j-section-note" id="j-location-status" role="status"></p>
   <div class="j-picker-map" id="j-catalog-map" aria-label="Карта мест поблизости" hidden></div><div class="j-picker-rail" id="j-catalog-near-list" aria-label="Карточки мест"></div><button class="act" id="j-catalog-more" type="button" hidden>Показать ещё места</button><p class="j-section-note" id="j-near-results-status" role="status"></p><a class="act" id="j-google-near-link" target="_blank" rel="noopener noreferrer">Ещё места в Google Maps ↗</a></section>
   <section class="j-catalog-rating" aria-labelledby="j-rating-title"><h3 id="j-rating-title">${labels.rating}</h3><p class="j-section-note">Оценки и отзывы в Google Maps</p>
   <a class="act pri" id="j-google-rating-link" target="_blank" rel="noopener noreferrer">Открыть отзывы в Google Maps ↗</a>
   ${apiKey?'<button class="act" id="j-ratings-load">Показать оценки здесь</button>':''}
   <div id="j-catalog-rating-list" aria-live="polite"></div></section>
  </div><button class="act j-timed-link" data-v="explore">${tripIcon('time')} У нас есть час</button>`);
 const panel=$('#j-place-catalog'), near=$('#j-catalog-near-list'), reviews=$('#j-catalog-rating-list');
 const mapLink=$('#j-google-rating-link'), nearLink=$('#j-google-near-link'), loadRatings=$('#j-ratings-load');
 const chooseLocation=$('#j-search-location'), locationStatus=$('#j-location-status'), originText=$('#j-nearby-origin');
 const currentPlaces=key=>location?locationLists.get(key)||[]:placeDirectory(trip,key);
 const map=$('#j-catalog-map'), more=$('#j-catalog-more'), resultStatus=$('#j-near-results-status');
 let expanded=false, active=null, lastMessage='';
 function renderNearby(info){
  lastMessage=info;
  const places=currentPlaces(category);
  const candidates=places.slice(0,expanded?placeExpandedLimit:placePreviewLimit);
  more.hidden=places.length<=placePreviewLimit;
  more.textContent=expanded?'Показать три первых':'Показать ещё места';
  resultStatus.textContent=info;
  if(!candidates.some(place=>place.id===active))active=candidates[0]?.id;
  near.innerHTML=candidates.map((place,i)=>{
   const hours=place.hrs?basicOpeningHours(place.hrs,Date.now(),trip.dest.tz):null;
   const minutes=Math.max(1,Math.ceil(place.distance*1.28/75));
   const current=hours===true?'По графику открыто':hours===false?'По графику закрыто':'Часы работы уточняйте';
   const reviewsUrl=new URL('https://www.google.com/maps/search/');
   reviewsUrl.searchParams.set('api','1');
   reviewsUrl.searchParams.set('query',place.name+' '+trip.dest.name);
   return `<article class="card j-directory-place" data-map-card="${i}" tabindex="0" aria-label="${esc(place.name)}">
    <small>${i+1} · ${esc(dTxt(place.distance))} по прямой${minutes<=35?' · ≈ '+minutes+' мин пешком':''}</small>
    <h4 dir="auto">${esc(place.name)}</h4>
    <p>${current}</p>${place.address?`<p dir="auto">${esc(place.address)}</p>`:''}
    <div class="j-stage-actions"><a class="act pri" href="${gdir(place.lat,place.lng,'walking')}" target="_blank" rel="noopener noreferrer">Маршрут ↗</a>
    ${discoverActions(place,{visit:journeyPhase(trip).stage!=='before'})}
    <a class="act" href="${esc(reviewsUrl.href)}" target="_blank" rel="noopener noreferrer">Отзывы ↗</a></div></article>`;
  }).join('');
  const activate=(index,reveal=false)=>{
   const card=near.children[index];
   if(!card)return;
   active=candidates[index].id;
   selectTripPin(map,index);
   [...near.children].forEach((item,i)=>item.classList.toggle('j-active-map-card',i===index));
   if(reveal){card.scrollIntoView({block:'nearest',inline:'center'});card.focus({preventScroll:true})}
  };
  paintTripMap(map,candidates,{street:mode==='near'&&SCR==='page'&&!!map.closest('.scr.on'),select:index=>activate(index,true)});
  activate(candidates.findIndex(place=>place.id===active));
  near.onfocusin=event=>{const card=event.target.closest('[data-map-card]');if(card)activate(Number(card.dataset.mapCard))};
  near.onclick=near.onfocusin;
  near.onscroll=()=>{
   if(!near.children.length||near.scrollWidth<=near.clientWidth+12)return;
   const bounds=near.getBoundingClientRect(), align=getComputedStyle(near).direction==='rtl'?'right':'left';
   const nearest=[...near.children].reduce((best,card)=>Math.abs(card.getBoundingClientRect()[align]-bounds[align])<Math.abs(best.getBoundingClientRect()[align]-bounds[align])?card:best,near.firstElementChild);
   activate(Number(nearest.dataset.mapCard));
  };
 }
 more.onclick=()=>{expanded=!expanded;renderNearby(lastMessage)};
 async function showNearby(){
  const seq=++nearbyRun, key=category, here=location;
  const point=here||HB();
  nearLink.href='https://www.google.com/maps/search/?'+new URLSearchParams({api:'1',query:placeTerm(key)+' near '+point.lat+','+point.lng});
  const places=currentPlaces(key);
  renderNearby(places.length?'':navigator.onLine?'Ищем места рядом…':'Здесь появятся места, сохранённые в этой поездке.');
  if(!navigator.onLine||!NEAR[key])return;
  try{
   const found=here&&locationLists.has(key)?locationLists.get(key):await nearLoad(key,here);
   if(!panel.isConnected||T!==trip||seq!==nearbyRun)return;
   if(here)locationLists.set(key,found.flatMap(item=>{const place=plannerPlace(item);return place&&Number.isFinite(place.lat)?[{...item,...place,distance:item.m}]:[]}));
   renderNearby(currentPlaces(key).length?'':'В этой категории рядом ничего не найдено.');
  }catch(error){
   if(panel.isConnected&&T===trip&&seq===nearbyRun)renderNearby(places.length?'Показаны сохранённые места.':'Поиск рядом временно недоступен. Откройте места в Google Maps.');
  }
 }
 chooseLocation.onclick=()=>{
  if(location){
   location=null;
   locationLists.clear();
   originText.textContent='От '+defaultOrigin+' · ближайшие первыми';
   chooseLocation.textContent='Рядом со мной';
   locationStatus.textContent='';
   showNearby();
   return;
  }
  if(!navigator.geolocation){locationStatus.textContent='Геолокация недоступна. Места уже показаны от '+defaultOrigin+'.';return}
  if(!navigator.onLine){locationStatus.textContent='Для поиска рядом с вами нужен интернет.';return}
  chooseLocation.disabled=true;
  locationStatus.textContent='Определяем местоположение…';
  navigator.geolocation.getCurrentPosition(position=>{
   if(!panel.isConnected||T!==trip)return;
   locationLists.clear();
   location={lat:+position.coords.latitude.toFixed(3),lng:+position.coords.longitude.toFixed(3)};
   originText.textContent='Рядом с вами · ближайшие первыми';
   chooseLocation.textContent='Показать от '+defaultOrigin;
   chooseLocation.disabled=false;
   locationStatus.textContent='';
   showNearby();
  },()=>{
   if(!panel.isConnected)return;
   chooseLocation.disabled=false;
   locationStatus.textContent='Местоположение недоступно. Места показаны от '+defaultOrigin+'.';
  },{enableHighAccuracy:false,timeout:10000,maximumAge:120000});
 };
 function ratingState(){
  reviewRun++;
  mapLink.href=mapsRatingSearch(trip,placeTerm(category));
  reviews.replaceChildren();
  if(loadRatings)loadRatings.disabled=false;
 }
 if(loadRatings)loadRatings.onclick=async()=>{
  const seq=++reviewRun, term=placeTerm(category);
  loadRatings.disabled=true;
  reviews.textContent='Загружаем оценки…';
  try{
   const {Place}=await getGooglePlaces(apiKey);
   const request={textQuery:term+' in '+(trip.cache?.enName||trip.dest.name),language:placesLanguage(),maxResultCount:20,
    fields:['displayName','formattedAddress','googleMapsURI','rating','userRatingCount']};
   const {places=[]}=await Place.searchByText(request);
   if(!reviews.isConnected||seq!==reviewRun)return;
   const sorted=rankGooglePlaces(places).slice(0,placeExpandedLimit);
   let showAll=false;
   const paintRated=()=>{
    const display=sorted.slice(0,showAll?placeExpandedLimit:placePreviewLimit);
   reviews.innerHTML=sorted.length?'<p class="j-google-attribution" translate="no">Google Maps</p>'+display.map(place=>`<article class="card j-directory-place">
    <span class="j-actual-rating">★ ${place.rating.toLocaleString('ru',{minimumFractionDigits:1,maximumFractionDigits:1})}</span>
    <small>${place.userRatingCount.toLocaleString('ru')} ${plural(place.userRatingCount,'оценка','оценки','оценок')}</small><h4>${esc(place.displayName||'Место')}</h4>
    <p>${esc(place.formattedAddress||'')}</p><a class="act" href="${esc(officialMapUrl(place.googleMapsURI))}" target="_blank" rel="noopener noreferrer">Читать отзывы ↗</a></article>`).join('')+
    '<p class="foot">Учитываем средний балл и число оценок.</p>':'<p class="j-section-note">Оценки не найдены. Откройте результаты в Google Maps.</p>';
    if(sorted.length>placePreviewLimit){
     const button=document.createElement('button');
     button.type='button';button.className='act';
     button.textContent=showAll?'Показать три первых':'Показать ещё места';
     button.onclick=()=>{showAll=!showAll;paintRated();reviews.querySelector('button').focus()};
     reviews.appendChild(button);
    }
   };
   paintRated();
  }catch(error){
   if(reviews.isConnected&&seq===reviewRun)reviews.textContent='Оценки временно доступны по ссылке в Google Maps.';
  }finally{if(seq===reviewRun)loadRatings.disabled=false}
 };
 const paintButtons=()=>{
  panel.dataset.mode=mode;
  for(const button of $('#s-page').querySelectorAll('[data-place-mode],[data-place-category]')){
   const selected=button.dataset.placeCategory===category||button.dataset.placeMode===mode;
   button.setAttribute('aria-pressed',String(selected));
   button.classList.toggle('pri',selected);
  }
 };
 $('#s-page').onclick=event=>{
  const control=event.target.closest('[data-place-category],[data-place-mode]');
  if(!control)return;
  if(control.dataset.placeMode){const changed=mode!==control.dataset.placeMode;mode=control.dataset.placeMode;paintButtons();if(changed&&mode==='near')renderNearby(lastMessage);else if(changed&&loadRatings)loadRatings.click();return}
  if(category===control.dataset.placeCategory)return;
  category=control.dataset.placeCategory;
  expanded=false;active=null;
  if(control.closest('details')){
   control.closest('details').open=false;
   control.closest('details').querySelector('summary').focus();
  }
  paintButtons();ratingState();
  if(mode==='rating'&&loadRatings)loadRatings.click();
  showNearby();
 };
 paintButtons();
 ratingState();
 showNearby();
}
