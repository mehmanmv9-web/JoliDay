/* The trip film reads the photo album and diary, and renders on the device. */
const filmWidth=720, filmHeight=900;
const filmColors={paper:'#f5f0e6',forest:'#123b33',ink:'#142f29',accent:'#e6b47e'};

function filmText(context,text,x,y,width,lineHeight,limit) {
 const words=String(text).trim().split(/\s+/);
 const lines=[];
 let line='';
 for (const word of words) {
  const next=line?line+' '+word:word;
  if(line&&context.measureText(next).width>width){lines.push(line);line=word}
  else line=next;
 }
 if(line)lines.push(line);
 for(let i=0;i<Math.min(limit,lines.length);i++){
  const ending=i===limit-1&&lines.length>limit?'…':'';
  context.fillText(lines[i]+ending,x,y+i*lineHeight,width);
 }
}

function filmCover(context,image,width,height,progress) {
 const scale=Math.max(width/image.width,height/image.height)*(1+Math.min(1,progress)*.04);
 const w=image.width*scale,h=image.height*scale;
 context.drawImage(image,(width-w)/2,(height-h)/2,w,h);
}

function paintFilm(canvas,scene,progress=0) {
 const ctx=canvas.getContext('2d'), width=canvas.width,height=canvas.height;
 const sx=width/filmWidth,sy=height/filmHeight;
 ctx.setTransform(sx,0,0,sy,0,0);
 ctx.fillStyle=filmColors.forest;
 ctx.fillRect(0,0,filmWidth,filmHeight);
 if(scene.bitmap){
  filmCover(ctx,scene.bitmap,filmWidth,filmHeight,progress);
  const shade=ctx.createLinearGradient(0,470,0,900);
  shade.addColorStop(0,'rgba(8,27,24,0)');
  shade.addColorStop(1,'rgba(8,27,24,.92)');
  ctx.fillStyle=shade;ctx.fillRect(0,0,720,900);
 }else if(scene.points){
  ctx.strokeStyle='#75978c';ctx.lineWidth=1;
  for(let x=64;x<660;x+=64){ctx.beginPath();ctx.moveTo(x,245);ctx.lineTo(x,570);ctx.stroke()}
  for(let y=250;y<570;y+=63){ctx.beginPath();ctx.moveTo(60,y);ctx.lineTo(660,y);ctx.stroke()}
  const points=localMapPoints(scene.points,600,300,62).map(([x,y])=>[x+60,y+247]);
  ctx.setLineDash([8,11]);ctx.strokeStyle=filmColors.accent;ctx.lineWidth=3;ctx.beginPath();
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.setLineDash([]);
  points.forEach(([x,y],i)=>{
   ctx.beginPath();ctx.arc(x,y,i===0||i===points.length-1?12:7,0,Math.PI*2);
   ctx.fillStyle=i===0?filmColors.paper:filmColors.accent;ctx.fill();
  });
 } else {
  ctx.strokeStyle='#648276';ctx.lineWidth=2;
  for(const radius of [107,155,203]){ctx.beginPath();ctx.arc(535,292,radius,0,Math.PI*2);ctx.stroke()}
 }
 ctx.fillStyle=filmColors.accent;
 ctx.font='700 22px system-ui, sans-serif';
 ctx.fillText(scene.tag.toLocaleUpperCase(),43,scene.bitmap?678:scene.points?625:555,630);
 ctx.fillStyle=filmColors.paper;
 ctx.font='48px Georgia, serif';
 filmText(ctx,scene.title,42,scene.bitmap?732:scene.points?678:620,636,56,2);
 if(scene.subtitle){
  ctx.font='24px system-ui, sans-serif';
  filmText(ctx,scene.subtitle,44,scene.bitmap?817:scene.points?786:755,630,31,scene.bitmap?2:3);
 }
 ctx.font='700 17px system-ui, sans-serif';
 ctx.fillText('JoliDay',44,875);
}

function filmMetadata(trip,frames){
 const span=fmtD(trip.from)+' — '+fmtD(trip.to);
 const destination=trip.dest.name;
 return {
  cover:{tag:'Дневник поездки',title:destination,subtitle:span,seconds:2.0},
  end:{tag:'До новой поездки',title:destination,subtitle:'Сохранено в JoliDay',seconds:1.6},
  frames
 };
}

function filmRecorderType(){
 if(typeof MediaRecorder!=='function'||typeof HTMLCanvasElement.prototype.captureStream!=='function')return null;
 const preferred=['video/mp4','video/webm;codecs=vp8','video/webm'];
 return preferred.find(type=>MediaRecorder.isTypeSupported(type))||'';
}

function recordTripFilm(canvas,scenes,type,signal,progress){
 return new Promise((resolve,reject)=>{
  if(signal.aborted){reject(signal.reason);return}
  const chunks=[];
  const stream=canvas.captureStream(24);
  let recorder, raf=0, settled=false;
  const finish=(error,value)=>{
   if(settled)return;
   settled=true;
   cancelAnimationFrame(raf);
   signal.removeEventListener('abort',abort);
   for(const track of stream.getTracks())track.stop();
   if(error)reject(error);else resolve(value);
  };
  const abort=()=>{
   if(recorder?.state==='recording'){try{recorder.stop()}catch(error){}}
   finish(signal.reason||new DOMException('Cancelled','AbortError'));
  };
  try {
   const options={videoBitsPerSecond:2400000};
   if(type)options.mimeType=type;
   recorder=new MediaRecorder(stream,options);
   recorder.ondataavailable=event=>{if(event.data.size)chunks.push(event.data)};
   recorder.onerror=event=>finish(event.error||new Error('recorder'));
   recorder.onstop=()=>{
    const fileType=recorder.mimeType||chunks[0]?.type||type||'video/webm';
    const video=new Blob(chunks,{type:fileType});
    finish(video.size?null:new Error('empty film'),video);
   };
   signal.addEventListener('abort',abort,{once:true});
   const duration=scenes.reduce((sum,scene)=>sum+scene.seconds,0);
   let active=0,elapsed=0,total=0,last=performance.now();
   paintFilm(canvas,scenes[0]);
   recorder.start(500);
   const tick=stamp=>{
    if(settled)return;
    const delta=Math.max(0,Math.min(.09,(stamp-last)/1000));
    last=stamp;
    total+=delta;
    elapsed+=delta;
    const scene=scenes[active];
    paintFilm(canvas,scene,Math.min(1,elapsed/scene.seconds));
    progress(Math.min(100,Math.round(total/duration*100)));
    if(elapsed>=scene.seconds){
     active++;
     elapsed=0;
     if(active===scenes.length){recorder.stop();return}
    }
    raf=requestAnimationFrame(tick);
   };
   raf=requestAnimationFrame(tick);
  } catch(error){finish(error)}
 });
}

function readFilmBitmap(blob){
 if(typeof createImageBitmap==='function'){
  return createImageBitmap(blob,{resizeWidth:900,resizeQuality:'medium'}).catch(()=>createImageBitmap(blob)).catch(()=>readFilmImage(blob));
 }
 return readFilmImage(blob);
}

function readFilmImage(blob){
 return new Promise((resolve,reject)=>{
  const url=URL.createObjectURL(blob), image=new Image();
  image.onload=()=>{URL.revokeObjectURL(url);resolve(image)};
  image.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('image'))};
  image.src=url;
 });
}

function showTripFilm(){
 const trip=T;
 const notes=LS.get('dia_'+trip.id,{});
 const visits=visitState(trip);
 const fileType=filmRecorderType();
 page('Поездка в одном фильме',`<div class="j-editorial-head"><p class="j-kicker">Дневник поездки</p><h3>${esc(trip.dest.name)}</h3><p>Выберите до восьми кадров. Видео собирается на этом устройстве из выбранных фото и заметок.</p></div>
 <div class="j-film-layout"><div class="j-film-stage"><canvas id="j-film-canvas" width="720" height="900" aria-label="Предпросмотр кадра"></canvas>
  <div class="j-film-controls"><button class="act" id="j-film-prev" aria-label="Предыдущий кадр">←</button><b id="j-film-frame" aria-live="polite">Обложка</b><button class="act" id="j-film-next" aria-label="Следующий кадр">→</button></div></div>
 <div class="j-film-editor card"><label class="act" for="j-film-files">Добавить фото только для фильма</label><input id="j-film-files" class="j-film-files" type="file" accept="image/jpeg,image/png,image/webp" multiple>
  <p class="j-section-note">Новые фото остаются в редакторе. Для фильма выбирайте свои снимки или фото с разрешением автора.</p>
  <div id="j-film-library" class="j-film-library"></div>
  <label class="j-check"><input id="j-film-notes" type="checkbox"> Добавить заметки дневника</label>
  <label class="j-check"><input id="j-film-map" type="checkbox" checked> Добавить схему поездки</label>
  <button class="act pri" id="j-film-make" ${fileType===null?'disabled':''}>Создать видео</button>
  <button class="act" id="j-film-cancel" hidden>Отменить запись</button>
  <p class="j-section-note" id="j-film-status" role="status">${fileType===null?'В этом браузере доступен предпросмотр. Для записи видео откройте JoliDay в другом браузере.':''}</p>
 </div></div><div id="j-film-result"></div>`);
 const canvas=$('#j-film-canvas'), library=$('#j-film-library'), status=$('#j-film-status');
 const previous=$('#j-film-prev'), next=$('#j-film-next'), counter=$('#j-film-frame'), make=$('#j-film-make'), cancel=$('#j-film-cancel');
 const result=$('#j-film-result'), add=$('#j-film-files'), diary=$('#j-film-notes'), map=$('#j-film-map');
 const catalog=new Map(), selected=new Set(), bitmaps=new Map(), urls=new Set();
 let active=0, busy=false, alive=true, revision=0, recording=null, renderedUrl=null;
 const formatDay=value=>/^\d{4}-\d{2}-\d{2}$/.test(value||'')?fmtD(value):fmtD(trip.from);
 const scenes=()=>{
  const picked=[...catalog.values()].filter(item=>selected.has(item.id)).sort((a,b)=>a.day.localeCompare(b.day)||a.ts-b.ts);
  const film=filmMetadata(trip,picked.map(item=>({tag:formatDay(item.day),title:visits.days[item.day]?.find(place=>place.id===visits.photos[item.photoId]?.place)?.name||trip.dest.name,subtitle:diary.checked?String(notes[item.day]?.t||'').slice(0,135):'',seconds:2.7,source:item})));
  const story=[film.cover];
  const dayRoutes=map.checked?Object.entries(visits.days).sort().slice(0,6).filter(([,stops])=>stops.length).map(([day,stops])=>
   ({tag:formatDay(day),title:'Маршрут дня',subtitle:stops.map(p=>p.name).join(' · '),seconds:2.5,points:stops,day})):[];
  if(map.checked&&!dayRoutes.length){
   const points=[trip.home,trip.dest].filter(place=>Number.isFinite(place.lat)&&Number.isFinite(place.lng));
   if(points.length>1)story.push({tag:'Схема поездки',title:trip.home.name+' → '+trip.dest.name,subtitle:'Города отправления и назначения',points,seconds:2.1});
  }
  if(diary.checked){
   const depicted=new Set(picked.map(item=>item.day));
   const written=Object.entries(notes).filter(([day,note])=>!depicted.has(day)&&String(note?.t||'').trim()).sort().slice(0,3)
    .map(([day,note])=>({tag:formatDay(day),title:'Из дневника',subtitle:String(note.t).trim().slice(0,155),seconds:3.1,day}));
   story.push(...[...dayRoutes,...film.frames,...written].sort((a,b)=>(a.source?.day||a.day).localeCompare(b.source?.day||b.day)));
  }else story.push(...[...dayRoutes,...film.frames].sort((a,b)=>(a.source?.day||a.day).localeCompare(b.source?.day||b.day)));
  story.push(film.end);
  return story;
 };
 const bitmapFor=async scene=>{
  if(!scene.source)return scene;
  const {id,blob}=scene.source;
  if(!bitmaps.has(id)){
   bitmaps.set(id,readFilmBitmap(blob).then(bitmap=>{if(!alive)bitmap.close?.();return bitmap}).catch(error=>{bitmaps.delete(id);throw error}));
  }
  return {...scene,bitmap:await bitmaps.get(id)};
 };
 const preview=async()=>{
  if(busy||!alive)return;
  const epoch=++revision, plan=scenes();
  active=Math.min(active,plan.length-1);
  previous.disabled=active===0;
  next.disabled=active===plan.length-1;
  counter.textContent=String(active+1)+' / '+plan.length;
  try{const frame=await bitmapFor(plan[active]);if(alive&&epoch===revision&&!busy)paintFilm(canvas,frame)}
  catch(error){if(alive&&epoch===revision)status.textContent='Один из кадров не открывается. Уберите его из подборки.'}
 };
 const libraryPaint=()=>{
  library.innerHTML=catalog.size?[...catalog.values()].map(item=>`<label class="j-film-pick">
    <input type="checkbox" value="${item.id}" ${selected.has(item.id)?'checked':''} aria-label="Кадр · ${esc(formatDay(item.day))}">
    <img src="${item.url}" alt="" loading="lazy"><small>${esc(formatDay(item.day))}</small></label>`).join(''):
   '<p class="j-section-note">В альбоме пока нет фото. Вы можете добавить кадры только для этого фильма.</p>';
 };
 const register=(blob,day,stamp,photoId)=>{
  const url=URL.createObjectURL(blob);urls.add(url);
  const id=String(catalog.size);
  catalog.set(id,{id,day,ts:stamp,blob,url,photoId});
 };
 library.onchange=event=>{
  const box=event.target.closest('input[type=checkbox]');
  if(!box)return;
  if(box.checked&&selected.size>=8){box.checked=false;status.textContent='В фильм можно добавить до восьми кадров.';return}
  if(box.checked)selected.add(box.value);else selected.delete(box.value);
  status.textContent='';
  const index=scenes().findIndex(scene=>scene.source?.id===box.value);
  if(index>=0)active=index;
  preview();
 };
 add.onchange=()=>{
  let skipped=0;
  for(const file of add.files){
   if(catalog.size>=60||!/^image\/(jpeg|png|webp)$/i.test(file.type)||file.size>20*1024*1024){skipped++;continue}
   const stamp=file.lastModified||Date.now(), day=tripDay(trip,stamp);
   register(file,day,stamp);
  }
  add.value='';
  libraryPaint();
  status.textContent=skipped?'Некоторые файлы пропущены. Поддерживаются JPG, PNG и WebP до 20 МБ.':'Отметьте фото, которые хотите оставить в фильме.';
 };
 previous.onclick=()=>{active--;preview()};
 next.onclick=()=>{active++;preview()};
 diary.onchange=map.onchange=()=>preview();
 cancel.onclick=()=>recording?.abort();
 make.onclick=async()=>{
  if(busy)return;
  if(!selected.size&&!(diary.checked&&Object.values(notes).some(note=>String(note?.t||'').trim()))){status.textContent='Выберите хотя бы один кадр или добавьте заметки.';return}
  busy=true;
  const controller=new AbortController();
  recording=controller;
  make.disabled=true;
  cancel.hidden=false;
  next.disabled=previous.disabled=true;
  add.disabled=map.disabled=diary.disabled=true;
  library.querySelectorAll('input').forEach(input=>input.disabled=true);
  status.textContent='Готовим кадры…';
  try {
   const plan=await Promise.all(scenes().map(bitmapFor));
   if(!alive)return;
   const blob=await recordTripFilm(canvas,plan,fileType,controller.signal,percent=>{status.textContent='Записываем видео · '+percent+'%' });
   if(!alive)return;
   if(renderedUrl)URL.revokeObjectURL(renderedUrl);
   renderedUrl=URL.createObjectURL(blob);
   const isMP4=blob.type.startsWith('video/mp4');
   const filename='JoliDay-'+trip.from+(isMP4?'.mp4':'.webm');
   const file=new File([blob],filename,{type:blob.type.split(';')[0]});
   result.innerHTML=`<div class="card j-film-export"><video src="${renderedUrl}" controls playsinline aria-label="Готовый фильм"></video><div class="j-stage-actions"><a class="act pri" href="${renderedUrl}" download="${filename}">Скачать фильм</a>${navigator.canShare?.({files:[file]})?'<button class="act" id="j-film-share">Поделиться</button>':''}</div></div>`;
   const share=$('#j-film-share');
   if(share)share.onclick=()=>navigator.share({files:[file],title:'Фильм о поездке · JoliDay'}).catch(()=>{});
   result.scrollIntoView({block:'nearest'});
   status.textContent='Фильм готов · '+(isMP4?'MP4':'WebM');
  }catch(error){
   if(alive)status.textContent=controller.signal.aborted?'Запись отменена.':'Не удалось собрать видео. Попробуйте убрать один из кадров или открыть JoliDay в другом браузере.';
  }finally{
   if(alive){
    busy=false;recording=null;cancel.hidden=true;make.disabled=false;
    add.disabled=map.disabled=diary.disabled=false;
    library.querySelectorAll('input').forEach(input=>input.disabled=false);
    preview();
   }
  }
 };
 leaveFilm=()=>{
  alive=false;
  recording?.abort();
  for(const url of urls)URL.revokeObjectURL(url);
  if(renderedUrl)URL.revokeObjectURL(renderedUrl);
  for(const bitmap of bitmaps.values())bitmap.then(value=>value.close?.()).catch(()=>{});
 };
 libraryPaint();
 preview();
 phList(trip.id).then(photos=>{
  if(!alive)return;
  for(const photo of photos.slice(-40)){
   if(catalog.size<60&&photo.blob instanceof Blob&&/^image\/(jpeg|png|webp)$/i.test(photo.blob.type)){
    const day=photo.day&&photo.day>=trip.from&&photo.day<=trip.to?photo.day:tripDay(trip,photo.ts);
    register(photo.blob,day,photo.ts,photo.id);
   }
  }
  libraryPaint();
 }).catch(()=>{if(alive)status.textContent='Фотоальбом не удалось открыть. Можно выбрать кадры на устройстве.'});
}
