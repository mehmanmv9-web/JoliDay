/* Six sample cities. Photos, hotel, flights, sights and tours of a city live together in its guide. */
const unsplash = (id, src, name, author, login, time='day') => Object.freeze({id,src:'city/'+src+'.webp',name,author,time,
 page:'https://unsplash.com/photos/'+id, profile:'https://unsplash.com/@'+login});
const home = {
 almaty:['Алматы','Казахстан','KZ',43.2389,76.8897,'Asia/Almaty'], astana:['Астана','Казахстан','KZ',51.1694,71.4491,'Asia/Almaty'],
 tashkent:['Ташкент','Узбекистан','UZ',41.2995,69.2401,'Asia/Tashkent'], istanbul:['Стамбул','Турция','TR',41.0082,28.9784,'Europe/Istanbul'],
 dubai:['Дубай','ОАЭ','AE',25.2048,55.2708,'Asia/Dubai']
};

const cityGuides = [
 {key:'astana', id:'demo-kz-astana', name:'Астана', en:'Astana', admin:'Астана', country:'Казахстан', cc:'KZ', tz:'Asia/Almaty', lat:51.1694, lng:71.4491, pop:1400000,
  description:'Байтерек, левый берег и вечерние огни', origin:home.tashkent, flight:['10:00','12:10','18:30','20:40'],
  hotel:['Rixos President Astana','улица Динмухамеда Кунаева, 7',51.13378,71.42138,'https://all.accor.com/hotel/B1Q3/index.en.shtml'],
  photos:[
   unsplash('JvQCPAtNMGw','astana','Байтерек и фонтаны','vikhesse','vikhesse'),
   unsplash('bZai-fXBVIg','astana-night','Акорда ночью','snowscat','snowscat','night'),
   unsplash('0MxImAFzo00','astana-mosque','Мечеть Хазрет Султан','vladuken','vladuken')],
  places:[
   ['Байтерек','view',51.12829,71.43046,'Главный символ столицы: смотровой шар с видом на левый берег.'],
   ['Хан Шатыр','mall',51.1325,71.40386,'Огромный прозрачный шатёр: магазины, кафе и развлечения для детей.'],
   ['Мечеть Хазрет Султан','sight',51.12545,71.47214,'Белая мечеть с высокими минаретами. Одежда должна закрывать плечи и колени.'],
   ['Национальный музей Казахстана','museum',51.11823,71.46938,'История страны и Золотой зал.'],
   ['Астана Опера','show',51.13546,71.41066,'Опера и балет рядом с отелем. Билеты лучше брать заранее.'],
   ['Дворец мира и согласия','sight',51.12313,71.46355,'Стеклянная пирамида по проекту Нормана Фостера.'],
   ['ЭКСПО и сфера «Нур Алем»','museum',51.09125,71.41281,'Музей энергии будущего внутри стеклянной сферы.'],
   ['Talan Towers','mall',51.12486,71.43228,'Башни и торговая галерея в деловом центре.']],
  tours:[['🌃','Вечерняя Астана: огни левого берега','evening city tour'],['🏙️','Байтерек, Хан Шатыр и пирамида','city highlights tour'],['🎭','Билеты в «Астана Опера»','opera tickets'],['🍽️','Ужин с национальной кухней','food tour']],
  pack:{scene:'city',tips:['Гостя принято угощать — от чая отказываться невежливо.','Старшим уступают место и здороваются первыми.','Зимой очень холодно и ветрено: тёплая обувь, шапка и перчатки обязательны.','В городе почти везде платят картой и Kaspi QR.','В мечеть — закрытые плечи и колени, женщинам платок.'],
   facts:['Астана стала столицей в 1997 году.','С 2019 по 2022 год город назывался Нур‑Султан.','Высота Байтерека — 97 метров: напоминание о годе переноса столицы.','Астана — одна из самых холодных столиц мира.','Пирамиду и Хан Шатыр спроектировало бюро Нормана Фостера.']},
  taxi:'Yandex Go и inDrive — цена видна до поездки. Из аэропорта вызывайте машину в приложении или у официальной стойки.'},

 {key:'dubai', id:'demo-ae-dubai', name:'Дубай', en:'Dubai', admin:'Дубай', country:'ОАЭ', cc:'AE', tz:'Asia/Dubai', lat:25.2048, lng:55.2708, pop:3600000,
  description:'Бурдж-Халифа, фонтаны и дорогие бутики', origin:home.astana, flight:['09:00','13:10','16:30','22:20'],
  hotel:['Armani Hotel Dubai','Бурдж-Халифа, бульвар Шейха Мохаммеда бин Рашида, 1',25.19746,55.27473],
  photos:[
   unsplash('Fr6zexbmjmc','dubai','Бурдж-Халифа на закате','david__r','david__r'),
   unsplash('WyfXOHgI49s','dubai-night','Даунтаун Дубая вечером','fabbel78','fabbel78','night'),
   unsplash('LgTFqDHnz9U','dubai-souk','Набережная Сук аль-Бахар','usmanyousaf','usmanyousaf','night')],
  places:[
   ['Бурдж-Халифа','view',25.19703,55.27413,'Самое высокое здание мира. Время на закат раскупают первым.'],
   ['Дубай Молл','mall',25.19704,55.27895,'Модные бутики, аквариум и каток под одной крышей.'],
   ['Фонтаны Дубай','sight',25.19512,55.27517,'Вечернее шоу воды и света у подножия башни.'],
   ['Музей будущего','museum',25.21915,55.28187,'Кольцо с арабской каллиграфией и выставки о технологиях.'],
   ['Дубай Опера','show',25.19566,55.27195,'Концерты и спектакли в Даунтауне.'],
   ['Дубайская рамка','view',25.23546,55.30037,'Мост на высоте 150 метров: старый и новый город сразу.'],
   ['Сук аль-Бахар','market',25.19477,55.27701,'Рестораны и сувениры с видом на фонтаны.'],
   ['Бурдж-эль-Араб','sight',25.14143,55.18515,'Знаменитый отель-парус на собственном острове.']],
  tours:[['🏙️','Подъём на Бурдж-Халифу','Burj Khalifa tickets'],['🛥️','Прогулка на яхте у Марины','yacht cruise marina'],['🚁','Вертолёт над городом','helicopter tour'],['🍽️','Ужин с видом на фонтаны','fountain dinner']],
  pack:{scene:'city'}},

 {key:'newyork', id:'demo-us-newyork', name:'Нью-Йорк', en:'New York', admin:'Нью-Йорк', country:'США', cc:'US', tz:'America/New_York', lat:40.7580, lng:-73.9855, pop:8300000,
  description:'Манхэттен, Пятая авеню и Бродвей', origin:home.almaty, flight:['08:00','19:00','20:00','+2 02:00'],
  hotel:['The Plaza','768 5th Avenue, New York, NY 10019',40.76446,-73.97449,'https://www.theplazany.com/'],
  photos:[
   unsplash('_QdFx92MO2U','newyork','Манхэттен и Бруклинский мост','lucabravo','lucabravo'),
   unsplash('fPaCAQKkRqY','newyork-night','Эмпайр-стейт-билдинг ночью','jonathanroger','jonathanroger','night'),
   unsplash('UMyRY3GcsnI','newyork-fifth','Пятая авеню','gianviphotos','gianviphotos')],
  places:[
   ['Эмпайр-стейт-билдинг','view',40.74844,-73.98566,'Смотровая площадка с видом на весь Манхэттен.'],
   ['Таймс-сквер','sight',40.75701,-73.98597,'Огни, экраны и театры Бродвея вокруг.'],
   ['Рокфеллер-центр','view',40.75926,-73.97996,'Смотровая Top of the Rock, зимой — каток и главная ёлка.'],
   ['Музей современного искусства','museum',40.76161,-73.9775,'«Звёздная ночь» Ван Гога и лучшие художники XX века.'],
   ['Метрополитен-музей','museum',40.77944,-73.96338,'Один из крупнейших музеев мира на Пятой авеню.'],
   ['Гранд-Сентрал','sight',40.75281,-73.97718,'Вокзал 1913 года со звёздным потолком.'],
   ['Карнеги-холл','show',40.76503,-73.97989,'Легендарный концертный зал в двух шагах от отеля.'],
   ['Зоопарк Центрального парка','kids',40.76761,-73.97188,'Морские львы и пингвины рядом с отелем.']],
  tours:[['🎭','Билеты на Бродвей','Broadway show tickets'],['🏙️','Смотровые площадки Манхэттена','observation deck tickets'],['🛥️','Катер к статуе Свободы','Statue of Liberty cruise'],['🚁','Вертолёт над Манхэттеном','helicopter tour']],
  pack:{scene:'city'}},

 {key:'tashkent', id:'demo-uz-tashkent', name:'Ташкент', en:'Tashkent', admin:'Ташкент', country:'Узбекистан', cc:'UZ', tz:'Asia/Tashkent', lat:41.2995, lng:69.2401, pop:3000000,
  description:'Tashkent City, широкие проспекты и Чорсу', origin:home.almaty, flight:['11:00','12:40','19:00','20:35'],
  hotel:['Hyatt Regency Tashkent','проспект Навои, 1А',41.31653,69.27766],
  photos:[
   unsplash('t6UpMUYPJwk','tashkent','Башни Tashkent City на закате','sultanikromov','sultanikromov'),
   unsplash('B2cjEqvshl8','tashkent-dome','Голубой купол и айван','fardevio','fardevio'),
   unsplash('XaBjNfCRBw0','tashkent-hotel','Гостиница «Узбекистан»','dashanovasha','dashanovasha')],
  places:[
   ['Сквер Амира Темура','sight',41.31173,69.2811,'Сердце города: памятник, аллеи и гостиница «Узбекистан».'],
   ['Музей истории Темуридов','museum',41.31372,69.27899,'Голубой купол и история эпохи Темура рядом с отелем.'],
   ['Чорсу','market',41.32623,69.23686,'Главный базар под бирюзовым куполом: специи, лепёшки, сладости.'],
   ['Ансамбль Хазрати Имам','sight',41.33731,69.24008,'Мечети и медресе старого города.'],
   ['Мечеть Минор','sight',41.3353,69.275,'Белоснежная мечеть на берегу канала Анхор.'],
   ['Театр имени Навои','show',41.30922,69.27151,'Опера и балет в здании архитектора Щусева.'],
   ['Magic City','kids',41.30356,69.24502,'Парк развлечений с замком, аквариумом и вечерним шоу.'],
   ['Ташкентская телебашня','view',41.34559,69.28475,'Высота 375 метров, есть смотровая площадка.']],
  tours:[['🚇','Самые красивые станции метро','metro tour'],['🏙️','Обзорная поездка по центру','city tour'],['🍽️','Плов и восточные сладости','food tour'],['🎭','Вечер в театре Навои','opera tickets']],
  taxi:'Yandex Go и MyTaxi — цена видна до поездки. Из аэропорта вызывайте машину в приложении, а не у выхода.'},

 {key:'samarkand', id:'demo-uz-samarkand', name:'Самарканд', en:'Samarkand', admin:'Самаркандская область', country:'Узбекистан', cc:'UZ', tz:'Asia/Samarkand', lat:39.6542, lng:66.9597, pop:570000,
  description:'Регистан, бирюзовые купола и Шёлковый путь', origin:home.istanbul, flight:['19:00','+1 01:30','03:30','06:30'],
  hotel:['Mövenpick Samarkand','Университетский бульвар',39.65005,66.96267],
  photos:[
   unsplash('hvLu3ABC1n0','samarkand','Регистан в вечерних огнях','demac_csgo','demac_csgo','night'),
   unsplash('5OZy4VAP2Mg','samarkand-square','Площадь Регистан','aleksander_stypczynski','aleksander_stypczynski'),
   unsplash('x-xwFxX2wVU','samarkand-evening','Медресе Регистана','aydinabdullah','aydinabdullah')],
  places:[
   ['Регистан','sight',39.65478,66.97576,'Три медресе на одной площади. Приходите днём и ещё раз вечером, когда включают свет.'],
   ['Гур-Эмир','sight',39.64846,66.96909,'Мавзолей Темура с ребристым голубым куполом.'],
   ['Мечеть Биби-Ханым','sight',39.66069,66.98006,'Одна из крупнейших мечетей своего времени.'],
   ['Шахи-Зинда','sight',39.66248,66.98781,'Улица мавзолеев с самой тонкой мозаикой города.'],
   ['Сиабский базар','market',39.66279,66.98054,'Самаркандские лепёшки, халва и сухофрукты.'],
   ['Обсерватория Улугбека','museum',39.67523,67.00554,'Здесь в XV веке измеряли движение звёзд.'],
   ['Музей «Афрасиаб»','museum',39.66941,66.99334,'Фрески VII века из древнего города.'],
   ['Вечный город','kids',39.65384,67.06128,'Парк с ремесленниками и улочками в старинном стиле.']],
  tours:[['🌃','Регистан вечером','Registan evening tour'],['🏛️','Памятники Темуридов с гидом','Timurid monuments tour'],['📜','Мастерская самаркандской бумаги','paper workshop'],['🍽️','Самаркандский плов','plov cooking class']],
  taxi:'Yandex Go работает по всему городу, цена видна до поездки. Между памятниками центра удобно ходить пешком.'},

 {key:'almaty', id:'demokz', name:'Алматы', en:'Almaty', admin:'Алматы', country:'Казахстан', cc:'KZ', tz:'Asia/Almaty', lat:43.2389, lng:76.8897, pop:2200000,
  description:'Золотой квадрат, бутики и вечерний город', origin:home.dubai, flight:['10:00','15:40','17:00','20:40'],
  hotel:['Rixos Almaty','проспект Сейфуллина, 506/99',43.24951,76.93463,'https://all.accor.com/hotel/B1N9/index.en.shtml'],
  photos:[
   unsplash('pv5cWgpoZ7o','almaty','Алматы','winfer','winfer'),
   unsplash('tpIDyt8ocF8','almaty-night','Гостиница «Казахстан» ночью','akpanov','akpanov','night'),
   unsplash('B-M_N2YtaSg','almaty-old','Проспект в центре города','etienneflorent','etienneflorent')],
  places:[
   ['Театр оперы и балета имени Абая','show',43.24865,76.94579,'Главная сцена города в Золотом квартале.'],
   ['Кок-Тобе','view',43.2331,76.97553,'Канатная дорога прямо из центра и вид на ночной город.'],
   ['Esentai Mall','mall',43.21732,76.92822,'Самые дорогие бутики города и рестораны.'],
   ['Арбат','sight',43.26138,76.93707,'Пешеходная улица с кафе, музыкантами и магазинами.'],
   ['Центральный государственный музей','museum',43.23591,76.95072,'История страны и копия Золотого человека.'],
   ['Музей искусств имени Кастеева','museum',43.23564,76.91949,'Крупнейшее собрание живописи Казахстана.'],
   ['Зелёный базар','market',43.26368,76.9552,'Фрукты, орехи и местные сладости.'],
   ['Dostyk Plaza','mall',43.23341,76.95678,'Магазины, кино и рестораны в центре.']],
  tours:[['🌃','Ночной Алматы и Кок-Тобе','Kok Tobe night tour'],['🏙️','Прогулка по Золотому кварталу','city walking tour'],['☕','Кофейни и рестораны центра','food tour'],['🎭','Вечер в театре Абая','opera tickets']],
  pack:{scene:'city',tips:['Гостя принято угощать — от чая отказываться невежливо, можно взять немного.','Старшим уступают место и здороваются первыми.','Почти везде платят картой и Kaspi QR; наличные нужны на базаре.','Утром и вечером в центре пробки: закладывайте лишние полчаса.','Улицы идут «вверх» к югу и «вниз» к северу — так объясняют дорогу.']}}
];

/* Older samples may still be saved in a browser. They keep working, but are no longer offered. */
const retiredDemos = ['demo','demo-kz-turkistan','demo-kz-borovoe','demo-kz-aktau','demo-kz-shymkent','demo-kz-kolsay'];
const guideVersion = 3;
const allPhotos = cityGuides.flatMap(city=>city.photos);

function cityGuide(dest){
 const name=String(dest?.name||'').toLowerCase();
 return cityGuides.find(city=>city.cc===dest?.cc&&(city.name.toLowerCase()===name||city.en.toLowerCase()===name))||null;
}
function cityHighlights(trip){
 const base=trip.hotel?.lat?trip.hotel:trip.dest;
 return (cityGuide(trip.dest)?.places||[]).map(([n,k,lat,lng,x],i)=>({n,local:n,lat,lng,k,x,s:60-i,m:dist(base.lat,base.lng,lat,lng),hrs:'',web:'',tel:'',wp:'',guide:true}));
}
/* Church sights are left out of suggestions; mosques stay. A traveller who chose Christianity still sees everything. */
const churchWords=/церк|собор|часовн|монастыр|кост[её]л|кирх|базилик|православ|church|cathedral|chapel|basilica|monastery|abbey/i;
const mosqueWords=/мечет|mosque|masjid|masjit/i;
function suggestedPlace(name,tags){
 if(T?.rel==='christian')return true;
 if(tags?.religion==='christian')return false;
 return !churchWords.test(name)||mosqueWords.test(name);
}

function photoCredit(photo){
 return `<a href="${photo.profile}" target="_blank" rel="noopener noreferrer">@${esc(photo.author)}</a> · <a href="${photo.page}" target="_blank" rel="noopener noreferrer">Unsplash ↗</a>`;
}
function cityGallery(){
 return cityGuides.map(city=>`<section class="j-gallery-city" id="city-${city.key}"><div class="j-gallery-head"><h2>${city.name}</h2><p>${city.description}</p><a class="act pri" href="?view=home#open-${city.key}">Открыть пример →</a></div>
 <div class="j-gallery-grid">${city.photos.map(photo=>`<figure id="photo-${photo.id}"><img src="${photo.src}" loading="lazy" decoding="async" alt="${esc(photo.name)}"><figcaption><strong>${photo.name}</strong><span class="notranslate">${photoCredit(photo)}</span></figcaption></figure>`).join('')}</div></section>`).join('');
}

const cityDest=city=>({name:city.name,admin:city.admin,country:city.country,cc:city.cc,lat:city.lat,lng:city.lng,tz:city.tz,pop:city.pop});
function cityDemo(city){
 const [name,country,cc,lat,lng,tz]=city.origin;
 const [hotel,addr,hlat,hlng,web]=city.hotel;
 const from='2026-12-26',to='2027-01-02';
 const at=(date,time)=>{const [,shift,clock]=time.match(/^(?:\+(\d) )?(\d\d:\d\d)$/);return addD(date,Number(shift||0))+'T'+clock};
 const [d1,a1,d2,a2]=city.flight;
 const trip={
  id:city.id, guide:guideVersion, title:'Пример поездки',
  dest:cityDest(city),
  home:{name,country,cc,lat,lng,tz}, hotel:{name:hotel,addr,lat:hlat,lng:hlng,...(web?{web}:{})},
  from,to,out:{no:'',dep:at(from,d1),arr:at(from,a1)},back:{no:'',dep:at(to,d2),arr:at(to,a2)},
  people:[{n:'Папа',age:'a',e:'👨'},{n:'Мама',age:'a',e:'👩'},{n:'Сын',age:'8',e:'👦'},{n:'Дочка',age:'4',e:'👧'}],
  ints:['shop','culture','night','food','kids'],cit:cc,rel:'none'
 };
 trip.cache={pool:{t:0,d:cityHighlights(trip)}};
 return trip;
}
