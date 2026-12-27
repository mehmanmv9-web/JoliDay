/* Editable itinerary. Uses existing trip ID, plan_v1_ and meet_ stores.
   No booking, remote calls, or copy of user data. */
function tourEditorValidDay(trip, day) {
 return typeof day==='string' && /^\d{4}-\d{2}-\d{2}$/.test(day) &&
   Number.isFinite(Date.parse(day+'T00:00:00Z')) &&
   new Date(day+'T00:00:00Z').toISOString().slice(0,10)===day &&
   day>=trip.from && day<=trip.to;
}
function tourEditorTime(value, required=false) {
 return (!required&&value==='') || /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
}
function tourEditorSamePlace(a,b) {
 if(a?.id && b?.id && a.id === b.id) return true;
 if(!a?.name||!b?.name) return false;
 const name=v=>String(v).trim().toLocaleLowerCase().replace(/\s+/g,' ');
 if(name(a.name)!==name(b.name)) return false;
 const has=p=>Number.isFinite(p.lat)&&Number.isFinite(p.lng);
 return !has(a)||!has(b) || (Math.abs(a.lat-b.lat)<0.0001&&Math.abs(a.lng-b.lng)<0.0001);
}
function tourEditorProposal(trip, plan) {
 const result=[],seen=new Map();
 for(const day of (Array.isArray(plan)?plan:[])){
  if(!tourEditorValidDay(trip,day.s))continue;
  if(!seen.has(day.s))seen.set(day.s,[]);
  const list=seen.get(day.s);
  for(const slot of (Array.isArray(day.sl)?day.sl:[])){
   if(!Array.isArray(slot))continue;
   const [,label,description,place]=slot;
   // Include arrival/check-out reminders as editable manual places without inventing an address or coordinates.
   const p=place?plannerPlace(place):plannerPlace({n:label});
   if(!p||list.some(x=>tourEditorSamePlace(x,p)))continue;
   const candidate={...p, note:String(place?label||'':description||'').slice(0,1000)};
   list.push(candidate);result.push({day:day.s,place:candidate});
  }
 }
 return result;
}
function tourEditorMerge(trip,state,rows) {
 const days={...state.days};
 let added=0, skipped=0;
 for(const row of rows){
  if(!tourEditorValidDay(trip,row.day)||!row.place?.id||!row.place?.name){skipped++;continue}
  const list=Array.isArray(days[row.day])?days[row.day]:[];
  if(list.some(p=>tourEditorSamePlace(p,row.place))){skipped++;continue}
  days[row.day]=[...list,{...row.place}]; added++;
 }
 return {state:{...state,days},added,skipped};
}
function tourEditorGetMeetings(trip) {
 const raw=LS.get('meet_'+trip.id,[]);
 return Array.isArray(raw)?raw:[];
}
function tourEditorSaveMeetings(trip,meetings) {
 try{localStorage.setItem('voy_meet_'+trip.id,JSON.stringify(meetings));return true}
 catch{toast('Не удалось сохранить событие');return false}
}
function tourEditorDateField(trip,value,name='day') {
 const v=tourEditorValidDay(trip,value)?value:tripDay(trip);
 return '<input class="inp" name="'+name+'" type="date" min="'+esc(trip.from)+'" max="'+esc(trip.to)+'" value="'+esc(v)+'" required>';
}
function tourEditorRender() {
 const trip=T;if(!trip)return;
 let day=tripDay(trip),edit=null,proposed=null,previewRows=[];
 page('Мой тур','<div id="j-tour-editor"></div>','plan');
 const root=$('#j-tour-editor');
 const dateLabel=d=>{try{return fmtD(d)}catch{return d}};
 const byDay=()=>{
  const p=plannerState(trip),meet=tourEditorGetMeetings(trip),days=new Set([...Object.keys(p.days),...meet.map(m=>m?.d)]);
  return [...days].filter(d=>typeof d==='string'&&!tourEditorValidDay(trip,d)&&((p.days[d]||[]).length||meet.some(m=>m?.d===d))).sort();
 };
 const nextForm=()=>{
  if(!edit)return '';
  const entry=edit.item||{}, event=edit.kind==='event',value=event?entry.n:entry.name;
  return '<form class="card jte-form" data-jte-form><h3>'+ (edit.isNew?(event?'Новое событие':'Новое место'):'Изменить '+(event?'событие':'место'))+'</h3>'+
   '<label>Название<input class="inp" name="name" maxlength="120" value="'+esc(value||'')+'" required placeholder="Например, ужин"></label>'+
   '<div class="jte-fields"><label>День'+tourEditorDateField(trip,event?(entry.d||day):day)+'</label><label>Время '+(event?'':'(если нужно)')+'<input class="inp" type="time" name="time" value="'+esc(event?(entry.t||'10:00'):(entry.time||''))+'"'+(event?' required':'')+'></label></div>'+
   (event?'<label>Сколько минут<input class="inp" type="number" min="5" max="1440" name="duration" value="'+esc(String(entry.duration||60))+'" required></label>':'')+
   '<label>Адрес (если нужно)<input class="inp" name="address" maxlength="250" value="'+esc(event?(entry.a||''):(entry.address||''))+'"></label>'+
   '<label>Заметка (если нужно)<textarea class="inp" name="note" rows="2" maxlength="1000">'+esc(entry.note||'')+'</textarea></label>'+
   '<div class="jte-actions"><button class="act pri" type="submit">Сохранить</button><button class="act" type="button" data-jte="cancel">Отмена</button></div></form>';
 };
 const proposalHTML=()=>{
  if(!proposed)return '';
  const existing=plannerState(trip);
  const available=proposed.filter(row=>!(existing.days[row.day]||[]).some(x=>tourEditorSamePlace(x,row.place)));previewRows=available;
  return '<section class="card jte-proposals"><h3>Выберите, что взять из программы</h3><p>Добавим только отмеченное. Ваши старые места останутся. Можно поменять время и порядок после сохранения.</p>'+
   (available.length?'<form data-jte-import><div class="jte-actions"><button class="act" type="button" data-jte="all">Выбрать всё</button><button class="act" type="button" data-jte="none">Снять выбор</button></div>'+available.map((r,i)=>'<label class="jte-proposal"><input type="checkbox" name="row" value="'+i+'"><span><small>'+esc(dateLabel(r.day))+'</small><b>'+esc(r.place.name)+'</b>'+(r.place.note?'<small>'+esc(r.place.note)+'</small>':'')+'</span></label>').join('')+'<div class="jte-actions"><button class="act pri" type="submit">Добавить выбранное</button><button class="act" type="button" data-jte="cancel-import">Отмена</button></div></form>':'<p>Все предложения уже в вашем плане или пока нет готовой программы.</p><button class="act" data-jte="cancel-import">Закрыть</button>')+'</section>';
 };
 const paint=()=>{
  if(!root.isConnected||T!==trip)return;
  const p=plannerState(trip), list=p.days[day]||[],meet=tourEditorGetMeetings(trip).filter(m=>m&&m.d===day), outside=byDay();
  root.innerHTML='<section class="card jte-head"><span class="u-kicker">Ваш личный маршрут</span><h3>'+esc(trip.title||trip.dest.name)+'</h3><p>'+esc(dateLabel(trip.from))+' — '+esc(dateLabel(trip.to))+' · Вы сами решаете, куда и когда идти.</p>'+
   '<div class="jte-actions"><button class="act" data-edit2>Изменить поездку</button><button class="act pri" data-jte="import">Взять готовую программу</button></div></section>'+
   '<p class="jte-notice">План сохраняется на этом устройстве. Ничего не бронируется автоматически.</p>'+
   '<label class="jte-day">Выберите день'+tourEditorDateField(trip,day,'goto')+'</label>'+
   (outside.length?'<details class="card"><summary>Пункты после изменения дат поездки ('+outside.length+' дн.)</summary><p>Старый план не удалён. Откройте день и перенесите нужное.</p><div class="jte-actions">'+outside.map(d=>'<button class="act" data-jte="old-day" data-day="'+esc(d)+'">'+esc(dateLabel(d))+'</button>').join('')+'</div></details>':'')+
   '<h3>'+esc(dateLabel(day))+(tourEditorValidDay(trip,day)?'':' · за пределами поездки')+'</h3>'+
   '<div class="jte-actions"><button class="act pri" data-jte="new-place">＋ Место</button><button class="act" data-jte="new-event">＋ Событие</button><button class="act" data-v="favorites">Избранное</button></div>'+
   nextForm()+proposalHTML()+
   (list.length?'<h3>Места и дела</h3>':'')+
   list.map((item,i)=>'<article class="card jte-entry"><div class="jte-line"><span class="jte-time">'+esc(item.time||'Без времени')+'</span><div><b>'+esc(item.name)+'</b>'+(item.address?'<small>'+esc(item.address)+'</small>':'')+(item.note?'<small>'+esc(item.note)+'</small>':'')+'</div></div>'+
    '<div class="jte-actions">'+plannerLink(item)+(Number.isFinite(item.lat)&&Number.isFinite(item.lng)&&tourEditorValidDay(trip,day)?'<button class="act" data-jte="visited" data-i="'+i+'">Посетили</button>':'')+'<button class="act" data-jte="edit-place" data-i="'+i+'">Изменить</button><button class="act" data-jte="up" data-i="'+i+'"'+(!i?' disabled':'')+' aria-label="Переместить выше: '+esc(item.name)+'">↑ Выше</button><button class="act" data-jte="down" data-i="'+i+'"'+(i===list.length-1?' disabled':'')+' aria-label="Переместить ниже: '+esc(item.name)+'">↓ Ниже</button><button class="act jte-remove" data-jte="remove-place" data-i="'+i+'">Убрать</button></div></article>').join('')+
   (meet.length?'<h3>События по времени</h3>':'')+
   meet.slice().sort((a,b)=>String(a.t).localeCompare(String(b.t))).map(item=>'<article class="card jte-entry"><div class="jte-line"><span class="jte-time">'+esc(item.t||'Без времени')+'</span><div><b>'+esc(item.n)+'</b><small>'+esc(String(item.duration||60))+' мин'+(item.a?' · '+esc(item.a):'')+'</small>'+(item.note?'<small>'+esc(item.note)+'</small>':'')+'</div></div><div class="jte-actions"><button class="act" data-jte="edit-event" data-id="'+esc(String(item.id))+'">Изменить</button><button class="act" data-u-ics="'+esc(String(item.id))+'">В календарь</button><button class="act jte-remove" data-jte="remove-event" data-id="'+esc(String(item.id))+'">Убрать</button></div></article>').join('')+
   (!list.length&&!meet.length?'<div class="card"><p>Пока ничего нет. Добавьте место, встречу или возьмите идеи из готовой программы.</p></div>':'')+
   '<div class="jte-actions"><button class="act" data-v="plan">Автопрограмма</button><button class="act" data-v="ideas">Идеи</button></div>';
 };
 const focusForm=()=>{paint();root.querySelector('[data-jte-form] input[name=name]')?.focus()};
 root.onchange=e=>{
  if(e.target.name==='goto'&&tourEditorValidDay(trip,e.target.value)){day=e.target.value;edit=null;proposed=null;paint();root.querySelector('[name=goto]')?.focus()}
 };
 root.onsubmit=e=>{
  e.preventDefault();if(T!==trip)return;
  const form=e.target;
  if(form.matches('[data-jte-import]')){
   const state=plannerState(trip);
   const selected=Array.from(form.querySelectorAll('input[name=row]:checked')).map(el=>previewRows[Number(el.value)]).filter(Boolean);
   if(!selected.length)return toast('Отметьте хотя бы одно место');
   const merged=tourEditorMerge(trip,state,selected);
   if(!merged.added){toast('Эти пункты уже есть в вашем плане');return}
   if(savePlanner(trip,merged.state)){proposed=null;day=selected[0].day;toast('Добавлено в план: '+merged.added);paint()}
   return;
  }
  if(!form.matches('[data-jte-form]')||!edit)return;
  const fd=new FormData(form),n=String(fd.get('name')||'').trim(),d=String(fd.get('day')||''),t=String(fd.get('time')||''),a=String(fd.get('address')||'').trim(),note=String(fd.get('note')||'').trim();
  if(!n||n.length>120||a.length>250||note.length>1000||!tourEditorValidDay(trip,d)||!tourEditorTime(t,edit.kind==='event'))return toast('Проверьте название, дату и время');
  if(edit.kind==='event'){
   const duration=Number(fd.get('duration')),all=tourEditorGetMeetings(trip);
   if(!Number.isInteger(duration)||duration<5||duration>1440)return toast('Введите длительность от 5 до 1440 минут');
   const ix=edit.isNew?-1:all.findIndex(m=>String(m?.id)===String(edit.item.id));
   if(!edit.isNew&&ix<0)return toast('Событие уже изменено. Откройте его ещё раз');
   if(all.some((m,i)=>i!==ix&&m?.d===d&&m.t===t&&String(m.n).trim().toLocaleLowerCase()===n.toLocaleLowerCase()))return toast('Такое событие уже есть');
   let id=edit.isNew?(globalThis.crypto?.randomUUID?.()||'event-'+Date.now()+'-'+Math.random().toString(36).slice(2)):all[ix].id;
   if(edit.isNew&&all.some(m=>String(m?.id)===String(id)))return toast('Попробуйте сохранить ещё раз');
   const item={...(ix<0?{}:all[ix]),id,n,d,t,a,note,duration};if(ix<0)all.push(item);else all[ix]=item;
   if(!tourEditorSaveMeetings(trip,all))return;
  }else{
   const state=plannerState(trip),source=(state.days[day]||[]).slice(),ix=edit.isNew?-1:source.findIndex(p=>p?.id===edit.item.id);
   if(!edit.isNew&&ix<0)return toast('Место уже изменено. Откройте его ещё раз');
   const old=ix<0?{}:source[ix];
   // A changed address/name may make previous coordinates misleading; discard point unless both remain unchanged.
   const preservePoint=old.name===n&&String(old.address||'')===a;
   const parsed=plannerPlace({n,addr:a,...(preservePoint?{lat:old.lat,lng:old.lng}:{})});
   const item={...old,...parsed,id:old.id||parsed.id,time:t,note};if(!preservePoint){delete item.lat;delete item.lng}
   const target=d===day?source:(state.days[d]||[]).slice();
   if(target.some((p,i)=>!(d===day&&i===ix)&&tourEditorSamePlace(p,item)))return toast('Это место уже есть в плане на этот день');
   if(ix>=0&&d===day)source[ix]=item;
   else{if(ix>=0)source.splice(ix,1);target.push(item)}
   state.days[day]=source;if(d!==day)state.days[d]=target;
   if(!savePlanner(trip,state))return;
  }
  day=d;edit=null;toast('Сохранено');paint();
 };
 root.onclick=e=>{
  const b=e.target.closest('[data-jte]');if(!b||T!==trip)return;
  const op=b.dataset.jte, i=Number(b.dataset.i), state=plannerState(trip), list=(state.days[day]||[]).slice();
  if(op==='old-day'){day=b.dataset.day;edit=null;proposed=null;paint();return}
  if(op==='cancel'){edit=null;paint();return}
  if(op==='new-place'||op==='new-event'){edit={kind:op==='new-event'?'event':'place',isNew:true};proposed=null;focusForm();return}
  if(op==='visited'&&list[i]){recordVisit(trip,list[i],day);return}
  if(op==='edit-place'&&list[i]){edit={kind:'place',item:list[i]};proposed=null;focusForm();return}
  if(op==='edit-event'){
   const item=tourEditorGetMeetings(trip).find(m=>String(m?.id)===b.dataset.id);
   if(item){edit={kind:'event',item};proposed=null;focusForm()}return;
  }
  if(op==='import'){
   if(!trip.cache?.pool&&!(trip.cache?.sights||[]).length){toast('Сначала откройте автоматическую программу');VIEWS.plan();return}
   try{proposed=tourEditorProposal(trip,buildPlan());edit=null;paint();root.querySelector('.jte-proposals')?.scrollIntoView({block:'start'})}catch{toast('Не удалось загрузить программу')}return;
  }
  if(op==='all'||op==='none'){root.querySelectorAll('[data-jte-import] input[name=row]').forEach(c=>c.checked=op==='all');return}
  if(op==='cancel-import'){proposed=null;paint();return}
  if((op==='up'||op==='down')&&list[i]){
   const j=i+(op==='up'?-1:1);if(!list[j])return;[list[i],list[j]]=[list[j],list[i]];state.days[day]=list;
   if(savePlanner(trip,state)){paint();root.querySelector('[data-jte="'+op+'"][data-i="'+j+'"]')?.focus()}return;
  }
  if(op==='remove-place'&&list[i]){
   const original=list[i],originalDay=day;
   confirmLocal('Убрать из плана?',original.name,()=>{
    if(T!==trip)return;
    const fresh=plannerState(trip),entries=fresh.days[originalDay]||[],ix=entries.findIndex(p=>p?.id===original.id);
    if(ix<0)return;fresh.days[originalDay]=entries.filter((_,j)=>j!==ix);
    if(savePlanner(trip,fresh)){edit=null;paint();toast('Пункт убран')}
   });return;
  }
  if(op==='remove-event'){
   const original=tourEditorGetMeetings(trip).find(m=>String(m?.id)===b.dataset.id);if(!original)return;
   confirmLocal('Убрать событие?',original.n,()=>{
    if(T!==trip)return;
    const all=tourEditorGetMeetings(trip),ix=all.findIndex(m=>String(m?.id)===String(original.id));
    if(ix>=0&&tourEditorSaveMeetings(trip,all.filter((_,j)=>j!==ix))){edit=null;paint();toast('Событие убрано')}
   });
  }
 };
 paint();
}
function installTourEditor() {
 VIEWS.personalPlanOriginal=VIEWS.myplan;
 VIEWS.tourEditor=tourEditorRender;
 VIEWS.myplan=tourEditorRender;
}
