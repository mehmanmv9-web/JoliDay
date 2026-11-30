/* Curated photography. The corresponding source and terms are shown with each reuse. */
const commonsFile = title => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(title.replaceAll(' ', '_'));
const naturePhotos = [
 {id:'almaty', name:'Большое Алматинское озеро', region:'Заилийский Алатау', author:'Ds02006', license:'Общественное достояние', file:'Big Almaty Lake (Bolshaya Almatinka) in June.jpg', lat:43.0506, lng:76.9850},
 {id:'charyn', name:'Чарынский каньон', region:'Алматинская область', author:'Chiltern Turbo', license:'CC BY 4.0', terms:'by/4.0', file:'Charyn Canyon kazakhstan.jpg', lat:43.3547, lng:79.0790},
 {id:'kolsay', name:'Кольсайские озёра', region:'Северный Тянь-Шань', author:'Lfvelynis', license:'CC BY-SA 4.0', terms:'by-sa/4.0', file:'First Kolsay lake 2023.jpg', lat:42.9870, lng:78.3246},
 {id:'kaindy', name:'Озеро Каинды', region:'Северный Тянь-Шань', author:'PictureRost', license:'CC BY-SA 4.0', terms:'by-sa/4.0', file:'KZ Kaindy Lake.jpg', lat:42.9848, lng:78.4663},
 {id:'burabay', name:'Боровое', region:'Акмолинская область', author:'Toguzbaeva Madina (Madinabaeva)', license:'CC BY 4.0', terms:'by/4.0', file:'Burabay lake.webp', lat:53.0753, lng:70.2745},
 {id:'bozzhyra', name:'Урочище Бозжыра', region:'Мангистауская область', author:'Sergio Agostinelli', license:'CC BY 2.0', terms:'by/2.0', file:'Bozzhyra Valley in Karakiya, Mangystau, Kazakhstan (May 2024).jpg', lat:43.4244, lng:54.0778},
 {id:'altyn-emel', name:'Поющий бархан', region:'Алтын-Эмель', author:'Jonas Satkauskas', license:'Использование с указанием автора', file:'Altynemel dune.jpg', lat:43.8735, lng:78.5694}
].map(photo=>Object.freeze({...photo,src:'kz-'+photo.id+'.jpg',page:commonsFile(photo.file),licenseUrl:photo.terms?'https://creativecommons.org/licenses/'+photo.terms+'/':commonsFile(photo.file)}));
const naturePhoto = id => naturePhotos.find(photo=>photo.id===id);
function natureCredit(photo){
 return `<a href="${photo.page}" target="_blank" rel="noopener noreferrer">${esc(photo.author)} · Оригинал</a> · <a href="${photo.licenseUrl}" target="_blank" rel="noopener noreferrer">${photo.license}</a>`;
}
function natureGallery(){
 return `<div class="j-nature-grid">${naturePhotos.map(photo=>`<figure class="j-nature-card" id="photo-${photo.id}"><img src="${photo.src}" loading="lazy" decoding="async" alt="${esc(photo.name)}"><figcaption><strong>${photo.name}</strong><span>${photo.region}</span><span class="j-photo-credit">${natureCredit(photo)} · Адаптирован размер и кадрирование</span><a class="act" href="https://www.openstreetmap.org/?mlat=${photo.lat}&amp;mlon=${photo.lng}#map=13/${photo.lat}/${photo.lng}" target="_blank" rel="noopener noreferrer">На карте ↗</a></figcaption></figure>`).join('')}</div>`;
}

const kazakhstanDemos = [
 {key:'almaty', id:'demokz', name:'Алматы', en:'Almaty', admin:'Алматы', lat:43.2389, lng:76.8897, pop:2200000, photo:'almaty', description:'Горы, Медеу и городские прогулки',
  origin:['Дубай','ОАЭ','AE',25.2048,55.2708,'Asia/Dubai'], hotel:['Rixos Almaty','проспект Сейфуллина, 506/99',43.2493887,76.9350809,'https://all.accor.com/hotel/B1N9/index.en.shtml']},
 {key:'turkistan', id:'demo-kz-turkistan', name:'Туркестан', en:'Turkistan', admin:'Туркестанская область', lat:43.2979, lng:68.2518, pop:230000, description:'История Шёлкового пути и мавзолей Ясави',
  origin:['Стамбул','Турция','TR',41.0082,28.9784,'Europe/Istanbul'], hotel:['Rixos Turkistan','проспект Б. Саттарханова, 25',43.2861096,68.308289,'https://rixosturkistan.com/']},
 {key:'borovoe', id:'demo-kz-borovoe', name:'Боровое', en:'Burabay', admin:'Акмолинская область', lat:53.0936, lng:70.3049, pop:5000, photo:'burabay', description:'Озёра, сосновые леса и скалы',
  origin:['Москва','Россия','RU',55.7558,37.6176,'Europe/Moscow'], hotel:['Rixos Borovoe','озеро Щучье, юго-восточный берег, 50',52.97382898,70.24152875,'https://all.accor.com/hotel/B1Q4/index.en.shtml']},
 {key:'astana', id:'demo-kz-astana', name:'Астана', en:'Astana', admin:'Астана', lat:51.1694, lng:71.4491, pop:1400000, description:'Столица, архитектура и набережная',
  origin:['Нью-Йорк','США','US',40.7128,-74.0060,'America/New_York'], hotel:['Rixos President Astana','улица Динмухамеда Кунаева, 7',51.133834,71.42131448,'https://all.accor.com/hotel/B1Q3/index.en.shtml']},
 {key:'aktau', id:'demo-kz-aktau', name:'Актау', en:'Aktau', admin:'Мангистауская область', lat:43.6532, lng:51.1975, pop:250000, photo:'bozzhyra', description:'Каспий и путешествие по Мангистау',
  origin:['Баку','Азербайджан','AZ',40.4093,49.8671,'Asia/Baku'], hotel:['Rixos Water World Aktau','Тёплый пляж, 34',43.5045,51.2987,'https://all.accor.com/hotel/B7R0/index.en.shtml']},
 {key:'shymkent', id:'demo-kz-shymkent', name:'Шымкент', en:'Shymkent', admin:'Шымкент', lat:42.3417, lng:69.5901, pop:1200000, description:'Южная кухня, парки и базары',
  origin:['Ташкент','Узбекистан','UZ',41.2995,69.2401,'Asia/Tashkent'], hotel:['Rixos Khadisha Shymkent','улица Желтоксан, 17А',42.3252421,69.5961874,'https://rixosshymkent.com/']},
 {key:'kolsay', id:'demo-kz-kolsay', name:'Кольсайские озёра', en:'Kolsay Lakes', admin:'Алматинская область', lat:42.9870, lng:78.3246, pop:0, photo:'kolsay', description:'Горные озёра, Каинды и прогулки в Саты',
  origin:['Бишкек','Кыргызстан','KG',42.8746,74.5698,'Asia/Bishkek'], hotel:['Kolsay Prestige','село Саты, улица Ултаракова, 1А/11',43.05039,78.34464,'https://kazakhstan.travel/en/attractions/746']}
];

function kazakhstanDemo(route){
 const [name,country,cc,lat,lng,tz]=route.origin;
 const [hotel,addr,hlat,hlng,web]=route.hotel;
 return {
  id:route.id, title:'Пример поездки · '+route.name,
  dest:{name:route.name,admin:route.admin,country:'Казахстан',cc:'KZ',lat:route.lat,lng:route.lng,tz:'Asia/Almaty',pop:route.pop},
  home:{name,country,cc,lat,lng,tz}, hotel:{name:hotel,addr,lat:hlat,lng:hlng,web},
  from:'2026-12-26',to:'2027-01-02',out:{},back:{},
  people:[{n:'Папа',age:'a',e:'👨'},{n:'Мама',age:'a',e:'👩'},{n:'Сын',age:'8',e:'👦'},{n:'Дочка',age:'4',e:'👧'}],
  ints:['nature','kids','food','culture'],cit:cc,rel:'none'
 };
}
