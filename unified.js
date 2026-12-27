/* Compact JoliDay home and navigation. Existing trip IDs, planner, files, chat and vault remain authoritative. */
const unifiedNavLocales={
 ru:['Сегодня','Поездки','План','Ещё'],en:['Today','Trips','Plan','More'],kk:['Бүгін','Сапарлар','Жоспар','Тағы'],az:['Bu gün','Səfərlər','Plan','Daha'],uz:['Bugun','Safarlar','Reja','Yana'],
 tr:['Bugün','Seyahatler','Plan','Daha'],de:['Heute','Reisen','Plan','Mehr'],fr:["Aujourd’hui",'Voyages','Plan','Plus'],es:['Hoy','Viajes','Plan','Más'],it:['Oggi','Viaggi','Piano','Altro'],ar:['اليوم','الرحلات','الخطة','المزيد'],zh:['今天','旅行','计划','更多'],ko:['오늘','여행','계획','더 보기'],ja:['今日','旅行','計画','その他'],pt:['Hoje','Viagens','Plano','Mais'],uk:['Сьогодні','Подорожі','План','Більше'],ky:['Бүгүн','Сапарлар','План','Дагы'],tg:['Имрӯз','Сафарҳо','Нақша','Бештар'],be:['Сёння','Паездкі','План','Яшчэ']
};
const familyMapLabels={ru:'Карта',en:'Map',kk:'Карта',az:'Xəritə',uz:'Xarita',tr:'Harita',de:'Karte',fr:'Carte',es:'Mapa',it:'Mappa',ar:'الخريطة',zh:'地图',ko:'지도',ja:'地図',pt:'Mapa',uk:'Карта',ky:'Карта',tg:'Харита',be:'Карта'};
function applyUnifiedTabLabels(){
 const code=interfaceLanguage()[0],old=unifiedNavLocales[code]||unifiedNavLocales.en,labels=[old[0],old[2],familyMapLabels[code]||familyMapLabels.en,old[3]];
 document.querySelectorAll('[data-unified-label]').forEach((el,i)=>{el.textContent=labels[i];el.translate=false;el.classList.add('notranslate')});
}
function unifiedMeetings(trip=T){
 const list=LS.get('meet_'+trip.id,[]);
 return Array.isArray(list)?list.filter(m=>m&&typeof m.n==='string'&&typeof m.d==='string'&&typeof m.t==='string').slice().sort((a,b)=>(a.d+a.t).localeCompare(b.d+b.t)):[];
}
function unifiedAgenda(trip,day){
 const places=(plannerState(trip).days[day]||[]).map(p=>({name:p.name,time:p.time||'',kind:'Место'}));
 const meetings=unifiedMeetings(trip).filter(m=>m.d===day).map(m=>({name:m.n,time:m.t,kind:'Встреча'}));
 return [...places,...meetings].sort((a,b)=>(a.time||'99:99').localeCompare(b.time||'99:99'));
}
function unifiedSuggestions(trip){
 const guides=cityHighlights(trip).filter(p=>suggestedPlace(p.n));
 const pool=(trip.cache?.pool?.d||[]).filter(p=>p&&p.n&&suggestedPlace(p.n));
 const seen=new Set();
 return [...guides,...pool.filter(p=>/museum|show|sight|kids|park|view|mall/.test(String(p.k||p.cat||'')))].filter(p=>{
  const item=plannerPlace(p);if(!item||seen.has(item.id))return false;seen.add(item.id);return true;
 }).slice(0,10);
}
function unifiedFamilyIdea(trip){
 const list=unifiedSuggestions(trip);
 const p=cityGuide(trip.dest)?.key==='astana'?list.find(p=>/Хазрет Султан/.test(p.n)):list.find(p=>['museum','kids','mall','park','view'].includes(p.k));
 return p||list[0]||null;
}
function unifiedPlaceButton(trip,place){
 const p=plannerPlace(place);if(!p)return '';
 const selected=(plannerState(trip).days[tripDay(trip)]||[]).some(x=>x.id===p.id);
 return `<button type="button" class="act pri u-add-idea" aria-pressed="${selected}" data-u-plan="${esc(JSON.stringify(p))}">${selected?'✓ В плане':'Добавить в план'}</button>`;
}
function unifiedFamilyCard(trip){
 const place=unifiedFamilyIdea(trip);
 if(!place)return `<section class="u-feature"><div class="u-card-copy"><p class="u-kicker">Для всей семьи</p><h3>Найдите занятие вместе</h3><p>Подберите места по интересам и времени.</p><button class="act pri" data-v="explore">Подобрать варианты</button></div></section>`;
 const guide=cityGuide(trip.dest),photo=guide?.key==='astana'&&/Хазрет Султан/.test(place.n)?guide.photos.find(p=>p.src.endsWith('astana-mosque.webp')):guide?.photos?.[0];
 return `<section class="fc-family"><h2>Идея для всей семьи</h2><div class="u-feature">${photo?`<figure><img src="${esc(photo.src)}" alt="${esc(photo.name)}" loading="lazy"><figcaption>${esc(photo.name)} · ${photoCredit(photo)}</figcaption></figure>`:''}<div class="u-card-copy"><h3>${esc(place.n)}</h3><p>${esc(place.x||'Место из путеводителя. Уточните расписание и правила посещения.')}</p>${unifiedPlaceButton(trip,place)} <button class="act" data-v="ideas">Другие идеи</button></div></div></section>`;
}
function unifiedToday(trip){
 const day=tripDay(trip),agenda=unifiedAgenda(trip,day);
 return `<section class="u-agenda card"><div class="u-section-head"><div><p class="u-kicker">Ваш день</p><h2>${fmtD(day)}</h2></div><button data-v="myplan" class="act">Весь план →</button></div>${agenda.length?agenda.slice(0,3).map(item=>`<div class="u-agenda-row"><span>${esc(item.time||'Без времени')}</span><div><b>${esc(item.name)}</b><small>${esc(item.kind)}</small></div></div>`).join(''):'<p class="u-secondary">Пока ничего не запланировано. Добавьте место или встречу.</p>'}<div class="u-home-actions"><button class="act pri" data-v="myplan">＋ В план</button><button class="act" data-v="meetings">＋ Встреча</button><button class="act" data-v="docs">Мои файлы</button></div></section>`;
}
function unifiedIdeas(){
 const trip=T,items=unifiedSuggestions(trip);
 page('Идеи и события',`<div class="u-section-head"><div><p class="u-kicker">${esc(trip.dest.name)}</p><h3>Куда пойти</h3></div></div><p class="u-secondary">Подборка мест из каталога и сохранённых данных. Это не афиша с подтверждёнными датами, входами или ценами.</p>
 ${items.map(p=>`<article class="card u-idea"><h3>${esc(p.n)}</h3><p>${esc(p.x||'Подходящее место в этом городе.')}</p><div class="u-home-actions">${unifiedPlaceButton(trip,p)}${plannerLink(plannerPlace(p))}</div></article>`).join('')||'<p class="card">Нет готовых идей для этого направления. Выберите места рядом либо поиск афиши.</p>'}
 <div class="card"><h3>Что происходит в городе</h3><p>Проверьте текущую афишу и расписание организатора. JoliDay не подтверждает наличие билетов.</p><a class="act" target="_blank" rel="noopener noreferrer" href="https://www.google.com/search?q=${encodeURIComponent('официальная афиша события '+trip.dest.name+' '+trip.from+' '+trip.to)}">Открыть поиск афиши ↗</a><button class="act" data-v="meetings">Добавить своё событие</button><button class="act" data-v="explore">Маршрут на свободное время</button></div>`,'plan');
}
function unifiedMore(){
 const trip=T,groups=unifiedToolGroups();
 page('Ещё',`<div class="u-more-head"><h3>Все инструменты</h3><p>Важное собрано на главной, остальные возможности — здесь.</p></div><div class="fc-trip-actions"><button class="act pri" data-go="quick">${tripIcon('plus')} Новая поездка</button><button class="act" data-go="cab">${tripIcon('bag')} Мои поездки</button></div><div class="u-more-feature"><button class="act" data-v="unifiedMap">${tripIcon('map')} Карта</button><button class="act" data-v="chat">Чат семьи</button><button class="act" data-v="unifiedKids">Детям</button><button class="act" data-v="docs">Мои файлы</button><a class="act" href="vault.html">Паспорта</a><button class="act" data-v="installHelp">Как установить</button></div><div class="j-home-language">${languageButton()}</div>
 ${isDemo(trip)?'<div class="od-home-entry"><button class="act pri" data-v="offlineDemo">Офлайн-демо</button><button class="act" data-v="offlineFamily">Где наши?</button></div>':''}
 <div class="j-search"><label for="u-guide-search">Найти инструмент</label><input type="search" class="inp" id="u-guide-search" placeholder="Погода, документы, переводчик…" autocomplete="off"><p id="u-guide-empty" hidden role="status">Ничего не нашли.</p></div>
 <div id="u-tools">${groups.map(([g,L])=>`<section class="j-section"><div class="sec gsec" style="--t:${L[0][3]}">${g}</div><div class="tiles">${L.map(([k,e,t,col])=>`<button class="tile" data-v="${k}" style="--t:${col}"><span>${tripIcon(k)}</span>${t}</button>`).join('')}</div></section>`).join('')}</div>${factCard()}<a class="act" href="privacy.html">Конфиденциальность</a>`,'more');
 const search=$('#u-guide-search'); search.oninput=()=>{let any=false;const query=search.value.toLocaleLowerCase().replaceAll('ё','е').trim().split(/\s+/);$('#u-tools').querySelectorAll('.j-section').forEach(group=>{let visible=false;const title=group.querySelector('.sec').textContent;group.querySelectorAll('.tile').forEach(button=>{const text=(title+' '+button.textContent).toLocaleLowerCase().replaceAll('ё','е');button.hidden=!query.every(word=>text.includes(word));visible||=!button.hidden});group.hidden=!visible;any||=visible});$('#u-guide-empty').hidden=any};
}
function unifiedInstall(){
 page('JoliDay на телефоне',`<div class="card"><h3>iPhone / iPad</h3><p>Откройте JoliDay в Safari → «Поделиться» → «На экран Домой» → «Добавить». Откройте иконку JoliDay. Это веб-приложение, а не установка из App Store.</p></div><div class="card"><h3>Android</h3><p>Меню браузера → «Установить приложение» или «Добавить на главный экран», если доступно.</p></div><p class="u-secondary">Сохраняйте важные документы и проверьте офлайн-доступ заранее. Не очищайте данные сайта, если хотите сохранить локальные поездки.</p>`,'more');
}
function unifiedICS(trip,m){
 const ms=zoned(m.d+'T'+m.t,trip.dest.tz);if(!Number.isFinite(ms))return null;
 const dt=x=>new Date(x).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
 const safe=x=>String(x??'').replace(/\\/g,'\\\\').replace(/\r\n|\n|\r/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
 const duration=Number(m.duration)||60;
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//JoliDay//Trip agenda//RU','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+safe(String(m.id)+'-'+trip.id+'@joliday.local'),'DTSTAMP:'+dt(Date.now()),'DTSTART:'+dt(ms),'DTEND:'+dt(ms+Math.min(1440,Math.max(5,duration))*60000),'SUMMARY:'+safe(m.n),'LOCATION:'+safe(m.a),'DESCRIPTION:'+safe((m.note||'')+'\nЧасовой пояс поездки: '+trip.dest.tz),'END:VEVENT','END:VCALENDAR',''].join('\r\n');
}
function unifiedDownloadMeeting(m){
 const contents=unifiedICS(T,m);if(!contents){toast('Проверьте дату и время встречи');return}
 const url=URL.createObjectURL(new Blob([contents],{type:'text/calendar;charset=utf-8'})),a=document.createElement('a');
 a.href=url;a.download='JoliDay-встреча.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function installUnified(){
 VIEWS.familyOfflineLanding=()=>showFull(`<div class="j-phrase-dialog"><div class="big">Скачать для работы офлайн</div><p class="ru">Выберите сохранённую поездку или создайте новую. В разделе «Готовность офлайн» можно проверить, какие данные этой поездки доступны без интернета.</p><div class="fc-trip-actions"><button class="act pri" data-go="quick">Создать поездку</button><button class="act" data-go="cab">Мои поездки</button></div></div>`);VIEWS.familyInside=()=>showExplore('inside');VIEWS.more=unifiedMore;VIEWS.ideas=unifiedIdeas;VIEWS.installHelp=unifiedInstall;VIEWS.unifiedMap=()=>openMap('');VIEWS.unifiedKids=()=>openKids();
 document.addEventListener('click',event=>{
  const button=event.target.closest('[data-u-plan]');if(button&&T){
   let place;try{place=JSON.parse(button.dataset.uPlan)}catch{return}
   if(appendPlannedPlace(T,place,tripDay(T))){button.textContent='✓ В плане';button.setAttribute('aria-pressed','true');toast('Добавлено в план · '+fmtD(tripDay(T)))}
  }
  const calendar=event.target.closest('[data-u-ics]');if(calendar&&T){const m=unifiedMeetings(T).find(x=>String(x.id)===calendar.dataset.uIcs);if(m)unifiedDownloadMeeting(m)}
 });
 applyUnifiedTabLabels();
}
