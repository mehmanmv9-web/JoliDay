/* ---------- Наборы стран ---------- */
const PACKS={
 UZ:{scene:'old',c:['#0b7285','#c9a227','#1971c2'],hi:'Assalomu alaykum!',lang:'uz-UZ',
  apps:'Такси: Yandex Go, MyTaxi · Поезда: «Афросиаб» · Еда: Yandex Eats, Uzum Tezkor',
  tips:['Хлеб не кладут вверх дном и не режут ножом — его ломают руками.','Чай наливают неполную пиалу: это знак уважения.','В мечеть — закрытые плечи и колени, женщинам платок, обувь снимают.','На базаре торгуются спокойно и с улыбкой.','Летом днём жарко: памятники лучше смотреть утром и вечером.'],
  facts:['Ташкентское метро — первое в Средней Азии, оно открылось в 1977 году.','Самарканду больше двух с половиной тысяч лет.','Скоростной поезд «Афросиаб» соединяет Ташкент и Самарканд примерно за два часа.','Плов из Узбекистана входит в список наследия ЮНЕСКО.','Узбекистан — одна из двух стран мира, где до океана нужно пересечь две границы.'],
  ph:[['Привет','Assalomu alaykum','ассалому алейкум'],['Спасибо','Rahmat','рахмат'],['Сколько стоит?','Qancha turadi?','канча туради'],['Где туалет?','Hojatxona qayerda?','ходжатхона каерда'],['Не остро','Achchiq emas','аччик эмас'],['Помогите!','Yordam bering!','ёрдам беринг'],['Счёт, пожалуйста','Hisobni bering, iltimos','хисобни беринг илтимос'],['Очень вкусно','Juda mazali','жуда мазали'],['Не понимаю','Tushunmayapman','тушунмаяпман'],['Воду, пожалуйста','Suv bering, iltimos','сув беринг илтимос']]},
 TH:{scene:'tropic',c:['#f08c00','#e64980','#1c7ed6'],hi:'สวัสดี · Sawasdee',lang:'th-TH',

  apps:'Такси: Grab, Bolt · Еда: Grab Food',entry:['Карта прибытия TDAC — заполнить онлайн за 3 дня до прилёта','https://tdac.immigration.go.th/'],
  tips:['Голову человека не трогают — даже детей.','Ноги не направляют на людей и изображения Будды.','В храм — плечи и колени закрыты.','Торгуйтесь на рынках, но с улыбкой.','Пейте только бутилированную воду.'],
  facts:['Таиланд никогда не был колонией европейцев.','Слон — символ страны.','По буддийскому календарю сейчас 2569 год.','Тайцы едят ложкой, а вилкой подталкивают еду.','В тайском алфавите 44 согласные.'],
  ph:[['Привет','สวัสดี','саватди'],['Спасибо','ขอบคุณ','кхоп кхун'],['Сколько стоит?','เท่าไหร่','тхао рай'],['Где туалет?','ห้องน้ำอยู่ที่ไหน','хонг нам ю тхи най'],['Не остро','ไม่เผ็ด','май пет'],['Помогите!','ช่วยด้วย','чуай дуай'],['Счёт, пожалуйста','เช็คบิล','чек бин'],['Вкусно','อร่อย','арой'],['Не понимаю','ไม่เข้าใจ','май кхау чай'],['Воду, пожалуйста','ขอน้ำเปล่า','кхо нам плао']]},
 KZ:{scene:'mountain',c:['#1c7ed6','#f59f00','#0b7285'],hi:'Сәлем · Салем!',lang:'kk-KZ',

  apps:'Такси: Yandex Go, inDrive · Карты: 2GIS · Оплата: Kaspi QR · Еда: Wolt, Glovo',
  tips:['Гостя принято угощать — от чая отказываться невежливо, можно взять немного.','Хлеб (нан) не кладут вверх дном и не выбрасывают.','Старшим уступают место и здороваются первыми.','В горы (Шымбулак, Медеу, БАО) — тёплая одежда даже летом, погода меняется быстро.','В Алматы почти везде платят картой и Kaspi QR; наличные нужны на базаре.'],
  facts:['Казахстан — 9-я по площади страна мира и крупнейшая страна без выхода к океану.','Яблоко родом из Казахстана: дикая яблоня Сиверса растёт под Алматы, а «Алма-Ата» значит «отец яблок».','С Байконура в 1961 году полетел Гагарин — первый человек в космосе.','Медеу — самый высокогорный каток в мире, 1 691 м над морем.','Казахи традиционно знают своих предков до 7-го колена — «жеті ата».'],
  ph:[['Привет','Сәлеметсіз бе','салеметсиз бе'],['Спасибо','Рахмет','рахмет'],['Сколько стоит?','Қанша тұрады?','канша турады'],['Где туалет?','Дәретхана қайда?','даретхана кайда'],['Не остро','Ащы емес','ащы емес'],['Помогите!','Көмектесіңіз!','комектесиниз'],['Счёт, пожалуйста','Есепшот, өтінемін','есепшот отинемин'],['Очень вкусно','Өте дәмді','оте дамди'],['Не понимаю','Түсінбеймін','тусинбеймин'],['Воду, пожалуйста','Су беріңізші','су бериниз']]},
 TR:{scene:'old',c:['#e03131','#f08c00','#1971c2'],hi:'Merhaba!',lang:'tr-TR',
  apps:'Такси: BiTaksi, Uber · Еда: Yemeksepeti',
  tips:['В мечеть — плечи и колени закрыты, женщинам платок.','Чай предлагают везде — отказываться можно вежливо.','На базаре принято торговаться.','В ресторанах чаевые 5–10%.','Воду лучше пить бутилированную.'],
  facts:['Стамбул стоит сразу в Европе и Азии.','Турки пьют больше чая на человека, чем кто‑либо в мире.','Тюльпаны в Европу попали из Османской империи.','Святой Николай (Санта‑Клаус) жил в Анталье.','Кофе по‑турецки — объект наследия ЮНЕСКО.'],
  ph:[['Привет','Merhaba','мерхаба'],['Спасибо','Teşekkür ederim','тешеккюр эдерим'],['Сколько стоит?','Ne kadar?','не кадар'],['Где туалет?','Tuvalet nerede?','туалет нереде'],['Не остро','Acısız olsun','ачысыз олсун'],['Помогите!','İmdat!','имдат'],['Счёт, пожалуйста','Hesap lütfen','хесап лютфен'],['Очень вкусно','Çok lezzetli','чок леззетли'],['Не понимаю','Anlamıyorum','анламыёрум'],['Воду, пожалуйста','Su lütfen','су лютфен']]},
 AE:{scene:'desert',c:['#c9a227','#2b8a3e','#e03131'],hi:'مرحبا · Marhaba',lang:'ar-AE',
  apps:'Такси: Careem, Uber · Метро Дубая',
  tips:['В общественных местах — скромная одежда.','Не пейте и не ешьте на улице в Рамадан днём.','Фото людей — только с разрешения.','Пятница — выходной день, многое открыто после молитвы.','Летом днём очень жарко — гуляйте утром и вечером.'],
  facts:['Бурдж‑Халифа — самое высокое здание мира (828 м).','В Дубае есть горнолыжный склон внутри ТЦ.','Эмираты — союз 7 эмиратов.','Полиция Дубая ездит и на суперкарах.','Финики — главное традиционное угощение.'],
  ph:[['Привет','مرحبا','мархаба'],['Спасибо','شكرا','шукран'],['Сколько стоит?','بكم؟','бикам'],['Где туалет?','أين الحمام؟','айна аль‑хаммам'],['Не остро','بدون شطة','бидун шатта'],['Помогите!','النجدة!','ан‑наджда'],['Счёт, пожалуйста','الحساب من فضلك','аль‑хисаб мин фадлак'],['Вкусно','لذيذ','лязиз'],['Не понимаю','لا أفهم','ля афхам'],['Вода','ماء','маа']]},
 EG:{scene:'desert',c:['#e8590c','#c9a227','#1971c2'],hi:'أهلا · Ahlan',lang:'ar-EG',
  apps:'Такси: Uber, Careem',
  tips:['Воду из‑под крана не пьют — только бутилированную.','Чаевые («бакшиш») ждут почти везде.','Торгуйтесь — первая цена часто завышена.','За фото с верблюдом могут попросить деньги.','Солнцезащита обязательна даже зимой.'],
  facts:['Пирамиде Хеопса около 4 500 лет.','Нил — одна из самых длинных рек мира.','Красное море — одно из самых тёплых морей.','Древние египтяне придумали 365‑дневный календарь.','Кошки в Египте считались священными.'],
  ph:[['Привет','أهلا','ахлан'],['Спасибо','شكرا','шукран'],['Сколько стоит?','بكام؟','бикам'],['Где туалет?','فين الحمام؟','фейн иль‑хаммам'],['Не остро','من غير شطة','мин гейр шатта'],['Помогите!','الحقوني!','илхаъуни'],['Счёт, пожалуйста','الحساب لو سمحت','иль‑хисаб лау самaхт'],['Вкусно','حلو قوي','хелв ауи'],['Не понимаю','مش فاهم','миш фахем'],['Вода','مية','мая']]},
 VN:{scene:'tropic',c:['#e03131','#fab005','#2f9e44'],hi:'Xin chào!',lang:'vi-VN',
  apps:'Такси и еда: Grab, Be, Xanh SM',
  tips:['Переходите дорогу медленно и ровно — мопеды объедут.','Торгуйтесь на рынках.','Пейте бутилированную воду.','Снимайте обувь при входе в дом и храм.','Наличные донги нужны почти везде.'],
  facts:['Вьетнам — один из крупнейших экспортёров кофе.','Залив Халонг — около 2 000 островов.','Суп фо едят даже на завтрак.','Мопедов во Вьетнаме больше 60 миллионов.','Пещера Шондонг — самая большая в мире.'],
  ph:[['Привет','Xin chào','син чао'],['Спасибо','Cảm ơn','кам он'],['Сколько стоит?','Bao nhiêu tiền?','бао ньеу тьен'],['Где туалет?','Nhà vệ sinh ở đâu?','ня ве шинь о дау'],['Не остро','Không cay','хонг кай'],['Помогите!','Cứu tôi với!','кыу той вой'],['Счёт, пожалуйста','Tính tiền','тинь тьен'],['Очень вкусно','Ngon quá','нгон куа'],['Не понимаю','Tôi không hiểu','той хонг хиеу'],['Вода','Nước','нык']]},
 GE:{scene:'mountain',c:['#e03131','#f8f9fa','#2b8a3e'],hi:'გამარჯობა · Gamarjoba',lang:'ka-GE',
  apps:'Такси: Bolt, Yandex Go',
  tips:['Грузинское гостеприимство безгранично — готовьтесь к угощениям.','В церковь женщинам — платок и юбка.','Тосты за столом — важная традиция.','Хинкали едят руками, хвостик оставляют.','Горные дороги извилистые — берите таблетки от укачивания.'],
  facts:['Грузинскому вину около 8 000 лет.','У грузинского алфавита нет заглавных букв.','Казбек — гора высотой 5 054 м.','Хачапури бывает больше 10 видов.','Тбилиси значит «тёплый» — из‑за горячих источников.'],
  ph:[['Привет','გამარჯობა','гамарджоба'],['Спасибо','მადლობა','мадлоба'],['Сколько стоит?','რა ღირს?','ра гхирс'],['Где туалет?','სად არის ტუალეტი?','сад арис туалети'],['Помогите!','მიშველეთ!','мишвелет'],['Счёт, пожалуйста','ანგარიში, თუ შეიძლება','ангариши ту шеидзлеба'],['Вкусно','გემრიელია','гемриелиа'],['Не понимаю','ვერ გავიგე','вер гавиге'],['Вода','წყალი','цкали']]},
 US:{scene:'city',c:['#1c7ed6','#e03131','#f8f9fa'],hi:'Hello!',lang:'en-US',
  apps:'Такси: Uber, Lyft · Метро',
  tips:['Чаевые в ресторане — 18–20% от счёта.','Цены в магазинах обычно без налога — он добавится на кассе.','Переходите дорогу только на зелёный.','Алкоголь продают с 21 года.','Курить в общественных местах часто запрещено.'],
  facts:['Статуе Свободы почти 140 лет.','В Нью‑Йорке говорят на 800 языках.','Центральный парк больше Монако.','В США 6 часовых поясов.','Первый «гамбургер» придумали в США в XIX веке.'],
  ph:[['Привет','Hello','хэллоу'],['Спасибо','Thank you','сэнк ю'],['Сколько стоит?','How much is it?','хау мач из ит'],['Где туалет?','Where is the restroom?','уэр из зэ рэструм'],['Не остро','Not spicy, please','нот спайси плиз'],['Помогите!','Help!','хэлп'],['Счёт, пожалуйста','Check, please','чек плиз'],['Очень вкусно','Delicious','дилишес'],['Не понимаю','I don’t understand','ай доунт андерстэнд'],['Воду, пожалуйста','Water, please','уотер плиз']]},
 IT:{scene:'old',c:['#2f9e44','#f8f9fa','#e03131'],hi:'Ciao!',lang:'it-IT',
  apps:'Такси: FreeNow, itTaxi · Поезда Trenitalia',
  tips:['Капучино пьют до обеда.','В храмы — плечи и колени закрыты.','«Coperto» в счёте — плата за хлеб и сервис.','Музеи бронируйте заранее.','Обед с 13 до 15, ужин после 19:30.'],
  facts:['В Италии больше всего объектов ЮНЕСКО в мире.','Пиццу «Маргарита» назвали в честь королевы.','Венеция стоит на 118 островах.','Колизей вмещал около 50 000 зрителей.','Ватикан — самая маленькая страна мира.'],
  ph:[['Привет','Ciao / Buongiorno','чао / бонджорно'],['Спасибо','Grazie','грацие'],['Сколько стоит?','Quanto costa?','куанто коста'],['Где туалет?','Dov’è il bagno?','дове иль баньо'],['Помогите!','Aiuto!','аюто'],['Счёт, пожалуйста','Il conto, per favore','иль конто пер фаворе'],['Очень вкусно','Buonissimo','буониссимо'],['Не понимаю','Non capisco','нон каписко'],['Воду, пожалуйста','Acqua, per favore','акуа пер фаворе']]},
 ES:{scene:'old',c:['#e03131','#fab005','#e8590c'],hi:'¡Hola!',lang:'es-ES',
  apps:'Такси: Cabify, FreeNow, Uber',
  tips:['Обедают в 14–16, ужинают после 21.','Сиеста: днём часть магазинов закрыта.','Тапас — маленькие закуски, их заказывают много.','Чаевые необязательны, 5–10% приятно.','На пляже — солнцезащитный крем обязателен.'],
  facts:['Саграда Фамилия строится с 1882 года.','Испания — крупнейший производитель оливкового масла.','В Испании празднуют «битву помидорами» Томатину.','Испанский — второй язык мира по числу носителей.','Мадрид — самая высокая столица Западной Европы.'],
  ph:[['Привет','Hola','ола'],['Спасибо','Gracias','грасиас'],['Сколько стоит?','¿Cuánto cuesta?','куанто куэста'],['Где туалет?','¿Dónde está el baño?','донде эста эль баньо'],['Не остро','Sin picante','син пиканте'],['Помогите!','¡Ayuda!','аюда'],['Счёт, пожалуйста','La cuenta, por favor','ла куэнта пор фавор'],['Очень вкусно','Muy rico','муй рико'],['Не понимаю','No entiendo','но энтьендо'],['Воду, пожалуйста','Agua, por favor','агуа пор фавор']]},
 FR:{scene:'city',c:['#1c7ed6','#f8f9fa','#e03131'],hi:'Bonjour !',lang:'fr-FR',
  apps:'Такси: G7, Uber, Bolt · Метро',
  tips:['Всегда начинайте с «Bonjour» — это вежливо.','Чаевые уже в счёте, можно оставить немного мелочи.','Вода из‑под крана питьевая — просите «carafe d’eau».','Музеи часто закрыты по понедельникам или вторникам.','Берегите вещи в метро.'],
  facts:['Франция — самая посещаемая страна мира.','Эйфелеву башню хотели снести через 20 лет.','Во Франции более 1 000 видов сыра.','Лувр — самый большой художественный музей мира.','Круассан на самом деле родом из Австрии.'],
  ph:[['Привет','Bonjour','бонжур'],['Спасибо','Merci','мерси'],['Сколько стоит?','Combien ça coûte ?','комбьян са кут'],['Где туалет?','Où sont les toilettes ?','у сон ле туалет'],['Помогите!','Au secours !','о скур'],['Счёт, пожалуйста','L’addition, s’il vous plaît','ладисьон силь ву пле'],['Очень вкусно','C’est délicieux','се делисьё'],['Не понимаю','Je ne comprends pas','жё нё компран па'],['Воду, пожалуйста','De l’eau, s’il vous plaît','дё ло силь ву пле']]},
 ID:{scene:'tropic',c:['#e03131','#f08c00','#2f9e44'],hi:'Halo! · Om Swastiastu',lang:'id-ID',
  apps:'Такси и еда: Grab, Gojek',
  tips:['Левой рукой не передают вещи и деньги.','В храм — саронг и пояс (дают у входа).','Пейте бутилированную воду.','Торгуйтесь на рынках.','Обезьяны в храмах воруют очки и телефоны.'],
  facts:['Индонезия — 17 000 островов.','На Бали почти у каждого дома свой храм.','Комодский варан — самая большая ящерица мира.','Индонезия — крупнейшая мусульманская страна мира.','Кофе лювак делают при помощи зверька циветты.'],
  ph:[['Привет','Halo','хало'],['Спасибо','Terima kasih','терима каси'],['Сколько стоит?','Berapa harganya?','берапа харганья'],['Где туалет?','Di mana toilet?','ди мана туалет'],['Не остро','Tidak pedas','тидак педас'],['Помогите!','Tolong!','толонг'],['Счёт, пожалуйста','Minta bon','минта бон'],['Вкусно','Enak','энак'],['Не понимаю','Saya tidak mengerti','сая тидак менгерти'],['Вода','Air putih','аир путих']]},
 CN:{scene:'city',c:['#e03131','#fab005','#c92a2a'],hi:'你好 · Nǐ hǎo',lang:'zh-CN',
  apps:'Такси: DiDi · Оплата: Alipay, WeChat Pay',
  tips:['Установите Alipay или WeChat Pay — наличные берут не везде.','Google и WhatsApp могут не работать — заранее скачайте офлайн‑карты.','Кипячёную воду дают бесплатно почти везде.','Не втыкайте палочки вертикально в рис.','Торгуйтесь на рынках.'],
  facts:['Великая Китайская стена длиннее 20 000 км.','В Китае один часовой пояс на всю страну.','Чай, бумагу и компас изобрели в Китае.','Панды едят бамбук до 14 часов в день.','Китайский Новый год празднуют 15 дней.'],
  ph:[['Привет','你好','ни хао'],['Спасибо','谢谢','се‑се'],['Сколько стоит?','多少钱？','до шао цянь'],['Где туалет?','洗手间在哪里？','си шоу цзянь цзай нали'],['Не остро','不要辣','бу яо ла'],['Помогите!','救命！','цзю мин'],['Счёт, пожалуйста','买单','май дань'],['Вкусно','好吃','хао чи'],['Не понимаю','我听不懂','во тин бу дун'],['Вода','水','шуй']]}};
PACKS.MV={...PACKS.ID,scene:'tropic',c:['#0c8599','#2f9e44','#e03131'],hi:'Assalaamu alaikum',lang:'en-US',apps:'Между островами — катера и гидросамолёты',
 tips:['Мальдивы — мусульманская страна: на местных островах скромная одежда.','Алкоголь — только на курортных островах.','Риф не трогайте руками и не вставайте на кораллы.','Солнце очень сильное — крем и футболка для купания.'],
 facts:['Мальдивы — около 1 200 островов.','Это самая низкая страна мира — в среднем 1,5 м над морем.','Ночью на некоторых пляжах светится планктон.','Под водой на Мальдивах есть ресторан.'],ph:PACKS.US.ph,entry:null};
const GEN_PH=PACKS.US.ph;

/* ---------- Оформление: сцена под страну ---------- */
function sceneSVG(type,night,c){const sky=night?['#0b1d3a','#26326b','#4b3f8f']:['#4dabf7','#a5d8ff','#ffe8cc'];
 const stars=night?Array.from({length:26},(_,i)=>`<circle class="tw" style="animation-delay:${(i%7)*.4}s" cx="${(i*53)%400}" cy="${(i*37)%120}" r="${i%3?1:1.6}" fill="#fff"/>`).join(''):'';
 const sun=night?`<circle cx="320" cy="58" r="20" fill="#fff3bf"/><circle cx="328" cy="52" r="17" fill="${sky[0]}"/>`:`<g class="sunr"><circle cx="320" cy="62" r="30" fill="#ffd43b"/><circle cx="320" cy="62" r="44" fill="#ffd43b" opacity=".25"/></g>`;
 const clouds=night?'':`<g class="cl1" fill="#fff" opacity=".9"><ellipse cx="80" cy="50" rx="34" ry="11"/><ellipse cx="100" cy="42" rx="20" ry="12"/></g><g class="cl2" fill="#fff" opacity=".7"><ellipse cx="230" cy="34" rx="26" ry="8"/></g>`;
 const defs=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".6" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient><linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night?'#1b3a6b':'#1c7ed6'}"/><stop offset="1" stop-color="${night?'#0b1d3a':'#3bc9db'}"/></linearGradient></defs>`;
 const palm=(x,y,s,fl)=>`<g transform="translate(${x} ${y}) scale(${fl?-s:s} ${s})"><path d="M0 0 C6 -40 2 -80 14 -112" stroke="#8d5524" stroke-width="7" fill="none" stroke-linecap="round"/><g class="sway" style="transform-origin:14px -112px"><path d="M14 -112 q-40 -10 -62 18 q34 -18 62 -18z M14 -112 q40 -14 62 14 q-34 -14 -62 -14z M14 -112 q-12 -34 -46 -40 q30 16 46 40z M14 -112 q18 -36 52 -36 q-34 12 -52 36z" fill="${night?'#2b6b3d':'#2f9e44'}"/><circle cx="12" cy="-106" r="5" fill="#6b3f1f"/><circle cx="20" cy="-104" r="5" fill="#6b3f1f"/></g></g>`;
 let land='';
 if(type==='tropic')land=`<rect y="150" width="400" height="110" fill="url(#se)"/><path class="wv" d="M0 160 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-opacity=".5" fill="none"/><path d="M0 215 q100 -30 220 -6 q110 20 180 -10 V260 H0z" fill="${night?'#8a7350':'#ffe3a3'}"/><g class="boat"><path d="M150 168 h46 l-8 10 h-32z" fill="#e8590c"/><path d="M170 168 v-20 l14 18z" fill="#fff"/></g>${palm(40,236,1)}${palm(372,240,.9,1)}`;
 else if(type==='city'){let b='';let x=0,i=0;while(x<400){const w=22+((i*17)%26),h=60+((i*41)%110);b+=`<rect x="${x}" y="${230-h}" width="${w}" height="${h}" fill="${night?'#1f2a4d':c[0]}" opacity="${.55+((i%3)*.15)}"/>`;for(let yy=230-h+8;yy<222;yy+=12)for(let xx=x+4;xx<x+w-4;xx+=8)if((xx*yy+i)%5<2)b+=`<rect class="${night?'tw':''}" x="${xx}" y="${yy}" width="3" height="5" fill="${night?'#ffe066':'#fff'}" opacity="${night?.9:.5}"/>`;x+=w+3;i++}land=`<rect y="200" width="400" height="60" fill="${night?'#0b1d3a':'#74c0fc'}"/>${b}<rect y="228" width="400" height="32" fill="${night?'#111a33':'#495057'}"/><path d="M0 244 h400" stroke="#ffd43b" stroke-dasharray="14 10" stroke-width="2"/>`}
 else if(type==='desert')land=`<path d="M0 190 q90 -40 200 0 t200 -8 V260 H0z" fill="${night?'#6b4f2a':'#f0c674'}"/><path d="M0 220 q120 -30 230 4 q90 20 170 -6 V260 H0z" fill="${night?'#7d5d33':'#e8a75a'}"/><g fill="${night?'#2b2140':c[0]}"><rect x="250" y="120" width="10" height="80"/><path d="M246 120 h18 l-9 -18z"/><path d="M270 200 v-34 a26 26 0 0 1 52 0 v34z"/><rect x="292" y="128" width="4" height="12"/></g>${palm(60,226,.85)}<text x="130" y="200" font-size="26">🐪</text>`;
 else if(type==='old')land=`<rect y="160" width="400" height="100" fill="url(#se)"/><path d="M0 170 q80 -60 170 -20 q60 -50 130 -10 q60 -30 100 0 V200 H0z" fill="${night?'#3b4a3a':'#a9c27a'}"/><g>${[20,60,100,140,190,240,290,340].map((x,i)=>`<rect x="${x}" y="${150-(i%3)*10}" width="34" height="${50+(i%3)*10}" fill="${night?'#c8b89a':'#fff'}" stroke="#dee2e6"/><rect x="${x+12}" y="${172-(i%3)*10}" width="8" height="10" fill="${night?'#ffd43b':c[2]||'#1971c2'}"/>${i%3===0?`<path d="M${x} ${150-(i%3)*10} a17 17 0 0 1 34 0z" fill="${c[2]||'#1971c2'}"/>`:''}`).join('')}</g><path d="M0 214 q100 -10 200 4 t200 -4 V260 H0z" fill="${night?'#8a7350':'#ffe3a3'}"/>`;
 else land=`<path d="M0 200 L70 100 L120 150 L190 60 L260 150 L310 100 L400 190 V260 H0z" fill="${night?'#2b3a55':'#5c7cfa'}"/><path d="M170 88 L190 60 L210 88 L200 84 L190 92 L180 84z M56 120 L70 100 L84 120z M298 116 L310 100 L322 116z" fill="#fff"/><path d="M0 215 q100 -30 200 0 t200 0 V260 H0z" fill="${night?'#2b6b3d':'#51cf66'}"/><path d="M352 232 l-14 0 l10 -16 l-7 0 l11 -18 l-6 0 l6 -14 l6 14 l-6 0 l11 18 l-7 0 l10 16z" fill="${night?'#1b4d2c':'#2b8a3e'}"/><path d="M378 236 l-11.200000000000001 0 l8.0 -12.8 l-5.6000000000000005 0 l8.8 -14.4 l-4.800000000000001 0 l4.800000000000001 -11.200000000000001 l4.800000000000001 11.200000000000001 l-4.800000000000001 0 l8.8 14.4 l-5.6000000000000005 0 l8.0 12.8z" fill="${night?'#1b4d2c':'#2b8a3e'}"/><path d="M330 238 l-9.799999999999999 0 l7.0 -11.2 l-4.8999999999999995 0 l7.699999999999999 -12.6 l-4.199999999999999 0 l4.199999999999999 -9.799999999999999 l4.199999999999999 9.799999999999999 l-4.199999999999999 0 l7.699999999999999 12.6 l-4.8999999999999995 0 l7.0 11.2z" fill="${night?'#1b4d2c':'#2b8a3e'}"/>`;
 return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">${defs}<rect width="400" height="260" fill="url(#sk)"/>${stars}${sun}${clouds}${land}</svg>`}

let RU_VOICE=null;
function pickVoice(){try{const vs=speechSynthesis.getVoices().filter(v=>/^ru/i.test(v.lang));
 const fem=/milena|alena|katya|katerina|svetlana|irina|anna|elena|dariya|daria|ekaterina|female|жен/i, male=/yuri|pavel|dmitr|maxim|male|муж/i;
 RU_VOICE=vs.find(v=>fem.test(v.name))||vs.find(v=>/google/i.test(v.name))||vs.find(v=>!male.test(v.name))||vs[0]||null}catch(e){}}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
const KST=document.getElementById('kstage');
function kOpen(title,html,bg){KST.innerHTML=`<div class="kst-h"><button class="kback" data-kclose>← Назад</button><b>${title}</b></div><div class="kst-b">${html}</div>`;KST.style.background=bg||'';KST.classList.add('on')}
function kClose(){if(typeof gClear==='function')gClear();KST.classList.remove('on');KST.innerHTML='';clearInterval(bubT);cancelAnimationFrame(bubR)}
KST.addEventListener('click',e=>{if(e.target.closest('[data-kclose]'))kClose()});
/* звуки и похвала */
let AC=null;function beep(f=660,d=.12,type='sine',v=.15){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(AC.destination);const t=AC.currentTime;g.gain.exponentialRampToValueAtTime(.001,t+d);o.start(t);o.stop(t+d)}catch(e){}}
function yay(){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.18,'triangle'),i*110))}
function sayKid(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='ru-RU';pickVoice();if(RU_VOICE)u.voice=RU_VOICE;u.rate=.95;u.pitch=1.15;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function confetti(){const box=document.createElement('div');box.className='confetti';box.innerHTML=Array.from({length:28},()=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*.6}s;font-size:${18+Math.random()*18}px">${['🎉','⭐','🌴','🐘','🎈','🌸'][Math.floor(Math.random()*6)]}</i>`).join('');document.getElementById('app').appendChild(box);setTimeout(()=>box.remove(),2600)}

/* ---------- 1. Раскраска ---------- */
const S='stroke="#1d2433" stroke-width="3" stroke-linejoin="round"';
const PICS={
 '🐘 Слон':`<rect class="rg" x="0" y="0" width="400" height="300" ${S} fill="#fff"/><rect class="rg" x="0" y="300" width="400" height="100" ${S} fill="#fff"/><circle class="rg" cx="340" cy="60" r="34" ${S} fill="#fff"/>
  <rect class="rg" x="120" y="250" width="34" height="80" rx="10" ${S} fill="#fff"/><rect class="rg" x="170" y="255" width="34" height="78" rx="10" ${S} fill="#fff"/><rect class="rg" x="235" y="255" width="34" height="78" rx="10" ${S} fill="#fff"/><rect class="rg" x="280" y="250" width="34" height="80" rx="10" ${S} fill="#fff"/>
  <ellipse class="rg" cx="215" cy="220" rx="115" ry="78" ${S} fill="#fff"/><path class="rg" d="M326 210 q30 -10 30 20" ${S} fill="none"/>
  <path class="rg" d="M118 170 C70 190 70 280 92 330 C96 342 112 342 112 330 C100 280 104 230 132 214Z" ${S} fill="#fff"/>
  <circle class="rg" cx="132" cy="160" r="58" ${S} fill="#fff"/><ellipse class="rg" cx="178" cy="160" rx="38" ry="52" ${S} fill="#fff"/><circle class="rg" cx="116" cy="146" r="8" ${S} fill="#fff"/>`,
 '🐠 Рыбка':`<rect class="rg" x="0" y="0" width="400" height="400" ${S} fill="#fff"/><path class="rg" d="M0 360 Q100 330 200 360 T400 360 V400 H0Z" ${S} fill="#fff"/>
  <path class="rg" d="M60 330 q-20 -60 10 -120 q20 50 0 120" ${S} fill="#fff"/><path class="rg" d="M340 340 q-25 -70 10 -140 q20 60 0 140" ${S} fill="#fff"/>
  <path class="rg" d="M290 200 L370 140 L360 200 L370 260Z" ${S} fill="#fff"/><ellipse class="rg" cx="200" cy="200" rx="110" ry="75" ${S} fill="#fff"/>
  <path class="rg" d="M180 128 Q210 80 250 132Z" ${S} fill="#fff"/><path class="rg" d="M200 160 q30 40 0 80" ${S} fill="none"/><circle class="rg" cx="135" cy="185" r="14" ${S} fill="#fff"/>
  <circle class="rg" cx="80" cy="120" r="12" ${S} fill="#fff"/><circle class="rg" cx="60" cy="80" r="8" ${S} fill="#fff"/><circle class="rg" cx="90" cy="45" r="10" ${S} fill="#fff"/>`,
 '🌴 Пальма':`<rect class="rg" x="0" y="0" width="400" height="250" ${S} fill="#fff"/><rect class="rg" x="0" y="250" width="400" height="60" ${S} fill="#fff"/><path class="rg" d="M0 300 Q200 270 400 300 V400 H0Z" ${S} fill="#fff"/>
  <circle class="rg" cx="300" cy="230" r="46" ${S} fill="#fff"/><path class="rg" d="M150 380 C160 300 175 220 200 140 L215 145 C195 220 185 300 182 380Z" ${S} fill="#fff"/>
  <path class="rg" d="M205 140 C160 100 100 110 70 150 C110 130 160 132 205 150Z" ${S} fill="#fff"/><path class="rg" d="M205 140 C250 95 310 100 340 140 C300 125 250 130 208 150Z" ${S} fill="#fff"/>
  <path class="rg" d="M205 140 C190 90 150 60 110 60 C150 80 180 105 200 146Z" ${S} fill="#fff"/><path class="rg" d="M205 140 C230 90 270 66 310 70 C270 86 240 110 212 146Z" ${S} fill="#fff"/>
  <circle class="rg" cx="196" cy="160" r="13" ${S} fill="#fff"/><circle class="rg" cx="218" cy="162" r="13" ${S} fill="#fff"/>`,
 '🐢 Черепаха':`<rect class="rg" x="0" y="0" width="400" height="400" ${S} fill="#fff"/><path class="rg" d="M0 330 Q200 300 400 330 V400 H0Z" ${S} fill="#fff"/>
  <ellipse class="rg" cx="120" cy="300" rx="34" ry="20" ${S} fill="#fff"/><ellipse class="rg" cx="280" cy="300" rx="34" ry="20" ${S} fill="#fff"/><ellipse class="rg" cx="110" cy="190" rx="30" ry="18" ${S} fill="#fff"/><ellipse class="rg" cx="290" cy="190" rx="30" ry="18" ${S} fill="#fff"/>
  <circle class="rg" cx="345" cy="240" r="34" ${S} fill="#fff"/><circle class="rg" cx="356" cy="230" r="6" ${S} fill="#fff"/>
  <ellipse class="rg" cx="200" cy="245" rx="120" ry="80" ${S} fill="#fff"/><circle class="rg" cx="200" cy="235" r="34" ${S} fill="#fff"/><circle class="rg" cx="140" cy="250" r="24" ${S} fill="#fff"/><circle class="rg" cx="260" cy="250" r="24" ${S} fill="#fff"/><circle class="rg" cx="170" cy="192" r="18" ${S} fill="#fff"/><circle class="rg" cx="230" cy="192" r="18" ${S} fill="#fff"/><circle class="rg" cx="200" cy="290" r="20" ${S} fill="#fff"/>`};
const PAL=['#ff4d4d','#ff9f1c','#ffd93d','#6bcb77','#2ec4b6','#4d96ff','#7b5cff','#ff6fb5','#8d5524','#c9c9c9','#1d2433','#ffffff'];
let colSel=PAL[3],colPic=Object.keys(PICS)[0];
function kColor(){kOpen('🎨 Раскраска',`<div class="cpics">${Object.keys(PICS).map(k=>`<button data-cp="${k}" class="${k===colPic?'on':''}">${k}</button>`).join('')}<button data-cp="free" class="${colPic==='free'?'on':''}">✏️ Рисовать</button></div>
 <div class="cboard" id="cboard"></div><div class="cpal">${PAL.map(c=>`<button data-col="${c}" style="background:${c}" class="${c===colSel?'on':''}"></button>`).join('')}</div>
 <div class="row2" style="margin-top:10px"><button class="act" id="cclear">🧽 Начать заново</button><button class="act pri" id="csave">💾 Сохранить</button></div>`,'#fff8ef');
 const draw=()=>{const b=document.getElementById('cboard');
  if(colPic==='free'){b.innerHTML='<canvas id="cfree" width="800" height="800"></canvas>';const cv=document.getElementById('cfree'),x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,800,800);x.lineCap='round';x.lineJoin='round';let d=false,lp=null;
   const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*800/r.height]};
   cv.onpointerdown=e=>{d=true;lp=pt(e);cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!d)return;const p=pt(e);x.strokeStyle=colSel;x.lineWidth=colSel==='#ffffff'?40:16;x.beginPath();x.moveTo(...lp);x.lineTo(...p);x.stroke();lp=p};cv.onpointerup=()=>d=false}
  else{const saved=LS.get('col_'+colPic,null);b.innerHTML=`<svg viewBox="0 0 400 400" id="csvg">${PICS[colPic]}</svg>`;if(saved)[...b.querySelectorAll('.rg')].forEach((r,i)=>{if(saved[i]&&r.getAttribute('fill')!=='none')r.setAttribute('fill',saved[i])});
   b.querySelector('svg').onclick=e=>{const r=e.target.closest('.rg');if(!r||r.getAttribute('fill')==='none')return;r.setAttribute('fill',colSel);beep(500+Math.random()*400,.08);LS.set('col_'+colPic,[...b.querySelectorAll('.rg')].map(x=>x.getAttribute('fill')))}}};
 draw();
 KST.querySelector('.cpics').onclick=e=>{const b=e.target.closest('[data-cp]');if(!b)return;colPic=b.dataset.cp;KST.querySelectorAll('[data-cp]').forEach(x=>x.classList.toggle('on',x===b));draw()};
 KST.querySelector('.cpal').onclick=e=>{const b=e.target.closest('[data-col]');if(!b)return;colSel=b.dataset.col;KST.querySelectorAll('[data-col]').forEach(x=>x.classList.toggle('on',x===b));beep(880,.05)};
 document.getElementById('cclear').onclick=()=>{LS.set('col_'+colPic,null);draw()};
 document.getElementById('csave').onclick=()=>{const svg=document.getElementById('csvg'),cvf=document.getElementById('cfree');const done=url=>{const a=document.createElement('a');a.href=url;a.download='raskraska.png';document.body.appendChild(a);a.click();a.remove();toast('Картинка сохранена 🎉')};
  if(cvf)return done(cvf.toDataURL('image/png'));const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=800;c.getContext('2d').drawImage(img,0,0,800,800);done(c.toDataURL('image/png'))};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">'+svg.innerHTML+'</svg>')}}

/* ---------- 2. Найди пару ---------- */
function kMemory(n){n=n||LS.get('mem_n',6);LS.set('mem_n',n);const E=['🐘','🐠','🌴','🐢','🥥','🛺','🦀','🌺','🐒','🍍'].slice(0,n);let deck=[...E,...E].sort(()=>Math.random()-.5),open=[],found=0,moves=0,lock=false;
 kOpen('🃏 Найди пару',`<div class="mlev">${[3,6,8].map(k=>`<button data-ml="${k}" class="${k===n?'on':''}">${k===3?'👶 Легко':k===6?'🧒 Средне':'🦸 Сложно'}</button>`).join('')}</div><div class="mstat" id="mstat">Ходов: 0</div><div class="mgrid g${n}">${deck.map((e,i)=>`<button class="mc" data-mi="${i}"><span>${e}</span></button>`).join('')}</div>`,'#eef6ff');
 KST.querySelector('.mlev').onclick=e=>{const b=e.target.closest('[data-ml]');if(b)kMemory(+b.dataset.ml)};
 KST.querySelector('.mgrid').onclick=e=>{const c=e.target.closest('.mc');if(!c||lock||c.classList.contains('up'))return;c.classList.add('up');beep(600,.06);open.push(c);
  if(open.length===2){moves++;document.getElementById('mstat').textContent='Ходов: '+moves;const[a,b]=open;
   if(deck[a.dataset.mi]===deck[b.dataset.mi]){a.classList.add('ok');b.classList.add('ok');open=[];found++;beep(988,.15,'triangle');
    if(found===n){setTimeout(()=>{yay();confetti();sayKid('Молодец! Все пары найдены!');document.getElementById('mstat').textContent='🎉 Молодец! Ходов: '+moves},300)}}
   else{lock=true;setTimeout(()=>{a.classList.remove('up');b.classList.remove('up');open=[];lock=false},800)}}}}

/* ---------- 3. Пузыри ---------- */
let bubT=null,bubR=null;
function kBubbles(){kOpen('🫧 Лопни пузыри',`<div class="bstat">Лопнуто: <b id="bcount">0</b></div><div class="bfield" id="bfield"></div>`,'linear-gradient(#bfe9ff,#7cc7ea)');
 const f=document.getElementById('bfield');let cnt=0;const BC=['#ff9fcf','#9fd8ff','#b9f3a8','#ffe08a','#d2b8ff'];
 const add=()=>{if(f.children.length>14)return;const b=document.createElement('button');b.className='gbub';const s=50+Math.random()*60;b.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*(f.clientWidth-s)}px;top:${f.clientHeight}px;--bc:${BC[Math.floor(Math.random()*BC.length)]}`;b.dataset.v=.6+Math.random()*1.2;b.innerHTML=Math.random()<.25?['🐠','🐢','⭐','🐘'][Math.floor(Math.random()*4)]:'';f.appendChild(b)};
 bubT=setInterval(add,700);
 const loop=()=>{[...f.children].forEach(b=>{const y=parseFloat(b.style.top)-b.dataset.v;b.style.top=y+'px';if(y<-120)b.remove()});bubR=requestAnimationFrame(loop)};loop();
 f.onpointerdown=e=>{const b=e.target.closest('.gbub');if(!b||b.classList.contains('pop'))return;b.classList.add('pop');beep(300+Math.random()*700,.1,'sine',.2);cnt++;document.getElementById('bcount').textContent=cnt;if(cnt%20===0){yay();sayKid('Ура! '+cnt+' пузырей!')}setTimeout(()=>b.remove(),250)}}

/* ---------- 50 мини‑игр без интернета ---------- */
let GT=[],GR=0;function gClear(){GT.forEach(t=>{clearInterval(t);clearTimeout(t)});GT=[];cancelAnimationFrame(GR);GR=0;onkeydown=null}
const win=t=>{beep(880,.12);setTimeout(()=>beep(1175,.18),130);sayKid(t||'Молодец!')};
const oops=()=>beep(220,.18,'square',.08);
const sh=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const rnd=n=>Math.floor(Math.random()*n);
function gStage(title,html,bg){gClear();kOpen(title,html,bg);return KST.querySelector('.kst-b')}

/* 1. Крестики‑нолики (вдвоём или с телефоном) */
function gTTT(){let b=Array(9).fill(''),p='❌',vsBot=true,over=false;
 const st=gStage('❌⭕ Крестики‑нолики',`<div class="gbar"><button class="gbtn on" data-m="bot">🤖 С телефоном</button><button class="gbtn" data-m="two">👫 Вдвоём</button></div><div class="gmsg" id="tm">Ходит ❌</div><div class="ttt">${b.map((_,i)=>`<button data-c="${i}"></button>`).join('')}</div><button class="gbig" id="tr">🔄 Ещё раз</button>`,'#fff3e0');
 const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],W=x=>L.find(l=>x[l[0]]&&x[l[0]]===x[l[1]]&&x[l[1]]===x[l[2]]);
 const draw=()=>st.querySelectorAll('[data-c]').forEach((c,i)=>c.textContent=b[i]);
 const end=()=>{const w=W(b);if(w){over=true;st.querySelector('#tm').textContent=`Победил ${b[w[0]]}! 🎉`;win('Победа!');return true}if(b.every(x=>x)){over=true;st.querySelector('#tm').textContent='Ничья 🤝';return true}return false};
 const bot=()=>{const free=b.map((x,i)=>x?null:i).filter(x=>x!=null);const tryW=s=>free.find(i=>{const c=[...b];c[i]=s;return W(c)});let m=tryW('⭕');if(m==null)m=tryW('❌');if(m==null&&!b[4])m=4;if(m==null)m=free[rnd(free.length)];b[m]='⭕';draw();if(!end()){p='❌';st.querySelector('#tm').textContent='Ходит ❌'}};
 st.querySelector('.ttt').onclick=e=>{const c=e.target.closest('[data-c]');if(!c||over||b[c.dataset.c])return;b[c.dataset.c]=p;beep(600,.06);draw();if(end())return;p=p==='❌'?'⭕':'❌';st.querySelector('#tm').textContent='Ходит '+p;if(vsBot&&p==='⭕')setTimeout(bot,400)};
 st.querySelector('.gbar').onclick=e=>{const m=e.target.closest('[data-m]');if(!m)return;vsBot=m.dataset.m==='bot';st.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===m));reset()};
 const reset=()=>{b=Array(9).fill('');p='❌';over=false;draw();st.querySelector('#tm').textContent='Ходит ❌'};st.querySelector('#tr').onclick=reset}

/* 2. Змейка */
function gSnake(){const st=gStage('🐍 Змейка',`<div class="gmsg">Счёт: <b id="ss">0</b></div><canvas id="sc" width="300" height="300" class="gcv"></canvas><div class="pad4"><span></span><button data-d="0,-1">⬆️</button><span></span><button data-d="-1,0">⬅️</button><button data-d="0,1">⬇️</button><button data-d="1,0">➡️</button></div>`,'#e8f8e8');
 const cv=st.querySelector('#sc'),x=cv.getContext('2d'),N=15,S=20;let sn=[[7,7]],d=[1,0],nd=[1,0],food=[3,3],sc=0;
 const place=()=>{do{food=[rnd(N),rnd(N)]}while(sn.some(s=>s[0]===food[0]&&s[1]===food[1]))};
 const setD=v=>{if(v[0]!==-d[0]||v[1]!==-d[1])nd=v};
 st.querySelector('.pad4').onclick=e=>{const b=e.target.closest('[data-d]');if(b)setD(b.dataset.d.split(',').map(Number))};
 let tx;cv.ontouchstart=e=>{tx=[e.touches[0].clientX,e.touches[0].clientY]};cv.ontouchend=e=>{if(!tx)return;const dx=e.changedTouches[0].clientX-tx[0],dy=e.changedTouches[0].clientY-tx[1];if(Math.abs(dx)>Math.abs(dy))setD([Math.sign(dx),0]);else setD([0,Math.sign(dy)])};
 onkeydown=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m)setD(m)};
 GT.push(setInterval(()=>{d=nd;const h=[(sn[0][0]+d[0]+N)%N,(sn[0][1]+d[1]+N)%N];if(sn.some(s=>s[0]===h[0]&&s[1]===h[1])){oops();sayKid('Ой! Ещё раз');sn=[[7,7]];d=nd=[1,0];sc=0}else{sn.unshift(h);if(h[0]===food[0]&&h[1]===food[1]){sc++;beep(800,.06);place()}else sn.pop()}
  st.querySelector('#ss').textContent=sc;x.fillStyle='#bfe8b0';x.fillRect(0,0,300,300);x.font='18px serif';x.fillText('🥥',food[0]*S+1,food[1]*S+17);sn.forEach((s,i)=>{x.fillStyle=i?'#2f9e44':'#1b6e2e';x.beginPath();x.roundRect(s[0]*S+1,s[1]*S+1,S-2,S-2,6);x.fill()})},170))}

/* 3. Пятнашки 3×3 */
function gPuzzle(){let t;const st=gStage('🧩 Пятнашки',`<div class="gmsg">Собери числа по порядку · ходов: <b id="pm">0</b></div><div class="p15" id="pz"></div><button class="gbig" id="pr">🔀 Перемешать</button>`,'#eef3ff');
 const solved=[1,2,3,4,5,6,7,8,0];let mv=0;
 const mix=()=>{t=[...solved];let e=8;for(let i=0;i<150;i++){const n=[e-3,e+3,e%3?e-1:-1,e%3<2?e+1:-1].filter(x=>x>=0&&x<9);const j=n[rnd(n.length)];[t[e],t[j]]=[t[j],t[e]];e=j}mv=0;draw()};
 const draw=()=>{st.querySelector('#pz').innerHTML=t.map((v,i)=>`<button data-i="${i}" class="${v?'':'e'}">${v||''}</button>`).join('');st.querySelector('#pm').textContent=mv};
 st.querySelector('#pz').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i,z=t.indexOf(0);if([i-3,i+3].includes(z)||(Math.floor(i/3)===Math.floor(z/3)&&Math.abs(i-z)===1)){[t[i],t[z]]=[t[z],t[i]];mv++;beep(500,.04);draw();if(t.join()===solved.join())win('Собрал! Ура!')}};
 st.querySelector('#pr').onclick=mix;mix()}

/* 4. Поймай кокос */
function gCatch(){const st=gStage('🥥 Поймай кокос',`<div class="gmsg">Поймано: <b id="cs">0</b> · ❤️ <b id="cl">3</b></div><div class="field" id="cf"><div class="basket" id="bk">🧺</div></div><p class="kp">Двигай корзинку пальцем</p>`,'#fff8e1');
 const f=st.querySelector('#cf'),bk=st.querySelector('#bk');let bx=150,sc=0,lives=3,items=[];
 const W=()=>f.clientWidth;const mvb=x=>{const r=f.getBoundingClientRect();bx=Math.max(20,Math.min(W()-20,x-r.left));bk.style.left=bx+'px'};
 f.ontouchmove=e=>{e.preventDefault();mvb(e.touches[0].clientX)};f.onmousemove=e=>mvb(e.clientX);f.onpointerdown=e=>mvb(e.clientX);
 GT.push(setInterval(()=>{const bad=Math.random()<.25;const el=document.createElement('div');el.className='fall';el.textContent=bad?'🦀':['🥥','🍌','🥭','🍍'][rnd(4)];el.style.left=(20+rnd(W()-40))+'px';f.appendChild(el);items.push({el,y:-30,bad,v:2+Math.random()*2+sc/15})},900));
 const loop=()=>{items=items.filter(it=>{it.y+=it.v;it.el.style.top=it.y+'px';const H=f.clientHeight;if(it.y>H-60&&it.y<H-20&&Math.abs(parseFloat(it.el.style.left)-bx)<40){it.el.remove();if(it.bad){lives--;oops()}else{sc++;beep(760,.05)}st.querySelector('#cs').textContent=sc;st.querySelector('#cl').textContent=lives;if(lives<=0){sayKid('Игра окончена. Поймано '+sc);lives=3;sc=0}return false}if(it.y>H){it.el.remove();return false}return true});GR=requestAnimationFrame(loop)};loop();mvb(f.getBoundingClientRect().left+150)}

/* 5. Тапни краба */
function gMole(){const st=gStage('🦀 Поймай краба',`<div class="gmsg">Очки: <b id="ms">0</b> · ⏱ <b id="mt">30</b></div><div class="holes">${Array(9).fill(0).map((_,i)=>`<button data-h="${i}"><span></span></button>`).join('')}</div><button class="gbig" id="mg">▶️ Играть</button>`,'#e0f7fa');
 let sc=0,t=30,cur=-1,on=false;const H=[...st.querySelectorAll('[data-h]')];
 const pop=()=>{H.forEach(h=>h.firstChild.textContent='');cur=rnd(9);H[cur].firstChild.textContent=Math.random()<.15?'🐙':'🦀'};
 st.querySelector('.holes').onclick=e=>{const h=e.target.closest('[data-h]');if(!h||!on)return;if(+h.dataset.h===cur){sc+=H[cur].firstChild.textContent==='🐙'?3:1;beep(900,.05);st.querySelector('#ms').textContent=sc;pop()}else oops()};
 st.querySelector('#mg').onclick=()=>{gClear();sc=0;t=30;on=true;st.querySelector('#ms').textContent=0;pop();GT.push(setInterval(pop,850));GT.push(setInterval(()=>{t--;st.querySelector('#mt').textContent=t;if(t<=0){on=false;gClear();H.forEach(h=>h.firstChild.textContent='');win('Время! Очков: '+sc)}},1000))}}

/* 6. Повтори цвета (Саймон) */
function gSimon(){const C=[['#ff6b6b',330],['#4dabf7',440],['#51cf66',550],['#ffd43b',660]];let seq=[],inp=[],busy=false;
 const st=gStage('🎵 Повтори за мной',`<div class="gmsg" id="sm">Нажми «Начать»</div><div class="simon">${C.map((c,i)=>`<button data-s="${i}" style="background:${c[0]}"></button>`).join('')}</div><button class="gbig" id="sg">▶️ Начать</button>`,'#2b2140');
 const B=[...st.querySelectorAll('[data-s]')];const flash=i=>{B[i].classList.add('lit');beep(C[i][1],.3);setTimeout(()=>B[i].classList.remove('lit'),300)};
 const play=()=>{busy=true;inp=[];seq.forEach((s,k)=>GT.push(setTimeout(()=>flash(s),600*k+400)));GT.push(setTimeout(()=>{busy=false;st.querySelector('#sm').textContent='Твоя очередь! Уровень '+seq.length},600*seq.length+400))};
 st.querySelector('.simon').onclick=e=>{const b=e.target.closest('[data-s]');if(!b||busy||!seq.length)return;const i=+b.dataset.s;flash(i);inp.push(i);if(inp[inp.length-1]!==seq[inp.length-1]){oops();st.querySelector('#sm').textContent='Ошибка! Было уровней: '+(seq.length-1);seq=[];return}if(inp.length===seq.length){seq.push(rnd(4));st.querySelector('#sm').textContent='Здорово! Смотри…';setTimeout(play,700)}};
 st.querySelector('#sg').onclick=()=>{seq=[rnd(4)];st.querySelector('#sm').textContent='Смотри…';play()}}

/* 7. Пианино */
function gPiano(){const N=[['До',262],['Ре',294],['Ми',330],['Фа',349],['Соль',392],['Ля',440],['Си',494],['До',523]],CL=['#ff6b6b','#ff922b','#ffd43b','#51cf66','#22b8cf','#4dabf7','#9775fa','#f783ac'];
 const st=gStage('🎹 Пианино',`<div class="gbar"><button class="gbtn on" data-ins="triangle">🎹</button><button class="gbtn" data-ins="square">🎮</button><button class="gbtn" data-ins="sine">🔔</button></div><div class="piano">${N.map((n,i)=>`<button data-n="${i}" style="background:${CL[i]}">${n[0]}</button>`).join('')}</div><button class="gbig" id="pmel">🎶 Сыграть «В лесу родилась ёлочка»</button>`,'#fff');
 let ins='triangle';st.querySelector('.gbar').onclick=e=>{const b=e.target.closest('[data-ins]');if(!b)return;ins=b.dataset.ins;st.querySelectorAll('[data-ins]').forEach(x=>x.classList.toggle('on',x===b))};
 const K=[...st.querySelectorAll('[data-n]')];const hit=i=>{beep(N[i][1],.4,ins,.2);K[i].classList.add('lit');setTimeout(()=>K[i].classList.remove('lit'),200)};
 st.querySelector('.piano').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-n]');if(b)hit(+b.dataset.n)});
 st.querySelector('#pmel').onclick=()=>{[4,2,2,4,2,2,4,3,2,1,0].forEach((n,k)=>GT.push(setTimeout(()=>hit(n),k*380)))}}

/* 8. Лабиринт */
function gMaze(){const st=gStage('🌀 Лабиринт',`<div class="gmsg">Доведи 🐢 до 🏝️ · уровень <b id="ml">1</b></div><canvas id="mz" width="300" height="300" class="gcv"></canvas><div class="pad4"><span></span><button data-d="0,-1">⬆️</button><span></span><button data-d="-1,0">⬅️</button><button data-d="0,1">⬇️</button><button data-d="1,0">➡️</button></div>`,'#eef7ff');
 const cv=st.querySelector('#mz'),x=cv.getContext('2d');let n=6,lv=1,W,pos;
 const gen=()=>{W=Array(n*n).fill(0).map(()=>[1,1,1,1]);const vis=Array(n*n).fill(0),stk=[0];vis[0]=1;while(stk.length){const c=stk[stk.length-1],cx=c%n,cy=Math.floor(c/n);const nb=[[0,-1,0,2],[1,0,1,3],[0,1,2,0],[-1,0,3,1]].filter(([dx,dy])=>cx+dx>=0&&cx+dx<n&&cy+dy>=0&&cy+dy<n&&!vis[(cy+dy)*n+cx+dx]);if(!nb.length){stk.pop();continue}const[dx,dy,a,bb]=nb[rnd(nb.length)],m=(cy+dy)*n+cx+dx;W[c][a]=0;W[m][bb]=0;vis[m]=1;stk.push(m)}pos=0;draw()};
 const draw=()=>{const S=300/n;x.fillStyle='#fffbe6';x.fillRect(0,0,300,300);x.strokeStyle='#6b4a2a';x.lineWidth=3;W.forEach((w,i)=>{const X=(i%n)*S,Y=Math.floor(i/n)*S;x.beginPath();if(w[0]){x.moveTo(X,Y);x.lineTo(X+S,Y)}if(w[1]){x.moveTo(X+S,Y);x.lineTo(X+S,Y+S)}if(w[2]){x.moveTo(X,Y+S);x.lineTo(X+S,Y+S)}if(w[3]){x.moveTo(X,Y);x.lineTo(X,Y+S)}x.stroke()});x.font=`${S*.7}px serif`;x.fillText('🏝️',(n-1)*S+S*.12,(n-1)*S+S*.75);x.fillText('🐢',(pos%n)*S+S*.12,Math.floor(pos/n)*S+S*.75)};
 const mv=([dx,dy])=>{const side=dy<0?0:dx>0?1:dy>0?2:3;if(W[pos][side]){oops();return}pos+=dy*n+dx;beep(520,.03);draw();if(pos===n*n-1){win('Приплыл!');lv++;n=Math.min(12,n+1);st.querySelector('#ml').textContent=lv;setTimeout(gen,700)}};
 st.querySelector('.pad4').onclick=e=>{const b=e.target.closest('[data-d]');if(b)mv(b.dataset.d.split(',').map(Number))};
 let tx;cv.ontouchstart=e=>{tx=[e.touches[0].clientX,e.touches[0].clientY]};cv.ontouchend=e=>{if(!tx)return;const dx=e.changedTouches[0].clientX-tx[0],dy=e.changedTouches[0].clientY-tx[1];if(Math.max(Math.abs(dx),Math.abs(dy))<15)return;mv(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)])};
 onkeydown=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m)mv(m)};gen()}

/* 9. Сосчитай */
function gCount(){const E=['🐠','🐢','🦀','🥥','⭐','🐚','🦜','🐬'];let ok=0;
 const st=gStage('🔢 Сосчитай',`<div class="gmsg">Правильно: <b id="co">0</b></div><div class="cnt" id="cq"></div><div class="opts" id="ca"></div>`,'#e6fcf5');
 const q=()=>{const e=E[rnd(E.length)],n=1+rnd(ok>5?15:9);st.querySelector('#cq').innerHTML=Array(n).fill(e).map(x=>`<span>${x}</span>`).join('');const o=sh([n,...sh([...Array(16).keys()].slice(1).filter(v=>v!==n)).slice(0,3)]);st.querySelector('#ca').innerHTML=o.map(v=>`<button data-v="${v}">${v}</button>`).join('');st.querySelector('#ca').dataset.n=n;sayKid('Сколько здесь?')};
 st.querySelector('#ca').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;if(b.dataset.v===st.querySelector('#ca').dataset.n){ok++;st.querySelector('#co').textContent=ok;win(b.dataset.v+'! Правильно!');setTimeout(q,1100)}else{oops();b.disabled=true}};q()}

/* 10. Математика с кокосами */
function gMath(){let ok=0;const st=gStage('➕ Сложи кокосы',`<div class="gmsg">Правильно: <b id="mo">0</b></div><div class="mq" id="mq"></div><div class="opts" id="ma"></div>`,'#fff9db');
 const q=()=>{const big=ok>6,a=1+rnd(big?9:5),b=1+rnd(big?9:4),minus=big&&Math.random()<.4&&a>b,r=minus?a-b:a+b;st.querySelector('#mq').innerHTML=`<div>${'🥥'.repeat(a)}</div><b>${minus?'−':'+'}</b><div>${'🥥'.repeat(b)}</div><b>= ?</b>`;const o=sh([r,...sh([...Array(19).keys()].filter(v=>v!==r)).slice(0,3)]);st.querySelector('#ma').innerHTML=o.map(v=>`<button data-v="${v}">${v}</button>`).join('');st.querySelector('#ma').dataset.r=r};
 st.querySelector('#ma').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;if(b.dataset.v===st.querySelector('#ma').dataset.r){ok++;st.querySelector('#mo').textContent=ok;win('Правильно, '+b.dataset.v);setTimeout(q,1000)}else{oops();b.disabled=true}};q()}

/* 11. Найди лишнее */
function gOdd(){const G=[['🐠','🐟','🐡','🐬','🐶'],['🍌','🍍','🥭','🍉','🚗'],['🚗','🚕','🚌','🛵','🐘'],['🐒','🐘','🐅','🦜','🐟'],['☀️','🌙','⭐','☁️','🍦'],['🏖️','🌊','🐚','🏝️','⛄'],['🍦','🍰','🍩','🍪','🧦'],['👕','👗','🩳','👒','🍕']];let ok=0;
 const st=gStage('🧐 Найди лишнее',`<div class="gmsg">Что здесь лишнее? · <b id="oo">0</b></div><div class="odd" id="od"></div>`,'#f3f0ff');
 const q=()=>{const g=G[rnd(G.length)],items=sh([...sh(g.slice(0,4)).slice(0,3),g[4]]);st.querySelector('#od').innerHTML=items.map(v=>`<button data-v="${v}">${v}</button>`).join('');st.querySelector('#od').dataset.a=g[4];sayKid('Что здесь лишнее?')};
 st.querySelector('#od').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;if(b.dataset.v===st.querySelector('#od').dataset.a){ok++;st.querySelector('#oo').textContent=ok;win();setTimeout(q,900)}else oops()};q()}

/* 12. Кто как говорит */
function gAnimals(){const A=[['🐶','Собака','гав‑гав'],['🐱','Кошка','мяу'],['🐮','Корова','му‑у'],['🐔','Курица','ко‑ко‑ко'],['🐸','Лягушка','ква‑ква'],['🐘','Слон','ту‑ту‑у'],['🐑','Овечка','бе‑е'],['🦆','Утка','кря‑кря'],['🐷','Свинка','хрю‑хрю'],['🐴','Лошадка','и‑го‑го'],['🐒','Обезьянка','у‑у‑а‑а'],['🦁','Лев','р‑р‑р']];let ok=0;
 const st=gStage('🐮 Кто так говорит?',`<div class="gmsg">Послушай и найди · <b id="ao">0</b></div><button class="gbig" id="ap">🔊 Послушать ещё раз</button><div class="odd" id="ad"></div>`,'#fff4e6');
 let cur;const q=()=>{const o=sh(A).slice(0,4);cur=o[rnd(4)];st.querySelector('#ad').innerHTML=o.map((a,i)=>`<button data-i="${A.indexOf(a)}">${a[0]}</button>`).join('');sayKid('Кто говорит: '+cur[2]+'?')};
 st.querySelector('#ap').onclick=()=>sayKid('Кто говорит: '+cur[2]+'?');
 st.querySelector('#ad').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;if(A[+b.dataset.i]===cur){ok++;st.querySelector('#ao').textContent=ok;win('Да! Это '+cur[1]);setTimeout(q,1500)}else{oops();sayKid('Это '+A[+b.dataset.i][1])}};q()}

/* 13. Разложи по цветам */
function gSort(){const C=[['🔴','#ff6b6b'],['🔵','#4dabf7'],['🟢','#51cf66'],['🟡','#ffd43b']];let ok=0;
 const st=gStage('🎨 Разложи по цветам',`<div class="gmsg">Нажми на шарик, потом на корзинку · <b id="so">0</b></div><div class="balls" id="sb"></div><div class="bins">${C.map((c,i)=>`<button data-b="${i}" style="background:${c[1]}">🧺</button>`).join('')}</div>`,'#f8f9fa');
 let sel=null;const fill=()=>{st.querySelector('#sb').innerHTML=sh([...Array(8)].map(()=>rnd(4))).map((c,i)=>`<button data-c="${c}">${C[c][0]}</button>`).join('')};
 st.querySelector('#sb').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;st.querySelectorAll('#sb button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=b;beep(600,.03)};
 st.querySelector('.bins').onclick=e=>{const b=e.target.closest('[data-b]');if(!b||!sel)return;if(sel.dataset.c===b.dataset.b){sel.remove();sel=null;ok++;st.querySelector('#so').textContent=ok;beep(800,.06);if(!st.querySelector('#sb button')){win('Всё разложил!');setTimeout(fill,800)}}else oops()};fill()}

/* 14. Рыбалка */
function gFish(){let sc=0;const st=gStage('🎣 Рыбалка',`<div class="gmsg">Поймано: <b id="fs">0</b> · нажимай на рыбку!</div><div class="sea" id="fsea"></div>`,'#d0ebff');
 const sea=st.querySelector('#fsea');const spawn=()=>{const el=document.createElement('button');const f=['🐠','🐟','🐡','🦑','🐙','🦈'][rnd(6)];el.className='fish';el.textContent=f;const ltr=Math.random()<.5;el.style.top=(10+rnd(80))+'%';el.style.animationDuration=(3+Math.random()*3)+'s';if(!ltr)el.classList.add('rtl');el.onclick=()=>{if(f==='🦈'){oops();sayKid('Осторожно, акула!');return}sc++;st.querySelector('#fs').textContent=sc;beep(900,.06);el.textContent='✨';setTimeout(()=>el.remove(),200)};el.onanimationend=()=>el.remove();sea.appendChild(el)};
 GT.push(setInterval(spawn,700));spawn()}

/* 15. Морской аэрохоккей — вдвоём */
function gHockey(){const st=gStage('🏒 Аэрохоккей вдвоём',`<div class="gmsg"><b id="h1">0</b> : <b id="h2">0</b></div><canvas id="hc" width="300" height="440" class="gcv tall"></canvas><p class="kp">Каждый водит пальцем свою шайбу снизу и сверху</p>`,'#e7f5ff');
 const cv=st.querySelector('#hc'),x=cv.getContext('2d');let p=[{x:150,y:400},{x:150,y:40}],b={x:150,y:220,vx:2,vy:3},s=[0,0];
 const pt=(t)=>{const r=cv.getBoundingClientRect();return{x:(t.clientX-r.left)*300/r.width,y:(t.clientY-r.top)*440/r.height}};
 const mv=e=>{e.preventDefault();for(const t of e.touches||[e]){const q=pt(t);const i=q.y>220?0:1;p[i].x=Math.max(20,Math.min(280,q.x));p[i].y=i?Math.max(20,Math.min(200,q.y)):Math.max(240,Math.min(420,q.y))}};
 cv.addEventListener('touchmove',mv,{passive:false});cv.addEventListener('touchstart',mv,{passive:false});cv.onmousemove=e=>{if(e.buttons)mv(e)};
 const loop=()=>{b.x+=b.vx;b.y+=b.vy;b.vx*=.995;b.vy*=.995;if(b.x<12||b.x>288){b.vx*=-1;b.x=Math.max(12,Math.min(288,b.x))}
  if(b.y<12||b.y>428){if(b.x>100&&b.x<200){const who=b.y<12?0:1;s[who]++;st.querySelector('#h1').textContent=s[0];st.querySelector('#h2').textContent=s[1];beep(880,.2);Object.assign(b,{x:150,y:220,vx:(Math.random()-.5)*4,vy:who?3:-3})}else{b.vy*=-1;b.y=Math.max(12,Math.min(428,b.y))}}
  p.forEach(q=>{const dx=b.x-q.x,dy=b.y-q.y,d=Math.hypot(dx,dy);if(d<34){const sp=Math.max(5,Math.hypot(b.vx,b.vy));b.vx=dx/d*sp;b.vy=dy/d*sp;b.x=q.x+dx/d*34;b.y=q.y+dy/d*34;beep(400,.03)}});
  x.fillStyle='#e7f8ff';x.fillRect(0,0,300,440);x.fillStyle='#ff8787';x.fillRect(100,0,100,6);x.fillRect(100,434,100,6);x.strokeStyle='#a5d8ff';x.beginPath();x.moveTo(0,220);x.lineTo(300,220);x.stroke();
  x.font='30px serif';x.textAlign='center';x.fillText('🔵',p[0].x,p[0].y+10);x.fillText('🔴',p[1].x,p[1].y+10);x.font='22px serif';x.fillText('🥥',b.x,b.y+8);GR=requestAnimationFrame(loop)};loop()}

/* 16. Кто быстрее — вдвоём */
function gReact(){const st=gStage('⚡ Кто быстрее? (вдвоём)',`<div class="duel"><button id="r2" class="dz top">Жди зелёный…</button><div class="gmsg" id="rs">🔴 0 : 0 🔵</div><button id="r1" class="dz">Жди зелёный…</button></div>`,'#212529');
 let go_=false,s=[0,0],t;const A=st.querySelector('#r1'),B=st.querySelector('#r2');
 const round=()=>{go_=false;[A,B].forEach(z=>{z.style.background='#c92a2a';z.textContent='Жди зелёный…'});t=setTimeout(()=>{go_=true;[A,B].forEach(z=>{z.style.background='#2f9e44';z.textContent='ЖМИ!'});beep(1000,.1)},1500+rnd(3000));GT.push(t)};
 const hit=i=>{if(!go_){clearTimeout(t);oops();s[1-i]++;}else{s[i]++;win(i?'Красный быстрее!':'Синий быстрее!')}st.querySelector('#rs').textContent=`🔴 ${s[1]} : ${s[0]} 🔵`;go_=false;setTimeout(round,1200)};
 A.onpointerdown=()=>hit(0);B.onpointerdown=()=>hit(1);round()}

/* 17. Камень, ножницы, бумага */
function gRPS(){const M=['✊','✌️','✋'],N=['Камень','Ножницы','Бумага'];let s=[0,0];
 const st=gStage('✊✌️✋ Камень, ножницы, бумага',`<div class="gmsg">Ты <b id="ry">0</b> : <b id="rt">0</b> 🤖</div><div class="rpsv" id="rv">❔ vs ❔</div><div class="opts">${M.map((m,i)=>`<button data-m="${i}" style="font-size:40px">${m}</button>`).join('')}</div>`,'#fff0f6');
 st.querySelector('.opts').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const a=+b.dataset.m,c=rnd(3);st.querySelector('#rv').textContent=`${M[a]} vs ${M[c]}`;if(a===c){sayKid('Ничья')}else if((a+1)%3===c){s[0]++;win('Ты победил!')}else{s[1]++;oops();sayKid('Телефон победил')}st.querySelector('#ry').textContent=s[0];st.querySelector('#rt').textContent=s[1]}}

/* 18. Прыгающая черепашка */
function gFlap(){const st=gStage('🐢 Прыгай, черепашка!',`<div class="gmsg">Очки: <b id="fp">0</b> · рекорд <b id="fb">${LS.get('flapbest',0)}</b></div><canvas id="fc" width="300" height="400" class="gcv tall"></canvas><p class="kp">Нажимай на экран, чтобы прыгать</p>`,'#d0f4ff');
 const cv=st.querySelector('#fc'),x=cv.getContext('2d');let y,v,pipes,sc,alive,fr;
 const reset=()=>{y=200;v=0;pipes=[];sc=0;alive=true;fr=0;st.querySelector('#fp').textContent=0};
 const jump=e=>{e&&e.preventDefault();if(!alive){reset();return}v=-6;beep(700,.04)};cv.addEventListener('pointerdown',jump);
 const loop=()=>{fr++;if(alive){v+=.35;y+=v;if(fr%95===0)pipes.push({x:300,g:80+rnd(200)});pipes.forEach(p=>p.x-=2.2);pipes=pipes.filter(p=>p.x>-50);
   for(const p of pipes){if(p.x<70&&p.x>30-40&&(y<p.g-60||y>p.g+60))alive=false;if(!p.s&&p.x<30){p.s=1;sc++;st.querySelector('#fp').textContent=sc;beep(900,.05)}}if(y>390||y<0)alive=false;
   if(!alive){oops();if(sc>LS.get('flapbest',0)){LS.set('flapbest',sc);st.querySelector('#fb').textContent=sc;sayKid('Новый рекорд!')}}}
  x.fillStyle='#bdeefe';x.fillRect(0,0,300,400);x.fillStyle='#4ecb71';pipes.forEach(p=>{x.fillRect(p.x,0,40,p.g-60);x.fillRect(p.x,p.g+60,40,400)});x.font='30px serif';x.fillText('🐢',30,y+10);
  if(!alive){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,160,300,70);x.fillStyle='#fff';x.font='bold 20px Manrope,Arial';x.textAlign='center';x.fillText('Нажми — ещё раз',150,202);x.textAlign='left'}GR=requestAnimationFrame(loop)};reset();loop()}

/* 19. Нарисуй и угадай — вдвоём */
function gDraw(){const W=['кот','солнце','рыба','дом','пальма','машина','слон','мороженое','краб','лодка','цветок','звезда','самолёт','мяч','банан'];
 const st=gStage('✏️ Нарисуй — угадай (вдвоём)',`<div class="gmsg" id="dw">Нажми «Слово» — увидит только рисующий</div><canvas id="dc" width="320" height="320" class="gcv"></canvas><div class="gbar"><button class="gbtn" id="dwd">🙈 Слово</button><button class="gbtn" id="dcl">🧽 Стереть</button><button class="gbtn" id="dsh">👀 Ответ</button></div>`,'#fff');
 const cv=st.querySelector('#dc'),x=cv.getContext('2d');let w='',dr=false;x.lineWidth=5;x.lineCap='round';x.strokeStyle='#212529';x.fillStyle='#fff';x.fillRect(0,0,320,320);
 const P=e=>{const r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return[(t.clientX-r.left)*320/r.width,(t.clientY-r.top)*320/r.height]};
 cv.addEventListener('pointerdown',e=>{dr=true;x.beginPath();x.moveTo(...P(e))});cv.addEventListener('pointermove',e=>{if(!dr)return;x.lineTo(...P(e));x.stroke()});addEventListener('pointerup',()=>dr=false);cv.style.touchAction='none';
 st.querySelector('#dwd').onclick=()=>{w=W[rnd(W.length)];st.querySelector('#dw').textContent='Рисуй: '+w.toUpperCase()+' (не показывай!)';setTimeout(()=>st.querySelector('#dw').textContent='Рисуй! Остальные угадывают…',2500)};
 st.querySelector('#dcl').onclick=()=>{x.fillRect(0,0,320,320)};st.querySelector('#dsh').onclick=()=>{if(w){st.querySelector('#dw').textContent='Это было: '+w;win('Это было '+w)}}}

/* 20. Морской бой мини — вдвоём на одном телефоне? → Поиск клада на острове */
function gTreasure(){let tries=12,tx=rnd(6),ty=rnd(6);const st=gStage('🏴‍☠️ Найди клад',`<div class="gmsg" id="tm2">Клад спрятан на острове! Попыток: <b id="tt">12</b></div><div class="grid6" id="tg">${Array(36).fill(0).map((_,i)=>`<button data-i="${i}">🌴</button>`).join('')}</div><button class="gbig" id="tn">🔄 Новый остров</button>`,'#fff3bf');
 st.querySelector('#tg').onclick=e=>{const b=e.target.closest('[data-i]');if(!b||tries<=0||b.dataset.done)return;const i=+b.dataset.i,cx=i%6,cy=Math.floor(i/6),d=Math.abs(cx-tx)+Math.abs(cy-ty);b.dataset.done=1;tries--;st.querySelector('#tt').textContent=tries;
  if(!d){b.textContent='💰';win('Клад найден!');tries=0;return}b.textContent=d<=1?'🔥':d<=3?'🙂':'🧊';beep(d<=1?800:d<=3?600:300,.06);if(tries===0){st.querySelectorAll('#tg button')[ty*6+tx].textContent='💰';sayKid('Клад был здесь!')}};
 st.querySelector('#tn').onclick=gTreasure;sayKid('Ищи клад! Огонёк — горячо, лёд — холодно')}

/* 21. Пары букв */
function gLetters(){const L='АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ';const P={А:'🍉 Арбуз',Б:'🍌 Банан',В:'🚲 Велосипед',Г:'🍄 Гриб',Д:'🏠 Дом',Е:'🦔 Ёжик',Ж:'🐞 Жук',З:'🐰 Заяц',И:'🦃 Индюк',К:'🐱 Кот',Л:'🦁 Лев',М:'🐻 Медведь',Н:'🦏 Носорог',О:'🥒 Огурец',П:'🐧 Пингвин',Р:'🐟 Рыба',С:'🐘 Слон',Т:'🐯 Тигр',У:'🦆 Утка',Ф:'🦩 Фламинго',Х:'🐹 Хомяк',Ц:'🐥 Цыплёнок',Ч:'🐢 Черепаха',Ш:'🎈 Шарик',Э:'🧝 Эльф',Ю:'🪀 Юла',Я:'🍎 Яблоко'};let ok=0;
 const st=gStage('🔤 Азбука',`<div class="gmsg">На какую букву? · <b id="lo">0</b></div><div class="mq" id="lq" style="font-size:80px"></div><div class="opts" id="la"></div>`,'#e3fafc');
 const q=()=>{const k=Object.keys(P),c=k[rnd(k.length)];st.querySelector('#lq').innerHTML=P[c].split(' ')[0];const o=sh([c,...sh([...L].filter(x=>x!==c&&P[x])).slice(0,3)]);st.querySelector('#la').innerHTML=o.map(v=>`<button data-v="${v}">${v}</button>`).join('');st.querySelector('#la').dataset.c=c;sayKid(P[c].split(' ')[1]+'. На какую букву?')};
 st.querySelector('#la').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const c=st.querySelector('#la').dataset.c;if(b.dataset.v===c){ok++;st.querySelector('#lo').textContent=ok;win(P[c].split(' ')[1]+' на букву '+c);setTimeout(q,1500)}else oops()};q()}

const GAMES=[['❌','Крестики‑нолики','#ffa94d',gTTT],['🐍','Змейка','#69db7c',gSnake],['🧩','Пятнашки','#748ffc',gPuzzle],['🥥','Поймай кокос','#ffd43b',gCatch],['🦀','Поймай краба','#66d9e8',gMole],['🎵','Повтори за мной','#da77f2',gSimon],['🎹','Пианино','#f783ac',gPiano],['🌀','Лабиринт','#4dabf7',gMaze],['🔢','Сосчитай','#38d9a9',gCount],['➕','Сложи кокосы','#fcc419',gMath],['🧐','Найди лишнее','#9775fa',gOdd],['🐮','Кто так говорит?','#ff922b',gAnimals],['🎨','Разложи по цветам','#ff6b6b',gSort],['🎣','Рыбалка','#339af0',gFish],['🏒','Аэрохоккей вдвоём','#22b8cf',gHockey],['⚡','Кто быстрее (вдвоём)','#fa5252',gReact],['✊','Камень‑ножницы','#f06595',gRPS],['🐢','Прыгай, черепашка','#20c997',gFlap],['✏️','Нарисуй‑угадай','#868e96',gDraw],['🏴‍☠️','Найди клад','#e8590c',gTreasure],['🔤','Азбука','#15aabf',gLetters]];
/* ---------- ещё 30 игр (без интернета) ---------- */
function sayEn(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const pick=a=>a[rnd(a.length)];
const opt=(a,pool,n=4)=>sh([a,...sh([...new Set(pool)].filter(x=>String(x)!==String(a))).slice(0,n-1)]);
/* общий движок «вопрос — 4 ответа» */
function gQ(title,bg,gen){let ok=0,cur;const st=gStage(title,`<div class="gmsg">Правильно: <b class="qo">0</b></div><div class="qq"></div><div class="opts qa"></div>`,bg);
 const q=()=>{cur=gen(ok);st.querySelector('.qq').innerHTML=cur.q;const A=st.querySelector('.qa');A.className='opts qa'+(cur.t?' txt':'')+(cur.o.length===2?' two':'');A.innerHTML=cur.o.map((v,i)=>`<button data-i="${i}">${v}</button>`).join('');if(cur.s)sayKid(cur.s)};
 st.querySelector('.qa').onclick=e=>{const b=e.target.closest('[data-i]');if(!b||b.disabled)return;if(String(cur.o[+b.dataset.i])===String(cur.a)){ok++;st.querySelector('.qo').textContent=ok;b.classList.add('good');if(cur.ok)cur.ok();else win(cur.w);setTimeout(q,1200)}else{oops();b.disabled=true}};q()}
const QB=(t,s)=>`<div class="qbig">${t}</div>${s?`<div class="qsub">${s}</div>`:''}`;
/* 1 */ function gShapes(){const S=[['🔴','круг'],['🟦','квадрат'],['🔺','треугольник'],['⭐','звёздочку'],['❤️','сердечко'],['🔶','ромб'],['🌙','месяц'],['⬭','овал']];gQ('🔺 Найди фигуру','#e7f5ff',()=>{const t=pick(S);return{q:QB('Найди '+t[1]),s:'Найди '+t[1],o:opt(t[0],S.map(x=>x[0])),a:t[0]}})}
/* 2 */ function gColors(){const C=[['🔴','красный'],['🟢','зелёный'],['🔵','синий'],['🟡','жёлтый'],['🟠','оранжевый'],['🟣','фиолетовый'],['⚫','чёрный'],['⚪','белый'],['🟤','коричневый']];gQ('🌈 Найди цвет','#fff0f6',()=>{const t=pick(C);return{q:QB('Где '+t[1]+'?'),s:'Где '+t[1]+' цвет?',o:opt(t[0],C.map(x=>x[0])),a:t[0],w:'Да, '+t[1]+'!'}})}
/* 3 */ function gBigger(){gQ('📏 Что больше?','#f4fce3',ok=>{const m=ok>6?50:ok>3?20:10;let a=rnd(m)+1,b=rnd(m)+1;while(b===a)b=rnd(m)+1;return{q:QB('Какое число больше?'),s:'Какое число больше?',o:[a,b],a:Math.max(a,b)}})}
/* 4 */ function gMinus(){gQ('➖ Съешь бананы','#fff9db',ok=>{const a=2+rnd(ok>5?9:5),b=1+rnd(a-1);return{q:`<div class="qrow">${'🍌'.repeat(a-b)}<span class="eaten">${'🍌'.repeat(b)}</span></div>`+QB(`${a} − ${b} = ?`),s:`Было ${a}, съели ${b}. Сколько осталось?`,o:opt(a-b,[...Array(11).keys()]),a:a-b}})}
/* 5 */ function gMult(){gQ('✖️ Умножение','#edf2ff',ok=>{const a=2+rnd(ok>8?8:4),b=1+rnd(ok>8?9:5),r=a*b;return{q:QB(`${a} × ${b} = ?`),o:opt(r,[r+a,r-a,r+1,r-1,r+b,r+2].filter(x=>x>0)),a:r}})}
/* 6 */ function gSeq(){gQ('🔢 Что дальше?','#e6fcf5',ok=>{const d=1+rnd(ok>4?5:2),s=rnd(10)+(ok>4?1:0),r=s+3*d;return{q:QB(`${s}, ${s+d}, ${s+2*d}, ?`),s:'Какое число дальше?',o:opt(r,[r+1,r-1,r+d,r-d,r+2]),a:r}})}
/* 7 */ function gClock(){gQ('🕐 Который час?','#fff4e6',ok=>{const h=1+rnd(12),half=ok>5&&Math.random()<.5;const e=String.fromCodePoint((half?0x1F55B:0x1F54F)+h);const f=(H,m)=>`${H}:${m?'30':'00'}`;const r=f(h,half);return{q:`<div class="qemo">${e}</div>`,s:'Который час?',t:1,o:opt(r,[f(h%12+1,half),f((h+10)%12+1,half),f(h,!half),f((h+5)%12+1,half)]),a:r}})}
/* 8 */ function gFirst(){const W=[['🐘','Слон'],['🍌','Банан'],['🐱','Кот'],['🦀','Краб'],['🥥','Кокос'],['🐟','Рыба'],['🌞','Солнце'],['🍉','Арбуз'],['🐒','Обезьяна'],['🚗','Машина'],['🏠','Дом'],['🐢','Черепаха'],['🦒','Жираф'],['🍦','Мороженое'],['🌊','Волна'],['⭐','Звезда'],['🐸','Лягушка'],['🦊','Лиса'],['🍎','Яблоко'],['🐻','Медведь'],['🦉','Сова'],['🐍','Змея'],['🍋','Лимон'],['🐙','Осьминог'],['🎈','Шарик'],['🦋','Бабочка']];
 gQ('🔤 Первая буква','#e3fafc',()=>{const w=pick(W),r=w[1][0];return{q:`<div class="qemo">${w[0]}</div>`+QB(w[1]),s:'С какой буквы начинается слово '+w[1]+'?',t:1,o:opt(r,W.map(x=>x[1][0])),a:r}})}
/* 9 */ function gEng(){const E=[['🐶','dog'],['🐱','cat'],['🍎','apple'],['🌞','sun'],['🐟','fish'],['🏠','house'],['🚗','car'],['🌊','sea'],['🐘','elephant'],['🍌','banana'],['⭐','star'],['🌙','moon'],['🌳','tree'],['📚','book'],['🥛','milk'],['🐦','bird'],['🍦','ice cream'],['⚽','ball'],['🐒','monkey'],['💧','water'],['🍕','pizza'],['✈️','plane']];
 gQ('🇬🇧 Английские слова','#f8f0fc',()=>{const w=pick(E);return{q:`<div class="qemo">${w[0]}</div>`+QB('Как по‑английски?'),s:'Как это по-английски?',t:1,o:opt(w[1],E.map(x=>x[1])),a:w[1],ok:()=>{beep(880,.1);sayEn(w[1])}}})}
/* 10 */ function gThai(){const T=[['👋','Привет','สวัสดี','саватди'],['🙏','Спасибо','ขอบคุณ','кхоп кхун'],['💧','Вода','น้ำ','нам'],['🍚','Рис','ข้าว','кхао'],['🐘','Слон','ช้าง','чанг'],['🥭','Манго','มะม่วง','ма‑муанг'],['🐟','Рыба','ปลา','пла'],['🥥','Кокос','มะพร้าว','ма‑прао'],['😋','Вкусно','อร่อย','арой'],['👍','Хорошо','ดี','ди'],['🌶️','Остро','เผ็ด','пет'],['🍌','Банан','กล้วย','клуай']];
 gQ('🇹🇭 Тайские слова','#fff3bf',()=>{const w=pick(T);return{q:`<div class="qemo">${w[0]}</div>`+QB(`«${w[1]}» по‑тайски`),s:'Как по-тайски '+w[1]+'?',t:1,o:opt(w[3],T.map(x=>x[3])),a:w[3],ok:()=>{beep(880,.1);if(!sayTh(w[2]))sayKid(w[3])}}})}
/* 11 */ function gFlags(){const F=[['🇰🇿','Казахстан'],['🇹🇭','Таиланд'],['🇷🇺','Россия'],['🇹🇷','Турция'],['🇺🇸','США'],['🇨🇳','Китай'],['🇯🇵','Япония'],['🇬🇧','Англия'],['🇫🇷','Франция'],['🇩🇪','Германия'],['🇮🇹','Италия'],['🇧🇷','Бразилия'],['🇰🇬','Кыргызстан'],['🇺🇿','Узбекистан'],['🇦🇪','ОАЭ'],['🇮🇳','Индия'],['🇰🇷','Корея'],['🇪🇬','Египет']];
 gQ('🌍 Флаги стран','#e7f5ff',()=>{const f=pick(F);return{q:`<div class="qemo">${f[0]}</div>`,s:'Чей это флаг?',t:1,o:opt(f[1],F.map(x=>x[1])),a:f[1],w:f[1]+'!'}})}
/* 12 */ function gBabies(){const B=[['котёнок','🐱'],['щенок','🐶'],['телёнок','🐮'],['цыплёнок','🐔'],['жеребёнок','🐴'],['поросёнок','🐷'],['слонёнок','🐘'],['лисёнок','🦊'],['медвежонок','🐻'],['утёнок','🦆'],['ягнёнок','🐑'],['тигрёнок','🐯'],['зайчонок','🐰'],['обезьянка‑малыш','🐒']];
 gQ('🍼 Чей малыш?','#fff0f6',()=>{const b=pick(B);return{q:QB('Чей это малыш?',b[0]),s:'Чей малыш '+b[0]+'?',o:opt(b[1],B.map(x=>x[1])),a:b[1]}})}
/* 13 */ function gHome(){const P={sea:'🌊 Море',jun:'🌴 Джунгли',ice:'❄️ Холод',des:'🏜️ Пустыня',farm:'🏡 Ферма'};const H=[['🐟','sea'],['🐬','sea'],['🦀','sea'],['🐙','sea'],['🦈','sea'],['🐒','jun'],['🐅','jun'],['🦜','jun'],['🦧','jun'],['🐧','ice'],['🐻‍❄️','ice'],['🦭','ice'],['🐪','des'],['🦂','des'],['🦎','des'],['🐄','farm'],['🐔','farm'],['🐑','farm'],['🐖','farm']];
 gQ('🏡 Кто где живёт?','#ebfbee',()=>{const h=pick(H);return{q:`<div class="qemo">${h[0]}</div>`,s:'Где он живёт?',t:1,o:sh(Object.values(P)),a:P[h[1]]}})}
/* 14 */ function gFeel(){const M=[['😀','весёлый'],['😢','грустный'],['😡','сердитый'],['😱','испуганный'],['😴','сонный'],['😲','удивлённый'],['🤒','заболел'],['😋','кушает вкусное'],['🥶','замёрз'],['🥵','жарко']];
 gQ('😀 Найди настроение','#fff9db',()=>{const m=pick(M);return{q:QB('Кто '+m[1]+'?'),s:'Найди, кто '+m[1],o:opt(m[0],M.map(x=>x[0])),a:m[0]}})}
/* 15 */ function gOpp(){const P=[['День','☀️','🌙'],['Горячо','🔥','🧊'],['Большой','🐘','🐭'],['Быстро','🐆','🐢'],['Весело','😀','😢'],['Мокро','💦','🏜️'],['Вверх','⬆️','⬇️'],['Громко','📢','🤫'],['Сладко','🍬','🍋'],['Открыто','🔓','🔒'],['Лето','🏖️','⛄']];
 gQ('🔁 Наоборот','#f3f0ff',()=>{const p=pick(P);return{q:`<div class="qemo">${p[1]}</div>`+QB(p[0]+' — а наоборот?'),s:p[0]+'. А наоборот?',o:opt(p[2],P.map(x=>x[2])),a:p[2]}})}
/* 16 */ function gPattern(){const E=['🔴','🔵','🟡','🟢','⭐','🐟','🥥','🌸'];gQ('🧵 Продолжи узор','#e3fafc',ok=>{const [a,b,c]=sh(E);const pats=[[a,b],[a,a,b],[a,b,c],[a,b,b]];const p=ok>3?pick(pats):pats[0];const seq=[...Array(6)].map((_,i)=>p[i%p.length]);const r=p[6%p.length];return{q:`<div class="qrow">${seq.join('')}<span class="qmark">?</span></div>`,s:'Что дальше?',o:opt(r,[a,b,c,...E]),a:r}})}
/* 17 */ function gDice(){const D=n=>String.fromCodePoint(0x267F+n);gQ('🎲 Кубики','#fff4e6',()=>{const a=1+rnd(6),b=1+rnd(6),r=a+b;return{q:`<div class="qdice">${D(a)}${D(b)}</div>`+QB('Сколько точек?'),s:'Сколько всего точек?',o:opt(r,[...Array(11).keys()].map(x=>x+2)),a:r}})}
/* 18 */ function gRiddle(){const R=[['Зимой и летом одним цветом','🌲'],['Висит груша — нельзя скушать','💡'],['Сидит дед, во сто шуб одет; кто его раздевает, тот слёзы проливает','🧅'],['Не лает, не кусает, а в дом не пускает','🔒'],['Красная девица сидит в темнице, а коса на улице','🥕'],['Хвост пушистый, мех золотистый, в лесу живёт','🦊'],['Летом серый, зимой белый','🐰'],['Под соснами, под ёлками лежит мешок с иголками','🦔'],['Сам алый, сахарный, кафтан зелёный, бархатный','🍉'],['Не огонь, а жжётся; не фонарь, а светит','☀️'],['Шея длинная‑предлинная, сам в пятнышках','🦒'],['Ходит боком, есть клешни, живёт у моря','🦀'],['Ушки длинные, нос хоботом, большой‑пребольшой','🐘'],['Домик свой на спине носит, никуда не спешит','🐢']];
 gQ('❓ Загадки','#f8f0fc',()=>{const r=pick(R);return{q:`<div class="qtxt">${r[0]}</div>`,s:r[0],o:opt(r[1],R.map(x=>x[1])),a:r[1]}})}
/* 19 Лопни шарики нужного цвета */
function gBalloons(){const C=[['#fa5252','красные'],['#228be6','синие'],['#40c057','зелёные'],['#fab005','жёлтые']];let tg=pick(C),sc=0,miss=0,B=[];
 const st=gStage('🎈 Лопни шарики',`<div class="gmsg" id="bt"></div><div class="field" id="bf"></div>`,'#e7f5ff');const f=st.querySelector('#bf');
 const hdr=()=>{st.querySelector('#bt').innerHTML=`Лопай <span style="color:${tg[0]}">${tg[1]}</span> · 🎈 ${sc}`};hdr();sayKid('Лопай '+tg[1]+' шарики');
 GT.push(setInterval(()=>{const c=pick(C),el=document.createElement('div');el.className='bln';el.style.background=c[0];el.style.left=(10+rnd(80))+'%';f.appendChild(el);B.push({el,c,y:-60,v:1.2+Math.random()*1.5+sc/25})},700));
 const tick=()=>{B=B.filter(b=>{b.y+=b.v;b.el.style.bottom=b.y+'px';if(b.y>f.clientHeight+10){b.el.remove();return false}return true});GR=requestAnimationFrame(tick)};tick();
 f.onpointerdown=e=>{const el=e.target.closest('.bln');if(!el)return;const b=B.find(x=>x.el===el);if(!b)return;el.classList.add('pop');B=B.filter(x=>x!==b);setTimeout(()=>el.remove(),200);
  if(b.c===tg){sc++;beep(900,.06);if(sc%8===0){tg=pick(C.filter(x=>x!==tg));sayKid('Теперь '+tg[1]+'!')}}else oops();hdr()}}
/* 20 Стоп на 10 секунд */
function gStop(){let t0=0,run=false,best=null;const st=gStage('⏱️ Ровно 10 секунд',`<p class="kp">Нажми «Старт», а потом «Стоп» ровно через 10 секунд. Часы спрячутся!</p><div class="qbig" id="sw" style="font-size:64px">0.00</div><button class="gbig" id="sb">▶️ Старт</button><div class="gmsg" id="sr"></div>`,'#f1f3f5');
 const sw=st.querySelector('#sw');st.querySelector('#sb').onclick=()=>{if(!run){run=true;t0=performance.now();st.querySelector('#sb').textContent='⏹️ Стоп';st.querySelector('#sr').textContent='';const tk=()=>{const s=(performance.now()-t0)/1000;sw.textContent=s<3?s.toFixed(2):'🙈 ?';if(run)GR=requestAnimationFrame(tk)};tk()}
  else{run=false;const s=(performance.now()-t0)/1000,d=Math.abs(s-10);sw.textContent=s.toFixed(2);st.querySelector('#sb').textContent='▶️ Ещё раз';if(best===null||d<best)best=d;st.querySelector('#sr').textContent=(d<.3?'🏆 Супер! ':d<1?'👍 Близко! ':'Попробуй ещё! ')+'Лучший: ±'+best.toFixed(2)+' c';d<.5?win('Здорово!'):beep(400,.1)}}}
/* 21 Найди отличающегося */
function gSpot(){const P=[['🐟','🐠'],['😀','😃'],['🍎','🍅'],['🌲','🌳'],['⭐','🌟'],['🚗','🚙'],['🐵','🙈'],['🍋','🍊'],['💙','💜'],['🐱','🐯'],['☁️','🌥️'],['🐥','🐤']];let ok=0;
 const st=gStage('👀 Найди другого',`<div class="gmsg">Найди не такого · <b id="so">0</b></div><div class="spot" id="sg"></div>`,'#fff9db');const g=st.querySelector('#sg');
 const q=()=>{const n=ok>6?6:ok>2?5:4,p=sh(pick(P)),k=rnd(n*n);g.style.gridTemplateColumns=`repeat(${n},1fr)`;g.style.fontSize=(n>5?30:n>4?36:44)+'px';g.innerHTML=[...Array(n*n)].map((_,i)=>`<button data-k="${i===k?1:0}">${i===k?p[1]:p[0]}</button>`).join('')};
 g.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;if(b.dataset.k==='1'){ok++;st.querySelector('#so').textContent=ok;win();setTimeout(q,800)}else oops()};q()}
/* 22 Запомни картинки */
function gRemember(){const E=['🐘','🐟','🥥','🍌','🐢','🦀','⭐','🌸','🚗','🐒','🍉','⛵','🏖️','🦜','🍦','🎈'];let lvl=3,ok=0;
 const st=gStage('🧠 Запомни',`<div class="gmsg" id="rm"></div><div class="spot" id="rg" style="grid-template-columns:repeat(4,1fr);font-size:40px"></div><button class="gbig" id="rb">▶️ Начать</button>`,'#f3f0ff');const g=st.querySelector('#rg'),m=st.querySelector('#rm');let want=[],got=0;
 const go_=()=>{st.querySelector('#rb').style.display='none';want=sh(E).slice(0,lvl);got=0;m.textContent='Запомни!';sayKid('Запомни картинки');g.innerHTML=want.map(x=>`<button>${x}</button>`).join('');
  GT.push(setTimeout(()=>{m.textContent=`Найди все ${lvl}`;sayKid('Что было?');g.innerHTML=sh([...want,...sh(E.filter(x=>!want.includes(x))).slice(0,8-lvl)]).map(x=>`<button data-e="${x}">${x}</button>`).join('')},1500+lvl*600))};
 st.querySelector('#rb').onclick=go_;g.onclick=e=>{const b=e.target.closest('[data-e]');if(!b||b.disabled)return;b.disabled=true;if(want.includes(b.dataset.e)){b.classList.add('good');got++;beep(800,.06);if(got===lvl){ok++;win('Отличная память!');lvl=Math.min(6,3+Math.floor(ok/2));m.textContent='Молодец! Уровень '+(lvl-2);st.querySelector('#rb').style.display='';st.querySelector('#rb').textContent='▶️ Дальше'}}else{oops();b.classList.add('bad');m.textContent='Ой! Попробуй снова';st.querySelector('#rb').style.display='';st.querySelector('#rb').textContent='🔄 Ещё раз'}}}
/* 23 По порядку */
function gOrder(){let N=9,nx=1,t0=0;const st=gStage('🔢 По порядку',`<div class="gbar"><button class="gbtn on" data-n="9">1–9</button><button class="gbtn" data-n="16">1–16</button><button class="gbtn" data-n="25">1–25</button></div><div class="gmsg" id="om">Нажимай по порядку: 1</div><div class="spot" id="og"></div>`,'#e6fcf5');const g=st.querySelector('#og');
 const q=()=>{nx=1;t0=0;const s=Math.sqrt(N);g.style.gridTemplateColumns=`repeat(${s},1fr)`;g.style.fontSize=(s>4?24:30)+'px';g.innerHTML=sh([...Array(N)].map((_,i)=>i+1)).map(v=>`<button data-v="${v}">${v}</button>`).join('');st.querySelector('#om').textContent='Нажимай по порядку: 1'};
 st.querySelector('.gbar').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;N=+b.dataset.n;st.querySelectorAll('[data-n]').forEach(x=>x.classList.toggle('on',x===b));q()};
 g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;if(+b.dataset.v===nx){if(nx===1)t0=performance.now();b.classList.add('good');beep(500+nx*20,.05);nx++;st.querySelector('#om').textContent=nx>N?'':'Дальше: '+nx;if(nx>N){const s=((performance.now()-t0)/1000).toFixed(1);st.querySelector('#om').textContent='🏆 Готово за '+s+' c';win('Готово!');GT.push(setTimeout(q,2500))}}else oops()};q()}
/* 24 Барабаны */
function gDrums(){const P=[['🥁','Бочка','#fa5252'],['🪘','Барабан','#fd7e14'],['👏','Хлопок','#fab005'],['🔔','Колокол','#40c057'],['🛎️','Звонок','#228be6'],['🐘','Слон','#7950f2']];
 const st=gStage('🥁 Барабаны',`<p class="kp">Играй ритм! Можно нажимать двумя руками.</p><div class="pads">${P.map((p,i)=>`<button data-p="${i}" style="background:${p[2]}"><span>${p[0]}</span><b>${p[1]}</b></button>`).join('')}</div>`,'#212529');
 const noise=(d,f)=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*d,buf=AC.createBuffer(1,n,AC.sampleRate),x=buf.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n)**2;const s=AC.createBufferSource(),fl=AC.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f;s.buffer=buf;s.connect(fl);fl.connect(AC.destination);s.start()}catch(e){}};
 const kick=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.3);g.gain.setValueAtTime(.8,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.35)}catch(e){}};
 const S=[kick,()=>{noise(.2,1800);beep(180,.1,'triangle',.3)},()=>noise(.12,2500),()=>{beep(1320,.8,'sine',.2);beep(1980,.6,'sine',.08)},()=>beep(2400,.3,'triangle',.15),()=>{beep(110,.5,'sawtooth',.15);beep(220,.4,'square',.05)}];
 st.querySelector('.pads').onpointerdown=e=>{const b=e.target.closest('[data-p]');if(!b)return;S[+b.dataset.p]();b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')}}
/* 25 Башня */
function gTower(){const st=gStage('🧱 Построй башню',`<div class="gmsg">Этажей: <b id="tw">0</b> · рекорд <b id="tr2">${LS.get('tower',0)}</b></div><div class="field tower" id="tf"></div><button class="gbig" id="tb">⬇️ Бросить</button>`,'#e7f5ff');
 const f=st.querySelector('#tf'),W=()=>f.clientWidth,H=36;let stack,cur,dir,sp,over;const cols=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#4dabf7','#9775fa','#f783ac'];
 const draw=()=>{const vis=Math.max(0,stack.length-9);f.innerHTML=stack.slice(vis).map((b,i)=>`<div class="blk" style="left:${b.x}px;width:${b.w}px;bottom:${i*H}px;background:${cols[(i+vis)%7]}"></div>`).join('')+(over?'':`<div class="blk" style="left:${cur.x}px;width:${cur.w}px;bottom:${(stack.length-vis)*H}px;background:${cols[stack.length%7]}"></div>`)};
 const start=()=>{const w=W();stack=[{x:w/2-80,w:160}];cur={x:0,w:160};dir=1;sp=2.5;over=false;st.querySelector('#tw').textContent=0;st.querySelector('#tb').textContent='⬇️ Бросить'};
 const loop=()=>{if(!over){cur.x+=dir*sp;if(cur.x<0||cur.x+cur.w>W()){dir*=-1;cur.x=Math.max(0,Math.min(W()-cur.w,cur.x))}draw()}GR=requestAnimationFrame(loop)};
 const drop=()=>{if(over){start();return}const top=stack[stack.length-1],l=Math.max(top.x,cur.x),r=Math.min(top.x+top.w,cur.x+cur.w);if(r-l<6){over=true;oops();sayKid('Упала! Ещё раз?');st.querySelector('#tb').textContent='🔄 Заново';draw();return}
  stack.push({x:l,w:r-l});beep(400+stack.length*30,.06);const n=stack.length-1;st.querySelector('#tw').textContent=n;if(n>LS.get('tower',0)){LS.set('tower',n);st.querySelector('#tr2').textContent=n}cur={x:dir>0?0:W()-(r-l),w:r-l};sp=Math.min(7,sp+.25);if(n%10===0)win(n+' этажей!')};
 st.querySelector('#tb').onclick=drop;f.onpointerdown=drop;start();loop()}
/* 26 Кто больше нажмёт (вдвоём) */
function gTapDuel(){const st=gStage('👆 Кто больше нажмёт',`<div class="duel"><button id="t2" class="dz top" style="background:#228be6">Нажми, чтобы начать</button><div class="gmsg" id="tm2" style="color:#fff">10 секунд — жми быстрее!</div><button id="t1" class="dz" style="background:#fa5252">Нажми, чтобы начать</button></div>`,'#212529');
 let s=[0,0],on=false,ready=false;const b1=st.querySelector('#t1'),b2=st.querySelector('#t2'),m=st.querySelector('#tm2');
 const startG=()=>{ready=true;s=[0,0];let c=3;b1.textContent=b2.textContent=c;GT.push(setInterval(()=>{c--;if(c>0){b1.textContent=b2.textContent=c;beep(500,.08)}else if(c===0){on=true;beep(900,.15);b1.textContent=b2.textContent='ЖМИ!';let left=10;m.textContent='⏱️ 10';GT.push(setInterval(()=>{left--;m.textContent='⏱️ '+left;if(left<=0){gClear();on=false;ready=false;const w=s[0]>s[1]?'🔴 Красный победил!':s[1]>s[0]?'🔵 Синий победил!':'Ничья!';m.textContent=w+' '+s[0]+' : '+s[1];b1.textContent=b2.textContent='Ещё раз';win(w.replace(/^\S+ /,''))}},1000))}},700))};
 const tap=i=>e=>{e.preventDefault();if(!ready){startG();return}if(!on)return;s[i]++;(i?b2:b1).textContent=s[i]};b1.onpointerdown=tap(0);b2.onpointerdown=tap(1)}
/* 27 Больше или меньше */
function gHiLo(){let c=1+rnd(10),sc=0,best=LS.get('hilo',0);const C=['','🂡','🂢','🂣','🂤','🂥','🂦','🂧','🂨','🂩','🂪'];
 const st=gStage('🃏 Больше или меньше?',`<div class="gmsg">Серия: <b id="hs">0</b> · рекорд <b id="hb">${best}</b></div><div class="hcard" id="hc"></div><p class="kp">Следующее число будет больше или меньше?</p><div class="opts txt"><button data-h="1">⬆️ Больше</button><button data-h="0">⬇️ Меньше</button></div>`,'#ebfbee');
 const show=()=>{st.querySelector('#hc').textContent=c};show();
 st.querySelector('.opts').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;let n;do n=1+rnd(10);while(n===c);const ok=(n>c)===(b.dataset.h==='1');c=n;show();if(ok){sc++;beep(800,.08);if(sc%5===0)win(sc+' подряд!')}else{oops();sayKid('Было '+n);sc=0}st.querySelector('#hs').textContent=sc;if(sc>best){best=sc;LS.set('hilo',best);st.querySelector('#hb').textContent=best}}}
/* 28 Сапёр */
function gMines(){const N=6,M=6;let mines,open,flag,over,flagMode=false;const st=gStage('💣 Сапёр',`<div class="gbar"><button class="gbtn on" id="mo1">👆 Открывать</button><button class="gbtn" id="mo2">🚩 Флажок</button></div><div class="gmsg" id="mm">Найди все клетки без бомб</div><div class="spot mines" id="mg" style="grid-template-columns:repeat(${N},1fr)"></div><button class="gbig" id="mr">🔄 Новая игра</button>`,'#f1f3f5');const g=st.querySelector('#mg');
 const nb=i=>{const r=Math.floor(i/N),c=i%N,a=[];for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const R=r+dr,C=c+dc;if(R>=0&&R<N&&C>=0&&C<N)a.push(R*N+C)}return a};
 const cnt=i=>nb(i).filter(j=>mines.has(j)).length;
 const draw=()=>{g.innerHTML=[...Array(N*N)].map((_,i)=>{if(open.has(i)){if(mines.has(i))return '<button class="op">💥</button>';const n=cnt(i);return `<button class="op n${n}">${n||''}</button>`}if(over&&mines.has(i))return '<button>💣</button>';return `<button data-m="${i}">${flag.has(i)?'🚩':''}</button>`}).join('')};
 const reset=()=>{mines=new Set();while(mines.size<M)mines.add(rnd(N*N));open=new Set();flag=new Set();over=false;st.querySelector('#mm').textContent='Найди все клетки без бомб';draw()};
 const flood=i=>{if(open.has(i)||flag.has(i))return;open.add(i);if(!mines.has(i)&&cnt(i)===0)nb(i).forEach(flood)};
 st.querySelector('#mo1').onclick=()=>{flagMode=false;st.querySelector('#mo1').classList.add('on');st.querySelector('#mo2').classList.remove('on')};st.querySelector('#mo2').onclick=()=>{flagMode=true;st.querySelector('#mo2').classList.add('on');st.querySelector('#mo1').classList.remove('on')};st.querySelector('#mr').onclick=reset;
 g.onclick=e=>{const b=e.target.closest('[data-m]');if(!b||over)return;const i=+b.dataset.m;if(flagMode){flag.has(i)?flag.delete(i):flag.add(i);draw();return}if(flag.has(i))return;
  if(open.size===0&&mines.has(i)){mines.delete(i);let j;do j=rnd(N*N);while(j===i||mines.has(j));mines.add(j)}
  if(mines.has(i)){open.add(i);over=true;oops();st.querySelector('#mm').textContent='💥 Бум! Попробуй ещё';draw();return}flood(i);beep(600,.04);if(open.size===N*N-M){over=true;st.querySelector('#mm').textContent='🏆 Победа!';win('Победа!')}draw()};reset()}
/* 29 Четыре в ряд */
function gFour(){const R=6,C=7;let b,p,over,bot=true;const st=gStage('🔴 Четыре в ряд',`<div class="gbar"><button class="gbtn on" data-fm="bot">🤖 С телефоном</button><button class="gbtn" data-fm="two">👫 Вдвоём</button></div><div class="gmsg" id="fm">Ходит 🔴</div><div class="four" id="fg"></div><button class="gbig" id="fr">🔄 Ещё раз</button>`,'#e7f5ff');const g=st.querySelector('#fg');
 const draw=()=>{g.innerHTML=[...Array(R*C)].map((_,i)=>`<button data-col="${i%C}">${b[i]||''}</button>`).join('')};
 const reset=()=>{b=Array(R*C).fill('');p='🔴';over=false;st.querySelector('#fm').textContent='Ходит 🔴';draw()};
 const land=(bb,c)=>{for(let r=R-1;r>=0;r--)if(!bb[r*C+c])return r*C+c;return -1};
 const wins=(bb,x)=>{const D=[[0,1],[1,0],[1,1],[1,-1]];for(let r=0;r<R;r++)for(let c=0;c<C;c++)for(const[dr,dc]of D){let k=0;for(;k<4;k++){const rr=r+dr*k,cc=c+dc*k;if(rr<0||rr>=R||cc<0||cc>=C||bb[rr*C+cc]!==x)break}if(k===4)return true}return false};
 const move=c=>{const i=land(b,c);if(i<0||over)return false;b[i]=p;beep(p==='🔴'?500:650,.06);if(wins(b,p)){over=true;st.querySelector('#fm').textContent=p+' победил!';win(bot&&p==='🟡'?'Телефон выиграл!':'Победа!')}else if(b.every(Boolean)){over=true;st.querySelector('#fm').textContent='Ничья!'}else{p=p==='🔴'?'🟡':'🔴';st.querySelector('#fm').textContent='Ходит '+p}draw();return true};
 const botMove=()=>{const ok=[...Array(C).keys()].filter(c=>land(b,c)>=0);for(const x of['🟡','🔴'])for(const c of ok){const bb=b.slice();bb[land(bb,c)]=x;if(wins(bb,x))return move(c)}const pref=sh(ok).sort((a,c)=>Math.abs(a-3)-Math.abs(c-3));move(Math.random()<.6?pref[0]:pick(ok))};
 g.onclick=e=>{const t=e.target.closest('[data-col]');if(!t||over||(bot&&p==='🟡'))return;if(move(+t.dataset.col)&&bot&&!over)GT.push(setTimeout(botMove,450))};
 st.querySelector('.gbar').onclick=e=>{const t=e.target.closest('[data-fm]');if(!t)return;bot=t.dataset.fm==='bot';st.querySelectorAll('[data-fm]').forEach(x=>x.classList.toggle('on',x===t));reset()};st.querySelector('#fr').onclick=reset;reset()}
/* 30 Крокодил‑зубастик */
function gCroc(){let bad,left;const st=gStage('🐊 Крокодил‑зубастик',`<p class="kp">Нажимайте на зубы по очереди. Один зуб больной — крокодил укусит! 😄</p><div class="croc" id="cr"><div class="cface">🐊</div><div class="teeth" id="ct"></div></div><div class="gmsg" id="cm"></div><button class="gbig" id="cb">🔄 Ещё раз</button>`,'#d3f9d8');const t=st.querySelector('#ct');
 const reset=()=>{bad=rnd(10);left=10;st.querySelector('#cr').classList.remove('bite');st.querySelector('#cm').textContent='Чей ход?';t.innerHTML=[...Array(10)].map((_,i)=>`<button data-t="${i}">🦷</button>`).join('')};
 t.onclick=e=>{const b=e.target.closest('[data-t]');if(!b||b.disabled||st.querySelector('#cr').classList.contains('bite'))return;b.disabled=true;b.textContent='';if(+b.dataset.t===bad){st.querySelector('#cr').classList.add('bite');beep(120,.4,'sawtooth',.25);sayKid('Ам! Попался!');st.querySelector('#cm').textContent='🐊 АМ! Попался!'}else{left--;beep(700,.05);st.querySelector('#cm').textContent='Фух! Следующий'}};st.querySelector('#cb').onclick=reset;reset()}
GAMES.push(['🔺','Найди фигуру','#74c0fc',gShapes],['🌈','Найди цвет','#f783ac',gColors],['📏','Что больше?','#94d82d',gBigger],['🍌','Съешь бананы (−)','#ffd43b',gMinus],['✖️','Умножение','#748ffc',gMult],['🔢','Что дальше?','#38d9a9',gSeq],['🕐','Который час?','#ffa94d',gClock],['🔤','Первая буква','#3bc9db',gFirst],['🇬🇧','Английские слова','#da77f2',gEng],['🌍','Флаги стран','#4dabf7',gFlags],['🍼','Чей малыш?','#faa2c1',gBabies],['🏡','Кто где живёт?','#69db7c',gHome],['😀','Настроение','#ffd43b',gFeel],['🔁','Наоборот','#9775fa',gOpp],['🧵','Продолжи узор','#66d9e8',gPattern],['🎲','Кубики','#ff922b',gDice],['❓','Загадки','#cc5de8',gRiddle],['🎈','Лопни шарики','#ff6b6b',gBalloons],['⏱️','Ровно 10 секунд','#868e96',gStop],['👀','Найди другого','#fab005',gSpot],['🧠','Запомни','#845ef7',gRemember],['🔢','По порядку','#20c997',gOrder],['🥁','Барабаны','#e8590c',gDrums],['🧱','Построй башню','#339af0',gTower],['👆','Кто больше нажмёт','#fa5252',gTapDuel],['🃏','Больше или меньше','#51cf66',gHiLo],['💣','Сапёр','#495057',gMines],['🔴','Четыре в ряд','#1c7ed6',gFour],['🐊','Крокодил‑зубастик','#40c057',gCroc]);
/* ===================== JoliDay ===================== */
const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,'0');
function publicWebsite(value){
 if(typeof value!=='string'||value.length>2048)return '';
 try{
  const url=new URL(value);
  return ['http:','https:'].includes(url.protocol)&&!url.username&&!url.password?url.href:'';
 }catch{return ''}
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem('voy_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('voy_'+k,JSON.stringify(v))}catch(e){}}};
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2600)}
let fullTrigger=null;
function showFull(html){
 fullTrigger=document.activeElement;
 $('#fullin').innerHTML=html;
 $('#full').classList.add('on');
 $('[data-fx]').focus();
}
function closeFull(){
 $('#full').classList.remove('on');
 travelSpeech.stop();
 if(fullTrigger?.isConnected)fullTrigger.focus();
 fullTrigger=null;
}
function confirmLocal(title,detail,remove){
 showFull(`<div class="j-phrase-dialog"><div class="big">${esc(title)}</div><p>${esc(detail)}</p>
 <div class="acts2"><button class="act" data-fx>Отмена</button><button id="remove-confirm" class="act j-danger">Удалить</button></div></div>`);
 $('#remove-confirm').onclick=()=>{closeFull();remove()};
}
document.addEventListener('click',e=>{if(e.target.closest('[data-fx]'))closeFull()});
document.addEventListener('keydown',e=>{
 const dialog=$('#full');
 if(!dialog.classList.contains('on'))return;
 if(e.key==='Escape'){e.preventDefault();closeFull();return}
 if(e.key!=='Tab')return;
 const controls=[...dialog.querySelectorAll('button, a[href], summary, select')].filter(el=>el.getClientRects().length);
 const first=controls[0],last=controls.at(-1);
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
});
const flagE=cc=>cc?String.fromCodePoint(...[...cc.toUpperCase()].map(c=>127397+c.charCodeAt(0))):'🌍';
const ru=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long'});
const WD=['вс','пн','вт','ср','чт','пт','сб'],WDF=['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
const plural=(n,a,b,c)=>{n=Math.abs(n);return n%10===1&&n%100!==11?a:(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?b:c};
const OPS=['https://maps.mail.ru/osm/tools/overpass/api/interpreter','https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter'];
let OPQ=Promise.resolve();
function OP(q){const body='data='+encodeURIComponent(q),h={'Content-Type':'application/x-www-form-urlencoded'};const run=()=>Promise.any(OPS.map((u,i)=>new Promise(r=>setTimeout(r,i*4000)).then(()=>J(u,{method:'POST',body,headers:h},45000)).then(d=>{if(!d||!d.elements)throw 0;return d})));const p=OPQ.then(run,run);OPQ=p.catch(()=>{});return p}
async function J(url,opt,ms){const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),ms||25000);let r;try{r=await fetch(url,{...(opt||{}),signal:ctl.signal})}finally{clearTimeout(tm)}if(!r.ok)throw new Error(r.status);return r.json()}
/* время по поясу */
function tzParts(ts,tz){const f=new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false,weekday:'short'}).formatToParts(new Date(ts));const o={};f.forEach(p=>o[p.type]=p.value);return o}
function tzOffset(ts,tz){const p=tzParts(ts,tz);return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute)-Math.floor(ts/6e4)*6e4}
function zoned(str,tz){if(!str)return null;const [d,t='00:00']=str.split('T');const [y,m,dd]=d.split('-').map(Number),[h,mi]=t.split(':').map(Number);const g=Date.UTC(y,m-1,dd,h,mi);return g-tzOffset(g,tz)}
const hm=(ts,tz)=>{const p=tzParts(ts,tz);return `${pad(+p.hour%24)}:${p.minute}`};
const ymdTz=(ts,tz)=>{const p=tzParts(ts,tz);return `${p.year}-${p.month}-${p.day}`};
const dObj=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(s,n)=>{const d=dObj(s);d.setDate(d.getDate()+n);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const fmtD=s=>ru.format(dObj(s));
/* ---------- хранилище поездок ---------- */
let TRIPS=LS.get('trips',[]),CUR=LS.get('cur',null),T=null,CACHE={};
const saveTrips=()=>{LS.set('trips',TRIPS);LS.set('cur',CUR)};
function curTrip(){return TRIPS.find(t=>t.id===CUR)||null}
function b64e(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function b64d(s){s=s.replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(escape(atob(s))))}
const shareText=(value,limit=160)=>typeof value==='string'?value.slice(0,limit).trim():'';
function inviteDate(value){
 if(typeof value!=='string'||!/^20\d{2}-\d{2}-\d{2}$/.test(value))return '';
 const date=new Date(value+'T00:00:00Z');
 return Number.isFinite(+date)&&date.toISOString().slice(0,10)===value?value:'';
}
function inviteTrip(raw){
 if(!raw||typeof raw!=='object'||!/^t[a-z0-9]{1,32}$|^demo(?:kz)?$/.test(raw.id)||!validRoom(raw.room))throw Error('Invitation');
 const city=value=>{
  if(!validOfflinePoint(value)||!shareText(value.name)||typeof value.cc!=='string'||!/^[A-Z]{2}$/.test(value.cc))throw Error('City');
  const tz=shareText(value.tz,80);
  if(!tz)throw Error('Timezone');
  new Intl.DateTimeFormat('ru',{timeZone:tz});
  return {name:shareText(value.name),admin:shareText(value.admin),country:shareText(value.country),cc:value.cc,lat:value.lat,lng:value.lng,tz,
   pop:Number.isSafeInteger(value.pop)&&value.pop>=0?value.pop:0};
 };
 const time=value=>typeof value==='string'&&/^20\d{2}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)&&inviteDate(value.slice(0,10))?value:'';
 const code=value=>typeof value==='string'&&/^[A-Z]{3}$/.test(value)?value:'';
 const flight=value=>({no:shareText(value?.no,35),dep:time(value?.dep),arr:time(value?.arr)||time(value?.dep),from:code(value?.from),to:code(value?.to)});
 const dest=city(raw.dest),home=city(raw.home),from=inviteDate(raw.from),to=inviteDate(raw.to);
 if(!from||!to||to<from||Date.parse(to)-Date.parse(from)>366*86400000||!Array.isArray(raw.people)||!raw.people.length||raw.people.length>32)throw Error('Trip');
 const people=raw.people.map(person=>({
  n:shareText(person?.n,100)||'Путешественник',age:['0','3','6','8','10','14','a'].includes(person?.age)?person.age:'a',
  e:[...AV,'👤'].includes(person?.e)?person.e:'👤'
 }));
 const selected=(value,allowed)=>Array.isArray(value)?[...new Set(value.filter(key=>allowed.includes(key)))]:[];
 const h=raw.hotel;
 const hotel=validOfflinePoint(h)?{name:shareText(h.name),addr:shareText(h.addr,320),lat:h.lat,lng:h.lng,approx:Boolean(h.approx),
  localAddress:shareText(h.localAddress,320),landmark:shareText(h.landmark,200),checkIn:/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(h.checkIn)?h.checkIn:''}:null;
 const office=raw.op;
 const op=office?{name:shareText(office.name),tel:shareText(office.tel,60),wa:Boolean(office.wa)}:null;
 return {id:raw.id,title:shareText(raw.title),room:raw.room,dest,home,from,to,hotel,people,out:flight(raw.out),back:flight(raw.back),op,
  meal:shareText(raw.meal),transfer:shareText(raw.transfer),ints:selected(raw.ints,INTS.map(item=>item[0])),
  purpose:raw.purpose==='biz'?'biz':'tour',biz:selected(raw.biz,BIZ.map(item=>item[0])),
  cit:typeof raw.cit==='string'&&/^[A-Z]{2}$/.test(raw.cit)?raw.cit:home.cc,rel:Object.hasOwn(RELQ,raw.rel)?raw.rel:'none'};
}
function shareLink(trip){
 return location.origin+location.pathname+'#trip='+b64e(inviteTrip(trip));
}
function showTripInvitation(encoded){
 let trip;
 try{
  if(!encoded||encoded.length>36000||!/^[A-Za-z0-9_-]+$/.test(encoded))throw Error('Invitation');
  trip=inviteTrip(b64d(encoded));
 }catch{toast('Приглашение повреждено или устарело. Попросите семью прислать новую ссылку.');return}
 const existing=TRIPS.find(saved=>saved.id===trip.id);
 showFull(`<div class="j-phrase-dialog"><div class="big">Приглашение в поездку</div>
  <p>${esc(trip.dest.name)} · ${fmtD(trip.from)} — ${fmtD(trip.to)}</p>
  <p>${existing?'Подтвердите обновление сохранённой поездки, если вы знаете отправителя.':'Принимайте приглашение только от знакомых вам людей.'}</p>
  <div class="acts2"><button class="act" data-fx>Отмена</button><button class="act pri" id="j-invite-accept">Принять приглашение</button></div></div>`);
 $('#j-invite-accept').onclick=()=>{
  closeFull();
  let imported=trip;
  if(existing&&existing.room!==trip.room){
   // A reused ID must not attach old local family messages to an unrelated room.
   imported={...trip,id:'t'+Date.now().toString(36)+b64u(crypto.getRandomValues(new Uint8Array(5))).toLowerCase().replace(/[_-]/g,'0')};
   TRIPS.push(imported);
  }else if(existing){
   TRIPS[TRIPS.indexOf(existing)]={...trip,cache:existing.cache};
  }else TRIPS.push(trip);
  CUR=imported.id;saveTrips();openGuide();toast('Поездка добавлена');
 };
}
const PK=()=>{const pack=PACKS[T.dest.cc];return pack?{...pack,...cityGuide(T.dest)?.pack}:null};
/* ---------- тема ---------- */
function applyTheme(){
 document.querySelector('meta[name=theme-color]').content='#fdf6f0';
}
function sceneType(){const p=PK();if(p)return p.scene;const w=CACHE.marine;const lat=Math.abs(T.dest.lat);if(w&&lat<32)return 'tropic';if(lat<35&&/AE|SA|QA|OM|KW|BH|JO|MA|TN|DZ/.test(T.dest.cc))return 'desert';if((T.dest.pop||0)>700000)return 'city';if(w)return 'old';return 'mountain'}
/* ---------- экраны ---------- */
let SCR='land',leaveTranslation=null,leaveFilm=null,leaveMemory=null,leaveOffline=null;
function show(id){if(leaveOffline){leaveOffline();leaveOffline=null}if(leaveMemory){leaveMemory();leaveMemory=null}if(leaveFilm){leaveFilm();leaveFilm=null}if($('#full').classList.contains('on'))closeFull();if(leaveTranslation){leaveTranslation();leaveTranslation=null}$('#app').dataset.screen=id;const fs=$('#fsos');if(fs)fs.style.display=['land','home','page','map','kids','cab'].includes(id)?'flex':'none';document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id==='s-'+id));SCR=id;$('#tabs').style.display=T&&['home','page','map','kids','cab'].includes(id)?'grid':'none';if(id!=='page')onMsgCb=null;document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===((id==='page'?TABOF:id)==='plan'?'plan':(id==='page'?TABOF:id)==='cab'?'more':((id==='page'?TABOF:id)==='map'?'map':(['more','kids','chat','cab'].includes(id==='page'?TABOF:id)?'more':'home')))));$('#s-'+id).scrollTop=0}
let TABOF='home';
/* ---------- лендинг ---------- */
function renderLand(){
 $('#s-land').innerHTML=`
 <header class="j-header j-shell">
   <div class="j-brand notranslate" role="img" aria-label="JoliDay"><span class="j-mark" aria-hidden="true"></span>JoliDay</div>
   <nav class="j-toplinks" aria-label="JoliDay">
     <button data-go="cab">${tripIcon('bag')} Мои поездки</button>
     <a href="vault.html">Паспорта</a>
     ${languageButton()}
   </nav>
 </header>
 <main class="j-main j-shell">
   <div class="fc-land-intro"><p class="fc-eyebrow">Персональный путеводитель</p><h1 id="j-title">Всё готово к поездке</h1><p>Даты, отель и места рядом. Всё для путешествия всей семьи.</p><div class="fc-chips"><span>С детьми</span><span>По работе</span><span>Отдых</span></div><div class="fc-trip-actions"><button class="act pri" data-go="quick">${tripIcon('plus')} Создать поездку</button><button class="act" data-go="cab">${tripIcon('bag')} Мои поездки</button></div><button class="act pri fc-offline" data-v="offlineDownload">${tripIcon('offline')} Скачать для работы офлайн</button></div>
   <section class="j-hero" aria-labelledby="fc-land-photo-title">
     <div class="j-hero-photos" aria-hidden="true">${cityGuides.map((city,i)=>`<img ${i?'data-src':'fetchpriority="high" class="on" src'}="${heroPhoto(city).src}" data-hero-photo="${city.key}" alt="" decoding="async">`).join('')}</div>
     <div class="j-hero-copy">
       <p class="j-eyebrow">Ваш путеводитель</p>
       <h2 id="fc-land-photo-title">Откройте город</h2>
       <p class="j-lead">Даты, отель и места рядом в одном путеводителе для всей семьи.</p>
       <div class="j-actions">
         <button class="j-primary" data-go="quick">Создать поездку&nbsp; →</button>
         <button class="j-secondary" data-up>Из билета и ваучера</button>
       </div>
     </div>
     <div class="j-hero-panel">
       <div class="j-hero-now" id="j-hero-now" aria-live="polite"></div>
       <div class="j-hero-tabs" role="group" aria-label="Выберите город">${cityGuides.map((city,i)=>`<button type="button" data-hero="${city.key}" aria-pressed="${!i}">${city.name}</button>`).join('')}</div>
     </div>
   </section>
   <section class="j-cities-section" aria-labelledby="j-cities-title">
     <div class="j-section-head"><h2 id="j-cities-title">Готовые примеры поездок</h2><a href="?view=cities">Фото городов и авторы ↗</a></div>
     <div class="j-city-cards">${cityGuides.map(city=>`<button type="button" class="j-city-card" data-demo="${city.key}">
       <img src="${city.photos[0].src}" alt="" loading="lazy" decoding="async">
       <span class="j-city-card-copy"><b>${city.name}</b><span>${city.description}</span><small class="notranslate">${city.hotel[0]}</small><i>Открыть пример →</i></span></button>`).join('')}</div>
   </section>
   <ul class="j-benefits">
     <li><h2>Перед вылетом</h2><p>Билеты, чек-лист и время до рейса.</p></li>
     <li><h2>На месте</h2><p>Отель, карта, план дня и переводчик.</p></li>
     <li><h2>Без связи</h2><p>Сохранённые документы, фразы и игры доступны в дороге.</p></li>
   </ul>
 </main>`;
 showHeroCity(cityGuides[0].key);
}
const heroPhoto=city=>city.photos.find(photo=>photo.time==='day')||city.photos[0];
function showHeroCity(key){
 const city=cityGuides.find(item=>item.key===key), now=$('#j-hero-now');
 if(!city||!now)return;
 document.querySelectorAll('[data-hero-photo]').forEach(image=>{
  const active=image.dataset.heroPhoto===key;
  if(active&&image.dataset.src){image.src=image.dataset.src;delete image.dataset.src}
  image.classList.toggle('on',active);
 });
 document.querySelectorAll('[data-hero]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.hero===key)));
 now.innerHTML=`<div><strong>${city.name}</strong><span>${city.description}</span><span class="notranslate">${esc(city.hotel[0])}</span></div><button type="button" class="j-primary" data-demo="${city.key}">Открыть пример →</button>`;
}
function openCityDemo(key){
 const city=cityGuides.find(item=>item.key===key);
 if(!city)return;
 if(!TRIPS.some(saved=>saved.id===city.id))TRIPS.push(rollingDemo(cityDemo(city)));
 CUR=city.id;
 saveTrips();
 openGuide();
}
document.addEventListener('click',event=>{const tab=event.target.closest('[data-hero]');if(tab)showHeroCity(tab.dataset.hero)});
function showLanding(){
 renderLand();
 show('land');
}
function returnFromSetup(origin){
 if(origin==='cab'){renderCab();show('cab');return}
 if(origin==='land'||!curTrip()){showLanding();return}
 openGuide();
}
/* ---------- мастер ---------- */
const AV=['👨','👩','🧔','👵','👴','👦','👧','👶','🧒','👱‍♀️','🧕','👳‍♂️'];
const INTS=[['beach','🏖️ Пляж и море'],['kids','🧸 С детьми'],['food','🍜 Еда'],['halal','☪️ Халяль'],['shop','🛍️ Шопинг'],['culture','🏛️ Культура'],['nature','🌿 Природа'],['night','🌃 Вечерние прогулки'],['spa','💆 Спа']];
let W=null,WS=0,quickSetup=false,setupOrigin='land',uploadOrigin='land';
function newWiz(t,quick=false,origin=SCR){setupOrigin=origin;quickSetup=quick;W=t?JSON.parse(JSON.stringify(t)):{id:'t'+Date.now().toString(36),dest:null,from:'',to:'',home:{name:'Алматы',country:'Казахстан',cc:'KZ',lat:43.25,lng:76.92,tz:'Asia/Almaty'},hotel:null,people:[{n:'',age:'a',e:'👨'},{n:'',age:'a',e:'👩'}],out:{no:'',dep:'',arr:''},back:{no:'',dep:'',arr:''},ints:['beach','kids','food'],title:'',purpose:'',biz:[]};if(!W.biz)W.biz=[];
 if((t||quick)&&!W.purpose)W.purpose='tour';
 if(quick){W.people=[{n:'Путешественник',age:'a',e:'👤'}];W.ints=[]}
 WS=0;renderWiz();show('wiz')}
const QUICK_CITIES=cityGuides.map(cityDest);
let WSTEPS=['purpose','dest','dates','hotel','people','about','flight','ints'];
function setSteps(){if(quickSetup){WSTEPS=['dest','dates','hotel'];return}WSTEPS=W.purpose==='biz'?['purpose','biz','dest','dates','hotel','people','about','flight','ints']:['purpose','dest','dates','hotel','people','about','flight','ints']}
const CITS=[['KZ','Казахстан'],['RU','Россия'],['UZ','Узбекистан'],['KG','Кыргызстан'],['TJ','Таджикистан'],['TM','Туркменистан'],['AZ','Азербайджан'],['AM','Армения'],['GE','Грузия'],['BY','Беларусь'],['UA','Украина'],['MN','Монголия'],['TR','Турция'],['CN','Китай'],['IN','Индия'],['AE','ОАЭ'],['SA','Саудовская Аравия'],['EG','Египет'],['DE','Германия'],['GB','Великобритания'],['FR','Франция'],['IT','Италия'],['ES','Испания'],['PL','Польша'],['US','США'],['KR','Корея'],['JP','Япония']];
const RELS=[['none','Не важно'],['muslim','☪️ Ислам'],['christian','✝️ Христианство'],['jewish','✡️ Иудаизм'],['buddhist','☸️ Буддизм'],['hindu','🕉️ Индуизм']];
function renderWiz(){setSteps();const st=WSTEPS[WS];let h='';
 if(st==='purpose')h=`<h2>Какая цель поездки? 🎯</h2><p class="hint">От этого зависит, что будет в путеводителе.</p><div id="wpur">${PURP.map(([k,e,t,d])=>`<button class="li pur ${W.purpose===k?'on':''}" data-pur="${k}"><span>${e}</span><div><b>${t}</b><small>${d}</small></div></button>`).join('')}</div>`;
 if(st==='biz')h=`<h2>Какая рабочая поездка? 💼</h2><p class="hint">Отметьте всё, что нужно — соберём выставки, рынки, заводы, госорганы и полезные ссылки.</p><div class="pchips" id="wbiz">${BIZ.map(([k,e,t])=>`<button data-bizk="${k}" class="${W.biz.includes(k)?'on':''}">${e} ${t}</button>`).join('')}</div>`;
 if(st==='dest')h=`<h2>Куда летите? 🌍</h2><p class="hint">${W.purpose==='biz'?'Город: Гуанчжоу, Иу, Шанхай, Дубай, Стамбул…':'Город или курорт: Пхукет, Анталья, Дубай, Нью‑Йорк…'}</p><div class="j-cities" aria-label="Популярные направления">${QUICK_CITIES.map((city,i)=>`<button data-city="${i}">${esc(city.name)}</button>`).join('')}</div><input class="inp" id="wq" aria-label="Город назначения" placeholder="Например, Пхукет" value="${esc(W.dest?W.dest.name:'')}" autocomplete="off"><div class="res" id="wres">${W.dest?resBtn(W.dest,true):''}</div>
  <label class="lab" for="whq">Город отправления</label><input class="inp" id="whq" value="${esc(W.home.name)}" autocomplete="off"><div class="res" id="whres"></div>`;
 if(st==='dates')h=`<h2>Когда? 📅</h2><p class="hint">Даты по путёвке: заезд и выезд из отеля.</p><div class="row"><div><label class="lab" for="wfrom">Заезд</label><input class="inp" type="date" id="wfrom" value="${W.from}"></div><div><label class="lab" for="wto">Выезд</label><input class="inp" type="date" id="wto" value="${W.to}"></div></div>`;
 if(st==='hotel')h=`<h2>Ваш отель 🏨</h2><p class="hint">Название как в ваучере. Найдём его на карте — от него считаются все места «рядом».</p><input class="inp" id="whot" aria-label="Название отеля" placeholder="Например, The Marin Phuket" value="${esc(W.hotel?W.hotel.name:'')}"><button class="act pri" id="whfind" style="width:100%;margin-top:8px">🔎 Найти на карте</button><div class="res" id="whotres">${W.hotel?resBtn({name:W.hotel.name,country:W.hotel.addr||''},true,'🏨'):''}</div><p class="foot">Не нашли? Можно продолжить и уточнить отель позже.</p>
  <label class="lab" for="j-hotel-local">Адрес на местном языке (необязательно)</label><input class="inp" id="j-hotel-local" dir="auto" maxlength="250" value="${esc(W.hotel?.localAddress||'')}">
  <label class="lab" for="j-hotel-check">Время заселения (необязательно)</label><input class="inp" id="j-hotel-check" type="time" value="${esc(W.hotel?.checkIn||'')}">
  <label class="lab" for="j-hotel-landmark">Ориентир для водителя (необязательно)</label><input class="inp" id="j-hotel-landmark" dir="auto" maxlength="180" placeholder="Например, главный вход со стороны парка" value="${esc(W.hotel?.landmark||'')}">`;
 if(st==='people')h=`<h2>Кто едет? 👨‍👩‍👧‍👦</h2><p class="hint">Имена увидят все в путеводителе. Возраст детей нужен для советов и игр.</p><div id="wpp">${W.people.map((p,i)=>`<div class="person"><button class="av" data-av="${i}">${esc(p.e)}</button><input data-pn="${i}" placeholder="Имя" value="${esc(p.n)}"><select data-pa="${i}">${[['a','взрослый'],['0','до 2 лет'],['3','3–5 лет'],['6','6–9 лет'],['10','10–13'],['14','14–17']].map(([v,t])=>`<option value="${v}" ${p.age===v?'selected':''}>${t}</option>`).join('')}</select><button class="del" data-pd="${i}">✕</button></div>`).join('')}</div><button class="act" id="wadd" style="width:100%">＋ Добавить человека</button><label class="lab">Название поездки (необязательно)</label><input class="inp" id="wtitle" placeholder="Например, Семьи Ахметовых" value="${esc(W.title)}">`;
 if(st==='about')h=`<h2>О вас 🪪</h2><p class="hint">Покажем посольство и консульство вашей страны, рестораны вашей кухни и места для молитвы рядом.</p><label class="lab">Гражданство</label><select class="inp" id="wcit">${CITS.map(([c,n])=>`<option value="${c}" ${(W.cit||W.home.cc)===c?'selected':''}>${flagE(c)} ${n}</option>`).join('')}</select><label class="lab">Вероисповедание</label><div class="pchips" id="wrel">${RELS.map(([k,t])=>`<button data-rel="${k}" class="${(W.rel||'none')===k?'on':''}">${t}</button>`).join('')}</div>`;
 if(st==='flight')h=`<h2>Рейсы ✈️</h2><p class="hint">Необязательно, но тогда будет таймер до вылета и план дня. Время — местное, как в билете.</p>
  <label class="lab">Туда · номер рейса</label><input class="inp" id="fo_no" placeholder="Например, KC 917" value="${esc(W.out.no)}"><div class="row"><div><label class="lab">Вылет (${esc(W.home.name)})</label><input class="inp" type="datetime-local" id="fo_dep" value="${W.out.dep}"></div><div><label class="lab">Прилёт (${esc(W.dest?W.dest.name:'')})</label><input class="inp" type="datetime-local" id="fo_arr" value="${W.out.arr}"></div></div>
  <label class="lab">Обратно · номер рейса</label><input class="inp" id="fb_no" value="${esc(W.back.no)}"><div class="row"><div><label class="lab">Вылет (${esc(W.dest?W.dest.name:'')})</label><input class="inp" type="datetime-local" id="fb_dep" value="${W.back.dep}"></div><div><label class="lab">Прилёт (${esc(W.home.name)})</label><input class="inp" type="datetime-local" id="fb_arr" value="${W.back.arr}"></div></div>`;
 if(st==='ints')h=`<h2>${W.purpose==='biz'?'А в свободное время? ✨':'Что вам интересно? ✨'}</h2><p class="hint">Подберём места и советы. Можно выбрать несколько.</p><div class="pchips">${INTS.map(([k,t])=>`<button data-int="${k}" class="${W.ints.includes(k)?'on':''}">${t}</button>`).join('')}</div>`;
 $('#s-wiz').innerHTML=`<div class="wiz">${W.fromDocs&&WS===0?'<div class="li" style="background:#ebfbee"><b>✅ Заполнено по вашим документам</b><small>Проверьте каждый шаг и нажмите «Далее»</small></div>':''}<p class="j-step" aria-live="polite">Шаг ${WS+1} из <span id="j-step-total">${WSTEPS.length}</span></p><div class="prog" aria-hidden="true">${WSTEPS.map((_,i)=>`<i class="${i<=WS?'on':''}"></i>`).join('')}</div>${h}<div class="wnav"><button class="bk" data-wb>${WS?'← Назад':'✕ Отмена'}</button><button class="nx" data-wn>${WS===WSTEPS.length-1?'Создать путеводитель':'Далее →'}</button></div>${quickSetup&&WS===0?'<button class="act" style="margin-top:14px" data-go="wiz">Подробная настройка</button>':''}</div>`;
 bindWiz(st)}
function resBtn(r,on,ic){return `<button class="${on?'on':''}" data-r='${esc(JSON.stringify(r))}'><span>${ic||flagE(r.cc)}</span><div><b>${esc(r.name)}</b><small>${esc([r.admin,r.country].filter(Boolean).join(', '))}</small></div></button>`}
async function geo(q){const d=await J(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=ru&format=json`).catch(()=>({}));let R=(d.results||[]).map(r=>({name:r.name,admin:r.admin1||'',country:r.country||'',cc:r.country_code,lat:r.latitude,lng:r.longitude,tz:r.timezone,pop:r.population||0}));
 if(R.length<3){const n=await J(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=ru&addressdetails=1&q=${encodeURIComponent(q)}`).catch(()=>[]);n.filter(x=>/city|town|village|municipality|county|state|province|island|suburb|hamlet/.test(x.addresstype||'')).forEach(x=>{const A=x.address||{};const nm=x.name||q;if(!R.some(r=>r.name===nm&&r.cc===(A.country_code||'').toUpperCase()))R.push({name:nm,admin:A.state||A.province||'',country:A.country||'',cc:(A.country_code||'').toUpperCase(),lat:+x.lat,lng:+x.lon,tz:null,pop:x.addresstype==='city'?800000:0})})}
 return R.slice(0,7)}
async function fixTz(r){if(r.tz)return r;try{const f=await J(`https://api.open-meteo.com/v1/forecast?latitude=${r.lat}&longitude=${r.lng}&timezone=auto&forecast_days=1&daily=temperature_2m_max`);r.tz=f.timezone}catch(e){r.tz=Intl.DateTimeFormat().resolvedOptions().timeZone}return r}
function bindWiz(st){
 if(st==='dest'){
  const draft=W;
  const bindCity=(input,box,key)=>{
   let timer,revision=0;
   let confirmed=draft[key];
   const select=async city=>{
    const current=++revision;
    clearTimeout(timer);
    const selected=await fixTz({...city});
    if(!input.isConnected||W!==draft||revision!==current)return;
    if(key==='dest'&&(confirmed?.lat!==selected.lat||confirmed?.lng!==selected.lng))draft.hotel=null;
    confirmed=selected;
    draft[key]=selected;
    input.value=selected.name;
    box.innerHTML=resBtn(selected,true);
   };
   input.oninput=()=>{
    clearTimeout(timer);
    const current=++revision, query=input.value.trim();
    if(key==='dest')draft.dest=null;
    box.replaceChildren();
    if(query.length<2)return;
    box.innerHTML='<div class="spin" aria-label="Ищем город"></div>';
    timer=setTimeout(async()=>{
     const local=QUICK_CITIES.filter(city=>city.name.toLowerCase().startsWith(query.toLowerCase()));
     try{
      const results=local.length?local:await geo(query);
      if(!input.isConnected||W!==draft||revision!==current)return;
      box.innerHTML=results.length?results.map(city=>resBtn(city,false)).join(''):'<p class="foot">Город не найден. Проверьте написание или попробуйте английское название.</p>';
     }catch(e){
      if(input.isConnected&&W===draft&&revision===current)box.innerHTML='<p class="foot">Поиск города сейчас недоступен.</p>';
     }
    },350);
   };
   box.onclick=e=>{
    const button=e.target.closest('[data-r]');
    if(button)select(JSON.parse(button.dataset.r));
   };
   return select;
  };
  const chooseDestination=bindCity($('#wq'),$('#wres'),'dest');
  bindCity($('#whq'),$('#whres'),'home');
  $('.j-cities').onclick=e=>{
   const button=e.target.closest('[data-city]');
   if(button)chooseDestination(QUICK_CITIES[Number(button.dataset.city)]);
  };
 }
 if(st==='hotel'){$('#whfind').onclick=async()=>{const q=$('#whot').value.trim();if(!q)return toast('Впишите название отеля');const box=$('#whotres');box.innerHTML='<div class="spin"></div>';const d=W.dest;try{const vb=`${d.lng-.6},${d.lat+.6},${d.lng+.6},${d.lat-.6}`;let r=await J(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=ru&viewbox=${vb}&bounded=1&q=${encodeURIComponent(q)}`);if(!r.length)r=await J(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=ru&q=${encodeURIComponent(q+' '+d.name)}`);
   box.innerHTML=r.length?r.map(x=>`<button data-h='${esc(JSON.stringify({name:x.name||q,addr:x.display_name,lat:+x.lat,lng:+x.lon}))}'><span>🏨</span><div><b>${esc(x.name||q)}</b><small>${esc(x.display_name.split(',').slice(0,4).join(','))}</small></div></button>`).join(''):'<p class="foot">Не нашли. Можно продолжить — возьмём центр города.</p>';box.onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;W.hotel=JSON.parse(b.dataset.h);$('#whot').value=W.hotel.name;box.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}}catch(e){box.innerHTML='<p class="foot">Нет интернета</p>'}}}
 if(st==='people'){const box=$('#wpp');box.oninput=e=>{const i=e.target.dataset.pn;if(i!==undefined)W.people[+i].n=e.target.value};box.onchange=e=>{const i=e.target.dataset.pa;if(i!==undefined){W.people[+i].age=e.target.value;const a=e.target.value;if(a!=='a'&&['👨','👩','🧔'].includes(W.people[+i].e)){W.people[+i].e=a==='0'?'👶':'🧒';renderWiz()}}};
  box.onclick=e=>{const a=e.target.closest('[data-av]');if(a){const p=W.people[+a.dataset.av];p.e=AV[(AV.indexOf(p.e)+1)%AV.length];a.textContent=p.e}const d=e.target.closest('[data-pd]');if(d&&W.people.length>1){W.people.splice(+d.dataset.pd,1);renderWiz()}};$('#wadd').onclick=()=>{W.people.push({n:'',age:'6',e:'🧒'});renderWiz()};$('#wtitle').oninput=e=>W.title=e.target.value}
 if(st==='about'){if(!W.cit)W.cit=CITS.some(c=>c[0]===W.home.cc)?W.home.cc:'KZ';$('#wcit').onchange=e=>W.cit=e.target.value;$('#wrel').onclick=e=>{const b=e.target.closest('[data-rel]');if(!b)return;W.rel=b.dataset.rel;document.querySelectorAll('[data-rel]').forEach(x=>x.classList.toggle('on',x===b))}}
 if(st==='purpose')$('#wpur').onclick=e=>{const b=e.target.closest('[data-pur]');if(!b)return;const was=W.purpose;W.purpose=b.dataset.pur;if(W.purpose==='biz'&&was!=='biz'&&!W.fromDocs)W.ints=['food','culture'];document.querySelectorAll('[data-pur]').forEach(x=>x.classList.toggle('on',x===b));setSteps();$('#j-step-total').textContent=WSTEPS.length;$('.prog').innerHTML=WSTEPS.map((_,i)=>`<i class="${i<=WS?'on':''}"></i>`).join('')};
 if(st==='biz')$('#wbiz').onclick=e=>{const b=e.target.closest('[data-bizk]');if(!b)return;const k=b.dataset.bizk;W.biz=W.biz.includes(k)?W.biz.filter(x=>x!==k):[...W.biz,k];b.classList.toggle('on')};
 if(st==='ints')$('.pchips').onclick=e=>{const b=e.target.closest('[data-int]');if(!b)return;const k=b.dataset.int;W.ints=W.ints.includes(k)?W.ints.filter(x=>x!==k):[...W.ints,k];b.classList.toggle('on')};
}
function collectWiz(){const st=WSTEPS[WS];
 if(st==='purpose'&&!W.purpose){toast('Выберите цель поездки');return false}
 if(st==='biz'&&!W.biz.length){toast('Отметьте хотя бы одно направление');return false}
 if(st==='dest'&&!W.dest){toast('Выберите город из списка');return false}
 if(st==='dest'&&!W.dest.tz){toast('Секунду, определяем часовой пояс…');return false}
 if(st==='dest'&&$('#whq').value.trim()!==W.home.name){toast('Выберите город отправления из списка');return false}
 if(st==='dates'){W.from=$('#wfrom').value;W.to=$('#wto').value;if(!W.from||!W.to||W.to<W.from){toast('Укажите даты по порядку: заезд и выезд');return false}}
 if(st==='hotel'){const n=$('#whot').value.trim();if(!W.hotel||n!==W.hotel.name)W.hotel={name:n||'Отель',addr:'',lat:W.dest.lat,lng:W.dest.lng,approx:true};
  W.hotel.localAddress=$('#j-hotel-local').value.trim();
  W.hotel.checkIn=$('#j-hotel-check').value;
  W.hotel.landmark=$('#j-hotel-landmark').value.trim();
 }
 if(st==='people'){W.people.forEach((p,i)=>{if(!p.n.trim())p.n=p.age==='a'?(i===0?'Папа':i===1?'Мама':'Взрослый '+(i+1)):'Ребёнок '+(i+1)})}
 if(st==='flight'){W.out={no:$('#fo_no').value.trim(),dep:$('#fo_dep').value,arr:$('#fo_arr').value};W.back={no:$('#fb_no').value.trim(),dep:$('#fb_dep').value,arr:$('#fb_arr').value}}
 return true}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-wn]')){if(!collectWiz())return;if(WS<WSTEPS.length-1){WS++;renderWiz()}else finishWiz();return}
 if(e.target.closest('[data-wb]')){if(WS){collectWiz();WS--;renderWiz()}else returnFromSetup(setupOrigin);return}
 const g=e.target.closest('[data-go]');
 if(g){
  const action=g.dataset.go;
  if(action==='quick')newWiz(null,true);
  if(action==='wiz')newWiz(null,false,SCR==='wiz'?setupOrigin:SCR);
  if(action==='cab'){T=curTrip();renderCab();show('cab')}
  if(action==='land')showLanding();
  return;
 }
 const demo=e.target.closest('[data-demo]');
 if(demo){
  openCityDemo(demo.dataset.demo);
 }
});
function finishWiz(){if(!validRoom(W.room))W.room=newRoom();W.cit=W.cit||W.home.cc;const i=TRIPS.findIndex(t=>t.id===W.id);W.cache=null;if(i>=0)TRIPS[i]=W;else TRIPS.push(W);CUR=W.id;saveTrips();buildAnim()}
function buildAnim(){T=curTrip();relInit();applyTheme();const steps=['☀️ Узнаём погоду на ваши даты','🌊 Проверяем море','🗺️ Ищем места рядом с отелем','🎉 Смотрим праздники и события','💱 Считаем курс валют','🎨 Рисуем оформление под страну'];
 $('#s-build').innerHTML=`<div class="build"><div class="globe">🌍</div><h2 class="serif" style="font-size:28px;margin:16px 0 0">Собираем путеводитель<br>${esc(T.dest.name)} ${flagE(T.dest.cc)}</h2><div class="bsteps">${steps.map(s=>`<div>${s}</div>`).join('')}</div></div>`;show('build');
 const els=[...document.querySelectorAll('.bsteps div')];els.forEach((el,i)=>setTimeout(()=>el.classList.add('on'),400+i*450));
 Promise.race([navigator.onLine?loadAll().catch(()=>{}):Promise.resolve(),new Promise(r=>setTimeout(r,4500))]).then(()=>{if(SCR==='build')openGuide()})}
/* ---------- данные ---------- */
function tc(){T.cache=T.cache||{};return T.cache}
async function loadAll(){const trip=curTrip();if(!trip)return;const c=trip.cache ||= {};const d=trip.dest,h=trip.hotel||d;const jobs=[
 J(`https://api.open-meteo.com/v1/forecast?latitude=${d.lat}&longitude=${d.lng}&current=temperature_2m,weather_code,wind_speed_10m,is_day,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset&timezone=auto&forecast_days=16`).then(x=>{c.fc={t:Date.now(),d:x};if(T===trip)refreshCityCover()}),
 J(`https://marine-api.open-meteo.com/v1/marine?latitude=${h.lat}&longitude=${h.lng}&current=wave_height,sea_surface_temperature&daily=wave_height_max&timezone=auto&forecast_days=16`).then(x=>{c.marine=Number.isFinite(x.current?.sea_surface_temperature)?{t:Date.now(),d:x}:null;if(T===trip)refreshCityCover()}).catch(()=>{}),
 Promise.all([...new Set([T.from.slice(0,4),T.to.slice(0,4)])].map(y=>J(`https://date.nager.at/api/v3/PublicHolidays/${y}/${d.cc}`).catch(()=>[]))).then(a=>c.hol=a.flat()),
 (/^[\x00-\x7f]+$/.test(d.name)?Promise.resolve(c.enName=d.name):J(`https://ru.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=langlinks&lllang=en&titles=${encodeURIComponent(d.name)}`).then(x=>{const p=Object.values(x.query.pages)[0];const n=p.langlinks&&p.langlinks[0]['*'];if(!n)throw 0;c.enName=n.replace(/\s*\(.*\)$/,'').replace(/,.*$/,'')})).catch(()=>J(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${d.lat}&lon=${d.lng}&zoom=10&accept-language=en`).then(x=>{const A=x.address||{};c.enName=(A.city||A.town||A.municipality||A.state||d.name).replace(/\s+(Emirate|Province|Region|Governorate|Oblast|District)$/i,'')})).catch(()=>{c.enName=c.enName||d.name}),
 J(`https://open.er-api.com/v6/latest/${homeCur()}`).then(x=>c.rates={t:Date.now(),r:x.rates}).catch(()=>{}),
 wikiNear(d.lat,d.lng).then(x=>c.sights=x),
 cityWiki().catch(()=>{}),
 poolLoad().catch(()=>{}),nearLoad('food').catch(()=>{}),T.rel==='muslim'?nearLoad('halal').catch(()=>{}):0];
 if(daysUntil()>15){const y=+T.from.slice(0,4)-1;jobs.push(J(`https://archive-api.open-meteo.com/v1/archive?latitude=${d.lat}&longitude=${d.lng}&start_date=${y}${T.from.slice(4)}&end_date=${y}${T.to.slice(4)}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`).then(x=>c.arch=x).catch(()=>{}))}
 await Promise.allSettled(jobs);saveTrips();}
const CITNAME=cc=>(CITS.find(c=>c[0]===cc)||[0,cc])[1];
const HOMECUR={KZ:'KZT',RU:'RUB',UZ:'UZS',KG:'KGS',AZ:'AZN',BY:'BYN',UA:'UAH',TR:'TRY',US:'USD',AE:'AED',TH:'THB',GE:'GEL',AM:'AMD',TJ:'TJS',TM:'TMT',MN:'MNT',CN:'CNY',DE:'EUR',FR:'EUR',IT:'EUR',ES:'EUR',GB:'GBP'};
const homeCur=()=>HOMECUR[T.home.cc]||'USD';
const CURM=Object.fromEntries('AE:AED,AR:ARS,AM:AMD,AU:AUD,AT:EUR,AZ:AZN,BH:BHD,BY:BYN,BE:EUR,BR:BRL,BG:BGN,KH:KHR,CA:CAD,CL:CLP,CN:CNY,CO:COP,HR:EUR,CY:EUR,CZ:CZK,DK:DKK,DO:DOP,EG:EGP,EE:EUR,FI:EUR,FR:EUR,GE:GEL,DE:EUR,GR:EUR,HK:HKD,HU:HUF,IS:ISK,IN:INR,ID:IDR,IE:EUR,IL:ILS,IT:EUR,JP:JPY,JO:JOD,KZ:KZT,KE:KES,KR:KRW,KW:KWD,KG:KGS,LA:LAK,LV:EUR,LT:EUR,LU:EUR,MY:MYR,MV:MVR,MT:EUR,MX:MXN,MD:MDL,MN:MNT,ME:EUR,MA:MAD,NL:EUR,NZ:NZD,NO:NOK,OM:OMR,PK:PKR,PH:PHP,PL:PLN,PT:EUR,QA:QAR,RO:RON,RU:RUB,SA:SAR,RS:RSD,SC:SCR,SG:SGD,SK:EUR,SI:EUR,ZA:ZAR,ES:EUR,LK:LKR,SE:SEK,CH:CHF,TW:TWD,TJ:TJS,TZ:TZS,TH:THB,TN:TND,TR:TRY,TM:TMT,UA:UAH,GB:GBP,US:USD,UZ:UZS,VN:VND,CU:CUP,MU:MUR,BA:BAM,AL:ALL,MK:MKD,NP:NPR,MM:MMK,PE:PEN,EC:USD,CR:CRC,PA:PAB,JM:JMD,BS:BSD,ET:ETB,TZ:TZS'.split(',').map(x=>x.split(':')));
const LEFTDRIVE='GB IE MT CY IN PK LK NP BD TH MY SG ID BN JP HK MO AU NZ ZA KE TZ UG MU SC MV JM BS BB TT'.split(' ');
/* Справочник стран внутри сайта: внешняя служба закрыла бесплатный доступ. Столица | языки | телефонный код */
const COUNTRY_FACTS=Object.fromEntries(`AE|Абу-Даби|арабский|+971
AM|Ереван|армянский|+374
AZ|Баку|азербайджанский|+994
BY|Минск|белорусский, русский|+375
CN|Пекин|китайский|+86
CZ|Прага|чешский|+420
DE|Берлин|немецкий|+49
EG|Каир|арабский|+20
ES|Мадрид|испанский|+34
FR|Париж|французский|+33
GB|Лондон|английский|+44
GE|Тбилиси|грузинский|+995
GR|Афины|греческий|+30
ID|Джакарта|индонезийский|+62
IN|Нью-Дели|хинди, английский|+91
IT|Рим|итальянский|+39
JP|Токио|японский|+81
KG|Бишкек|киргизский, русский|+996
KR|Сеул|корейский|+82
KZ|Астана|казахский, русский|+7
MN|Улан-Батор|монгольский|+976
MV|Мале|мальдивский|+960
MY|Куала-Лумпур|малайский|+60
QA|Доха|арабский|+974
RU|Москва|русский|+7
SA|Эр-Рияд|арабский|+966
SG|Сингапур|английский, малайский, китайский, тамильский|+65
TH|Бангкок|тайский|+66
TJ|Душанбе|таджикский|+992
TM|Ашхабад|туркменский|+993
TR|Анкара|турецкий|+90
UA|Киев|украинский|+380
US|Вашингтон|английский|+1
UZ|Ташкент|узбекский|+998
VN|Ханой|вьетнамский|+84`.split('\n').map(row=>{const [cc,capital,languages,phone]=row.split('|');return [cc,{capital,languages,phone}]}));
const currencyName=code=>{try{return new Intl.DisplayNames(['ru'],{type:'currency'}).of(code)}catch(e){return ''}};
const destCur=()=>CURM[T.dest.cc]||Object.keys(T.cache?.country?.currencies||{})[0]||null;
const cName=cc=>{try{return new Intl.DisplayNames(['ru'],{type:'region'}).of(cc)}catch(e){return cc}};
async function wikiNear(lat,lng){const u=l=>`https://${l}.wikipedia.org/w/api.php?action=query&generator=geosearch&ggscoord=${lat}|${lng}&ggsradius=10000&ggslimit=50&prop=extracts|coordinates&exintro=1&explaintext=1&exsentences=2&exlimit=20&format=json&origin=*`;
 let d=await J(u('ru')).catch(()=>null);let pg=d&&d.query?Object.values(d.query.pages):[];if(pg.length<6){const e=await J(u('en')).catch(()=>null);if(e&&e.query)pg=pg.concat(Object.values(e.query.pages).map(p=>({...p,en:1})))}
 return pg.filter(p=>p.coordinates&&suggestedPlace(p.title)).map(p=>({t:p.title,x:(p.extract||'').slice(0,260),lat:p.coordinates[0].lat,lng:p.coordinates[0].lon,l:p.en?'en':'ru'})).sort((a,b)=>b.x.length-a.x.length).slice(0,50)}
function daysUntil(){const now=new Date();return Math.round((dObj(T.from)-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5)}
/* ---------- погода ---------- */
const WMO=c=>c===0?['☀️','ясно']:c<=2?['🌤️','малооблачно']:c===3?['☁️','облачно']:c<=48?['🌫️','туман']:c<=57?['🌦️','морось']:c<=67?['🌧️','дождь']:c<=77?['🌨️','снег']:c<=82?['🌧️','ливни']:c<=86?['🌨️','снегопад']:['⛈️','гроза'];
function fcDay(s){const f=tc().fc;if(!f)return null;const i=f.d.daily.time.indexOf(s);if(i<0)return null;const D=f.d.daily;return{c:D.weather_code[i],mx:Math.round(D.temperature_2m_max[i]),mn:Math.round(D.temperature_2m_min[i]),p:D.precipitation_probability_max[i],uv:D.uv_index_max[i]}}
function archDay(s){const a=tc().arch;if(!a||!a.daily)return null;const k=(+s.slice(0,4)-1)+s.slice(4);const i=a.daily.time.indexOf(k);if(i<0)return null;return{mx:Math.round(a.daily.temperature_2m_max[i]),mn:Math.round(a.daily.temperature_2m_min[i]),r:a.daily.precipitation_sum[i]}}
/* ---------- главная ---------- */
function tripState(){const now=Date.now(),tz=T.dest.tz,today=ymdTz(now,tz);const total=Math.round((dObj(T.to)-dObj(T.from))/864e5)+1;const od=T.out.dep&&zoned(T.out.dep,T.home.tz);
 if(today<T.from){const n=Math.round((dObj(T.from)-dObj(ymdTz(now,T.home.tz)))/864e5);return{k:'before',n,total,od}}if(today>T.to)return{k:'after',total};const day=Math.round((dObj(today)-dObj(T.from))/864e5)+1;return{k:'during',day,total,left:total-day}}
function unifiedToolGroups(){
 const G=[['Главное',[['today','☀️','Сегодня','#f59f00'],['myplan','🗓️','Мой план','#e8590c'],['plan','📋','Автопрограмма','#e8590c'],['flight','✈️','Перелёт','#1c7ed6'],['road','🧭','Дорога в отель','#d6336c'],['hotel','🏨','Отель','#5f3dc4'],['weather','🌤️','Погода','#f08c00'],['days','📅','Календарь','#d9480f'],['docs','📎','Документы','#0b7285'],['meetings','📅','Встречи и события','#d9480f'],['ideas','✦','Идеи и события','#0b7285']]],
 ['Вокруг',[['pretty','📸','Красивые места','#c2255c'],['favorites','♡','Избранное','#0b7285'],['tours','🚤','Туры','#0c8599'],['taxi','🚕','Такси','#fab005'],['trans','🗣️','Переводчик','#1098ad'],['phrases','💬','Фразы','#15aabf'],['rules','⚖️','Правила страны','#c92a2a']]],
 ['Семья',[['chat','💬','Чат семьи','#1c7ed6'],['fam','👨‍👩‍👧','Где наши','#ae3ec9'],['familyChoice','🗳️','Семейный выбор','#7048e8'],['album','📷','Фотоальбом','#e64980'],['memoryMap','📔','Дневник на карте','#f76707'],['diary','📔','Заметки поездки','#f76707'],['film','🎞️','Фильм поездки','#875535'],['card','💌','Открытка родным','#d6336c'],['roles','🧑‍🤝‍🧑','Роли','#2b8a3e'],['sun','🧴','Солнце и вода','#f59f00']]],
 ['Деньги',[['exp','💰','Расходы','#2b8a3e'],['budget','💼','Бюджет','#5c940d'],['money','💱','Курс','#2f9e44'],['prices','🏷️','Цены','#e67700'],['shop','🛍️','Tax Free и сувениры','#ae3ec9']]],
 ['Полезное',[['pack','🧳','Что взять','#d6336c'],['emb','🏛️','Посольство','#364fc7'],['notif','🔔','Напоминания','#f08c00'],['offline','⬇️','Готовность офлайн','#364fc7'],['eco','🪶','Лёгкий режим','#5c940d'],['facts','💡','О стране','#f59f00'],['print','🖨️','PDF','#495057'],['share','📲','Поделиться','#495057']]]];
 const pg=purposeGroup();if(pg&&G[0][0]!==pg[0])G.unshift(pg);return G;
}
function renderHome(){
 const scroll=$('#s-home').scrollTop;
 const trip=T, cover=cityCoverState(trip), nudge=cover.recommendation;
 const labels=placeLabels();
 const stage=journeyPhase(trip).stage;

 $('#s-home').innerHTML=`<div class="fc-home">
 <header class="fc-header"><img src="joliday-logo-light.webp" alt="JoliDay" class="fc-brand"></header>
 <div class="fc-title"><h1>${esc(trip.dest.name)}${trip.people.length>1?' с семьёй':''}</h1><p>${isDemo(trip)?'Идеи для вашего дня · демо':esc(trip.title||'Ваша поездка')}</p></div>
 ${familyCompactWeather(trip,cover)}
 <div class="fc-chips" role="group" aria-label="Быстрый подбор"><button data-discover="kids">${tripIcon('kids')} С детьми</button><button data-v="familyInside">Под крышей</button><button data-v="explore">Есть час</button></div>
 ${renderCityCover(trip,cover)}
 <div class="wrap">
 <section class="fc-mood"><h2>Выберите настроение</h2><div class="fc-mood-grid">${[['food','Поесть'],['sight','Гулять'],['kids','С детьми']].map(([key,label])=>`<button data-discover="${key}">${tripIcon(key)}<span>${label}</span></button>`).join('')}</div></section>
 ${unifiedFamilyCard(trip)}
 <button class="act pri fc-offline" data-v="offlineDownload">${tripIcon('offline')} Скачать для работы офлайн</button>
 <div class="fc-trip-actions"><button class="act pri" data-go="quick">${tripIcon('plus')} Новая поездка</button><button class="act" data-go="cab">${tripIcon('bag')} Мои поездки</button><button class="act" data-edit2>${tripIcon('diary')} Изменить поездку</button><button class="act" data-v="myplan">${tripIcon('plan')} Мой план</button></div>
 ${isDemo(T)?`<div class="j-demo-note"><span>Демонстрационная поездка · ${esc(trip.home.name)} → ${esc(trip.dest.name)}</span><button data-go="land">Выйти из примера →</button></div>
 <div class="od-home-entry"><button class="act" data-v="offlineDemo">${tripIcon('bag')} Офлайн-демо</button><button class="act" data-v="offlineFamily">${tripIcon('kids')} Где наши?</button></div>`:''}
 ${document.querySelector('meta[name="joliday-family"]')?'<a class="act pri" href="family.html">Семейная комната</a>':''}
 ${unifiedToday(trip)}
 ${journeyCard(trip)}
 ${nudge&&['rain','storm','snow','heat'].includes(cover.condition)?`<aside class="j-weather-nudge" data-weather="${cover.condition}"><span>${esc(nudge.text)}</span><button class="act" data-v="coverExplore">Поменять маршрут</button></aside>`:''}
 <div class="j-quick j-discover-quick" aria-label="Быстрый доступ">${[['hotel','Отель'],['unifiedMap','Карта'],['ideas','Идеи'],['more','Все инструменты']].map(([view,label])=>`<button data-v="${view}">${tripIcon(view)}<span>${label}</span></button>`).join('')}</div>
 <div class="j-home-language">${languageButton()}</div>
 <p class="foot">JoliDay · путеводитель для ${esc(T.people.map(x=>x.n).join(', '))}</p></div></div>`;
 bindCityCover(trip,cover);
 $('#s-home').scrollTop=scroll;
}
setInterval(()=>{if(!T)return;const a=$('#ck1'),b=$('#ck2');if(a)a.textContent=hm(Date.now(),T.dest.tz);if(b)b.textContent=hm(Date.now(),T.home.tz);setCityDials();refreshCityCover()},20000);
/* ---------- навигация ---------- */
function openGuide(){
 T=curTrip();
 if(RSSE&&RK?.id!==T?.room){RSSE.close();RSSE=null;onMsgCb=null}
 if(!T){showLanding();return}
 const trip=T;
 relInit();
 applyTheme();
 if(trip.room&&navigator.onLine)setTimeout(()=>{if(T===trip)sync()},1500);
 renderHome();
 TABOF='home';
 show('home');
 const forecast=trip.cache?.fc;
 if(navigator.onLine&&(!forecast||Date.now()-forecast.t>(ECO()?12:3)*3600e3||!trip.cache.city)){
  loadAll().then(()=>{if(SCR==='home'&&T===trip)renderHome()}).catch(()=>{});
 }
}
function page(title,html,tab){TABOF=tab||((TABOF==='more'&&SCR==='page')?'more':'home');$('#s-page').onclick=null;$('#s-page').innerHTML=`<div class="ph"><button class="bk" data-back aria-label="Назад">←</button><h2>${titleWithIcon(title)}</h2></div><div class="pg">${html}</div>`;show('page');history.pushState({p:1},'')}
addEventListener('popstate',()=>{if(SCR==='page'||SCR==='map'||SCR==='kids'||SCR==='cab'){if($('#kstage').classList.contains('on')){kClose();return}openGuide()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-back]');if(b){history.back();return}
 const v=e.target.closest('[data-v]');if(v){const name=v.dataset.v;if(Object.hasOwn(VIEWS,name)&&typeof VIEWS[name]==='function')VIEWS[name]();return}
 const t=e.target.closest('[data-tab]');if(t){const k=t.dataset.tab;if(k==='home')openGuide();else if(k==='map')openMap('');else if(k==='chat')VIEWS.chat();else if(k==='kids')openKids();else if(k==='plan')VIEWS.myplan();else if(k==='more')VIEWS.more();else{renderCab();show('cab')}}});

/* ---------- кнопки мест ---------- */
const gm=(lat,lng)=>`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
const gdir=(lat,lng,mode)=>`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=${mode||'driving'}`;
const gplace=o=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((o.local||o.n)?((o.local||o.n)+', '+(T.dest.name||'')):(o.lat+','+o.lng))}`;
const PL={};let PLN=0;
function pbtns(o){const k='p'+(PLN++);PL[k]=o;return `<div class="acts"><a class="act pri" href="${gdir(o.lat,o.lng,o.walk?'walking':'driving')}" target="_blank" rel="noopener">🧭 Маршрут</a><button class="act" data-show="${k}">🚕 Таксисту</button><a class="act" href="${gplace(o)}" target="_blank" rel="noopener">🗺️ Google Карты</a></div>${plannerSaveButton(o)}`}
document.addEventListener('click',e=>{const s=e.target.closest('[data-show]');if(s){const o=PL[s.dataset.show];showFull(`<div style="font-size:54px">📍</div><div class="big">${esc(o.local||o.n)}</div>${o.local&&o.local!==o.n?`<div class="ru">${esc(o.n)}</div>`:''}${o.addr?`<div class="ru">${esc(o.addr)}</div>`:''}<p class="ru">Покажите водителю или прохожему</p>`);return}});
const dist=(a,b,c,d)=>{const R=6371e3,r=x=>x*Math.PI/180;const x=Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const dTxt=m=>m<1000?Math.round(m/10)*10+' м':(m/1000).toFixed(1)+' км';
const walkT=m=>m<2500?`🚶 ${Math.max(1,Math.round(m*1.3/80))} мин`:`🚕 ~${Math.max(5,Math.round(m*1.4/400))} мин`;
const HB=()=>T.hotel&&!T.hotel.approx?T.hotel:{...T.dest,name:'центр города',approx:1};
/* ---------- рядом (OpenStreetMap) ---------- */
const NEAR={food:['🍽️','Кафе и рестораны','nwr["amenity"~"^(restaurant|cafe|fast_food)$"]',1500],halal:['☪️','Халяльная еда','nwr["diet:halal"~"yes|only"];nwr["cuisine"~"halal"]',6000],pharm:['💊','Аптеки','nwr["amenity"="pharmacy"]',3000],med:['🏥','Больницы и клиники','nwr["amenity"~"^(hospital|clinic|doctors)$"]',8000],shop:['🛒','Магазины','nwr["shop"~"^(supermarket|convenience|mall|grocery|department_store|clothes|shoes|electronics|gift|bakery|chemist)$"]',2000],money:['🏧','Банкоматы и обмен','nwr["amenity"~"^(atm|bank|bureau_de_change)$"]',2000],kids:['🛝','Для детей','nwr["leisure"~"^(playground|water_park)$"];nwr["tourism"~"^(theme_park|zoo|aquarium)$"]',8000],beach:['🏖️','Пляжи','nwr["natural"="beach"]',10000],sight:['📸','Смотровые и музеи','nwr["tourism"~"^(attraction|museum|viewpoint)$"]',8000],spa:['💆','Спа и массаж','nwr["leisure"="spa"];nwr["shop"="massage"];nwr["amenity"="spa"]',3000]};
async function nearLoad(k,origin){const c=tc();c.near=c.near||{};if(!origin&&c.near[k]&&Date.now()-c.near[k].t<7*864e5)return c.near[k].d;const h=origin||HB(),[,,f,r]=NEAR[k];const q=`[out:json][timeout:25];(${f.split(';').map(x=>x+`(around:${r},${h.lat},${h.lng});`).join('')});out center 150;`;
 const d=await OP(q);
 const L=d.elements.map(x=>{const t=x.tags||{},lat=x.lat||(x.center&&x.center.lat),lng=x.lon||(x.center&&x.center.lon);const n=t['name:ru']||t['name:en']||t.name;if(!n||!lat||k!=='worship'&&!suggestedPlace(n,t))return null;return{n,a:t.amenity||t.shop||'',local:t.name,lat,lng,m:dist(h.lat,h.lng,lat,lng),hrs:t.opening_hours||'',tel:t.phone||t['contact:phone']||'',cu:t.cuisine||'',web:t.website||t['contact:website']||'',wp:t.wikipedia||''}}).filter(Boolean).sort((a,b)=>a.m-b.m);
 const seen=new Set();const out=L.filter(x=>{const k2=x.n.toLowerCase();if(seen.has(k2))return false;seen.add(k2);return true}).slice(0,80);if(!origin){c.near[k]={t:Date.now(),d:out};saveTrips()}return out}
let nearK='food';
function nearView(k){nearK=k||nearK;if(!NEAR[nearK])nearK='food';const h=HB();page('📍 Рядом с отелем',`<div class="chiprow">${Object.entries(NEAR).map(([kk,v])=>`<button data-nk="${kk}" class="${kk===nearK?'on':''}">${v[0]} ${v[1]}</button>`).join('')}</div><a class="act pri" style="width:100%;margin-bottom:10px" href="https://www.google.com/maps/search/${encodeURIComponent(gTerm(nearK))}/@${h.lat},${h.lng},15z" target="_blank">🗺️ ${NEAR[nearK][1]} — все в Google Картах</a>${h.approx?'<p class="foot">Отель не найден на карте — считаем от центра города. Поменять можно в «Кабинете».</p>':''}<div id="nearlist"><div class="spin"></div></div><p class="foot">Данные OpenStreetMap — часы работы уточняйте на месте.</p>`);
 nearLoad(nearK).then(L=>{const el=$('#nearlist');if(!el)return;el.innerHTML=L.length?L.map(x=>`<div class="li"><b>${esc(x.n)}</b><small>${dTxt(x.m)} · ${walkT(x.m)}${x.cu?' · '+esc(x.cu.replace(/_/g,' ').replace(/;/g,', ')):''}</small>${x.hrs?`<small>🕒 ${esc(x.hrs)}</small>`:''}${x.tel?x.tel.split(/[;,]/).slice(0,2).map(t=>`<small>📞 <a href="tel:${esc(t.replace(/[^\d+]/g,''))}">${esc(t.trim())}</a></small>`).join(''):''}${pbtns({...x,walk:x.m<2500,e:NEAR[nearK][0]})}${['food','halal','home','culture','museum','kids','sight','spa','night','beach','mall'].includes(nearK)?bookBtns({...x,k:nearK==='food'||nearK==='halal'||nearK==='home'?'food':nearK}):''}</div>`).join(''):'<div class="empty">Рядом ничего не нашлось 🤷</div>'}).catch(()=>{const el=$('#nearlist');if(el)el.innerHTML='<div class="empty">Нужен интернет, чтобы найти места. Потом они сохранятся.</div>'})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-nk]');if(b){nearK=b.dataset.nk;history.back();setTimeout(()=>nearView(),60)}});
/* ---------- все разделы ---------- */
const VIEWS={
 near:()=>nearView('food'),
 road(){const h=T.hotel;if(!h||!h.lat){toast('Отель не указан');return}window.open(gdir(h.lat,h.lng),'_blank')},
 weather(){const c=tc(),f=c.fc;let h='';const days=[];for(let s=T.from;s<=T.to;s=addD(s,1))days.push(s);
  if(f){const D=f.d.daily;h+=`<div class="sec">Ближайшие дни</div>`+D.time.map((s,i)=>{const w=WMO(D.weather_code[i]);const inT=s>=T.from&&s<=T.to;return `<div class="li" style="${inT?'outline:2px solid var(--c1)':''}"><div style="display:flex;align-items:center;gap:12px"><span class="j-day-weather">${weatherArt(weatherKind(D.weather_code[i]))}</span><div style="flex:1"><b>${WDF[dObj(s).getDay()]}, ${fmtD(s)}${inT?' · 🧳':''}</b><small>${w[1]} · ${Math.round(D.temperature_2m_max[i])}° / ${Math.round(D.temperature_2m_min[i])}° · дождь ${D.precipitation_probability_max[i]??0}% · УФ ${Math.round(D.uv_index_max[i]||0)}</small></div></div></div>`}).join('')}
  if(c.arch&&c.arch.daily)h=`<div class="li"><b>📊 Как было в эти дни в прошлом году</b><p>Точный прогноз появится за 2 недели до поездки.</p></div>`+days.map(s=>{const a=archDay(s);return a?`<div class="li"><b>${fmtD(s)}</b><small>${a.mx}° / ${a.mn}° · осадки ${a.r} мм</small></div>`:''}).join('')+h;
  if(c.marine){const M=c.marine.d?.current||{},temp=M.sea_surface_temperature,wave=M.wave_height;h=`<div class="card"><b>🌊 Морские данные (прогноз)</b><p style="margin:6px 0 0;font-weight:700">Вода ${Number.isFinite(temp)?Math.round(temp)+'°':'нет данных'} · волна ${Number.isFinite(wave)&&wave>=0?wave+' м':'нет данных'}</p>${Number.isFinite(wave)&&wave>=1.5?'<p class="foot">Прогнозируются высокие волны.</p>':''}<p class="foot">Высота волн не подтверждает безопасность купания: возможны опасные течения и другие риски даже при небольших волнах. Проверяйте официальные местные предупреждения, пляжные флаги и указания спасателей. При запрете или сомнениях не входите в воду.</p></div>`+h}
  page('☀️ Погода',h||'<div class="empty">Нужен интернет</div>')},
 sights(){const S=[...cityHighlights(T).map(x=>({t:x.n,x:x.x,lat:x.lat,lng:x.lng,guide:true})),...(tc().sights||[]).filter(x=>suggestedPlace(x.t))];page('🏛️ Интересные места',S.length?S.map(x=>{const m=dist(T.dest.lat,T.dest.lng,x.lat,x.lng);return `<div class="li"><div class="sight"><div><b>${esc(x.t)}</b><small>${dTxt(m)} от центра</small><p>${esc(x.x)}</p></div></div>${pbtns({n:x.t,lat:x.lat,lng:x.lng,e:'🏛️'})}${x.guide?'':`<a class="act" style="width:100%;margin-top:6px" href="https://${x.l==='en'?'en':'ru'}.wikipedia.org/wiki/${encodeURIComponent(x.t)}" target="_blank">📖 Подробнее в Википедии</a>`}</div>`}).join('')+'<p class="foot">Описания — Википедия.</p>':'<div class="empty">Места появятся, когда будет интернет</div>')},
 days(sel){const tz=T.dest.tz,today=ymdTz(Date.now(),tz);const days=[];for(let s=T.from;s<=T.to;s=addD(s,1))days.push(s);sel=sel||(days.includes(today)?today:days[0]);const hol=tc().hol||[];
  const H=s=>hol.filter(x=>x.date===s);const f=fcDay(sel),a=archDay(sel),i=days.indexOf(sel),wd=dObj(sel).getDay();
  let ev=[];H(sel).forEach(x=>ev.push(['🎉','Праздник: '+x.localName,(x.name!==x.localName?x.name+'. ':'')+'Возможны закрытые банки и госучреждения, больше людей в центре.']));
  if(i===0)ev.push(['🛬','Заселение','Обычно заселение с 14:00. Сумки можно оставить на ресепшене и идти гулять.']);if(i===days.length-1)ev.push(['🧳','Выезд','Расчётный час обычно 12:00. Проверьте сейф и зарядки.']);
  if(T.out.arr&&T.out.arr.slice(0,10)===sel)ev.push(['✈️','Прилёт '+(T.out.no||''),'Посадка в '+T.out.arr.slice(11)+' по местному времени.']);if(T.back.dep&&T.back.dep.slice(0,10)===sel)ev.push(['✈️','Вылет домой '+(T.back.no||''),'Вылет в '+T.back.dep.slice(11)+'. Регистрация обычно закрывается за 40–60 минут.']);
  if(wd===5||wd===6)ev.push(['🛍️','Выходные','Рынки и торговые центры многолюднее — популярные места лучше утром.']);if(f&&f.p>=60)ev.push(['☔','Возможен дождь '+f.p+'%','Хороший день для музеев, торговых центров и аквариума.']);if(f&&f.uv>=8)ev.push(['🧴','Сильное солнце · УФ '+Math.round(f.uv),'Крем SPF 50, панамки детям, с 11 до 15 лучше в тени.']);
  page('📅 Календарь поездки',`<div class="days">${days.map(s=>{const w=fcDay(s);return `<button class="day ${s===sel?'on':''} ${s===today?'today':''}" data-day="${s}"><small>${WD[dObj(s).getDay()]}</small><b>${dObj(s).getDate()}</b><i>${w?weatherArt(weatherKind(w.c)):''}</i>${H(s).length?'<em></em>':''}</button>`}).join('')}</div>
  <div class="card" style="margin-top:12px"><b class="serif" style="font-size:20px">День ${i+1} · ${fmtD(sel)}, ${WDF[wd]}</b>${f?`<p style="margin:6px 0 0;font-weight:700">${WMO(f.c)[0]} ${WMO(f.c)[1]} · ${f.mx}° / ${f.mn}° · дождь ${f.p??0}%</p>`:a?`<p style="margin:6px 0 0;font-weight:700;color:var(--mut)">В прошлом году: ${a.mx}° / ${a.mn}°</p>`:''}</div>
  ${ev.map(x=>`<div class="li"><b>${x[0]} ${esc(x[1])}</b><p>${esc(x[2])}</p></div>`).join('')||'<div class="li"><b>🌿 Свободный день</b><p>Посмотрите «Места» и «Рядом с отелем» — там идеи на сегодня.</p></div>'}
  <div class="acts2"><button class="act" data-v="sights">🏛️ Идеи: места</button><button class="act" data-v="near">📍 Что рядом</button></div>`,'days')},
 flight(){const o=T.out,b=T.back;if(!o.dep&&!b.dep){page('✈️ Рейс','<div class="empty">Рейсы не указаны.<br><br><button class="act pri" data-edit>✏️ Добавить рейсы</button></div>');return}
  const ms=[];if(o.dep){const t=zoned(o.dep,T.home.tz);ms.push([t-3*3600e3,'Обычно открывается регистрация'],[t-50*6e4,'Обычно закрывается регистрация'],[t,'Вылет '+o.no])}if(o.arr)ms.push([zoned(o.arr,T.dest.tz),'Прилёт в '+T.dest.name]);if(b.dep){const t=zoned(b.dep,T.dest.tz);ms.push([t-3*3600e3,'Регистрация домой (обычно)'],[t-50*6e4,'Конец регистрации (обычно)'],[t,'Вылет домой '+b.no])}if(b.arr)ms.push([zoned(b.arr,T.home.tz),'Дома!']);
  const nx=ms.sort((x,y)=>x[0]-y[0]).find(x=>x[0]>Date.now());const cd=ms2=>{const m=Math.floor(ms2/6e4),d=Math.floor(m/1440),h=Math.floor(m%1440/60);return (d?d+' д ':'')+(d||h?h+' ч ':'')+m%60+' мин'};
  const tk=(f,a,bz,an,bn,nm)=>f.dep?`<div class="tkt"><b>${nm} ${esc(f.no)}</b><div class="r"><div><small>${esc(an)}</small><br><b>${f.dep.slice(11)}</b><br><small>${fmtD(f.dep.slice(0,10))}</small></div><div style="font-size:26px">✈️</div><div style="text-align:right"><small>${esc(bn)}</small><br><b>${f.arr?f.arr.slice(11):'—'}</b><br><small>${f.arr?fmtD(f.arr.slice(0,10)):''}</small></div></div></div>`:'';
  page('✈️ Рейс',`${nx?`<div class="nextcd"><small>Следующее: ${esc(nx[1])}</small><b>${cd(nx[0]-Date.now())}</b><small>${hm(nx[0],T.home.tz)} ${esc(T.home.name)} · ${hm(nx[0],T.dest.tz)} ${esc(T.dest.name)}</small></div>`:''}
  ${tk(o,0,0,T.home.name,T.dest.name,'Туда')}${tk(b,0,0,T.dest.name,T.home.name,'Обратно')}
  <div class="li"><b>🕒 Когда выезжать в аэропорт</b><p>На международный рейс приезжайте за 3 часа: регистрация обычно открывается за 3 часа и закрывается за 40–60 минут. Точное время — в билете.</p></div>
  ${PK()&&PK().entry?`<a class="act pri" style="width:100%" href="${PK().entry[1]}" target="_blank">📝 ${esc(PK().entry[0])}</a>`:`<a class="act" style="width:100%" href="https://www.google.com/search?q=${encodeURIComponent('правила въезда '+T.dest.country+' для граждан '+(T.home.country||''))}" target="_blank">🛂 Проверить правила въезда</a>`}
  <div class="sec">Чек‑лист перед вылетом</div>${ckl('fly',['🛂 Загранпаспорта всех, включая детей','🎫 Билеты и ваучер — скриншоты в телефоне','🩺 Страховка','💵 Наличные и карты','🔋 Пауэрбанк — только в ручную кладь','💊 Лекарства — в ручную кладь','🍼 Перекус и вода для детей','📲 JoliDay на экране «Домой»'])}`)},
 money(){const c=tc(),hc=homeCur(),dc=destCur();const r=c.rates&&dc?c.rates.r[dc]:null;
  page('💱 Деньги',dc?`<div class="card"><b>Валюта: ${dc}${' · '+esc(currencyName(dc))}</b>${r?`<p style="margin:6px 0 0;font-weight:700">1 ${hc} = ${r<.01?r.toFixed(5):r.toFixed(r<1?4:2)} ${dc} · 1 ${dc} = ${(1/r).toFixed(1/r<1?3:1)} ${hc}</p>
  <label class="lab">Сколько ${dc}?</label><input class="inp" id="mx" type="number" inputmode="decimal" placeholder="Например, 1000"><p id="mres" style="font-size:26px;font-weight:800;margin:10px 2px"></p>
  <div class="li">${[100,500,1000,5000].map(v=>`<div style="display:flex;justify-content:space-between;padding:4px 0"><b>${v.toLocaleString('ru')} ${dc}</b><span>${Math.round(v/r).toLocaleString('ru')} ${hc}</span></div>`).join('')}</div>`:'<p>Курс появится с интернетом</p>'}</div>
  <div class="li"><b>💡 Советы</b><p>Снимайте местную валюту в банкоматах банков, а не в аэропорту. Карточкой платите в местной валюте — откажитесь от «конвертации» на терминале. ${PK()?esc(PK().apps):''}</p></div><p class="foot">Курс: open.er-api.com, обновлён ${c.rates?new Date(c.rates.t).toLocaleString('ru'):'—'}</p>`:'<div class="empty">Нужен интернет</div>');
  const x=$('#mx');if(x&&r)x.oninput=()=>{$('#mres').textContent=x.value?`≈ ${Math.round(x.value/r).toLocaleString('ru')} ${hc}`:''}},
 phrases(){
  const country=PK(), list=country?country.ph:GEN_PH, lang=country?country.lang:'en-US';
  page('Разговорник',`<div class="j-page-intro"><h3>Фразы для поездки</h3><p>${country?'Откройте фразу, чтобы прослушать её или показать собеседнику.':'Для этого направления открыт английский разговорник.'}</p></div>
   <div class="j-phrases">${list.map((phrase,i)=>`<button class="li j-phrase" data-ph="${i}"><span><small>${esc(phrase[0])}</small><b class="notranslate" lang="${esc(lang)}" dir="auto">${esc(phrase[1])}</b></span><span aria-hidden="true">↗</span></button>`).join('')}</div>`);
  $('#s-page').onclick=e=>{
   const selected=e.target.closest('[data-ph]');
   if(!selected)return;
   const [meaning, text, pronunciation]=list[Number(selected.dataset.ph)];
   showFull(`<div class="j-phrase-dialog">
    <p class="j-eyebrow">Разговорник</p>
    <div class="big notranslate" id="dialog-title" lang="${esc(lang)}" dir="auto">${esc(text)}</div>
    <div class="ru">${esc(meaning)}</div>
    <div class="ru notranslate">${esc(pronunciation)}</div>
    <div class="acts2"><button class="act pri" id="jp-play">Послушать</button><button class="act" id="jp-slow">Медленно</button></div>
    <details><summary>Выбрать голос</summary><select class="inp" id="jp-voice" aria-label="Голос озвучки"></select></details>
    <p class="foot" id="jp-state" role="status"></p></div>`);
   const voice=$('#jp-voice'), state=$('#jp-state');
   travelSpeech.voicePicker(voice,lang);
   const play=slow=>travelSpeech.speak(text,lang,value=>state.textContent=value,{slow,voiceURI:voice.value});
   $('#jp-play').onclick=()=>play(false);
   $('#jp-slow').onclick=()=>play(true);
   play(false);
  };
 },
 sos(){page('🆘 Экстренная помощь',`${emergNumbersHTML()}
  ${T.op?`<a class="li" style="display:flex;justify-content:space-between;align-items:center;text-decoration:none;color:inherit" href="tel:${T.op.tel.replace(/[^\d+]/g,'')}"><b>🧳 ${esc(T.op.name)}</b><span style="font-weight:800;color:#1c7ed6">📞 ${esc(T.op.tel)}</span></a>`:''}<button class="bigbtn" style="background:#e03131;color:#fff;margin:6px 0 10px" data-sossend>🆘 Отправить SOS семье с моим местом</button><button class="act pri" style="width:100%;margin-top:6px" data-v="hotel">🏨 Адрес отеля — показать таксисту</button><button class="act" style="width:100%;margin-top:8px" data-v="emb">🏛️ Посольство и консульство ${flagE(T.cit||T.home.cc)}</button>
    <div class="acts2"><button class="act" data-nv="med">🏥 Больницы</button><button class="act" data-nv="pharm">💊 Аптеки</button><button class="act" data-nv="police">👮 Полиция</button><button class="act" data-nv="fire">🚒 Пожарные</button></div>
  <p class="foot">JoliDay не является экстренной службой. Семейный SOS не заменяет обращение за экстренной помощью.</p>`)},
 hotel(){const h=T.hotel||{name:'Отель не указан'};page('🏨 Наш отель',`<div class="card"><b class="serif" style="font-size:22px">${esc(h.name)}</b><p style="margin:6px 0 0;color:var(--mut);font-weight:600">${esc(h.addr||'')}</p>${isDemo(T)&&publicWebsite(h.web)?`<a class="act" href="${esc(publicWebsite(h.web))}" target="_blank" rel="noopener noreferrer">Об отеле ↗</a>`:''}</div>
  ${h.lat?pbtns({n:h.name,local:h.name,addr:h.addr,lat:h.lat,lng:h.lng,e:'🏨'}):''}
  <button class="act pri" style="width:100%;margin-top:10px" data-hfull>Покажи водителю</button>
  <a class="act" style="width:100%;margin-top:8px" href="${h.lat?gdir(h.lat,h.lng):'#'}" target="_blank">🧭 Дорога в отель (Google Карты)</a>`)},
 facts(){const f=COUNTRY_FACTS[T.dest.cc],p=PK();const cur=destCur();page('💡 О стране',`<div class="card"><b class="serif" style="font-size:22px">${flagE(T.dest.cc)} ${esc(cName(T.dest.cc))}</b><p style="margin:8px 0 0;line-height:1.7;font-weight:600">${f?`🏛️ Столица: ${esc(f.capital)}<br>🗣️ Языки: ${esc(f.languages)}<br>`:''}💱 Валюта: ${cur?esc(currencyName(cur))+' · '+cur:'—'}<br>🚗 Движение: ${LEFTDRIVE.includes(T.dest.cc)?'левостороннее — смотрите направо!':'правостороннее'}${f?`<br>📞 Код страны: ${f.phone}`:''}<br>🕒 Часовой пояс: ${esc(T.dest.tz)}</p></div>
  ${p?`<div class="sec">Правила и советы</div>${p.tips.map(t=>`<div class="li"><p style="margin:0">✅ ${esc(t)}</p></div>`).join('')}<div class="li"><p style="margin:0">🚕 ${esc(p.apps)}</p></div><div class="sec">Интересные факты</div>${p.facts.map(t=>`<div class="li"><p style="margin:0">💡 ${esc(t)}</p></div>`).join('')}`:''}<div id="wsum"></div>`);
  {const n=cName(T.dest.cc);J('https://ru.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(n)).then(w=>{const el=$('#wsum');if(el&&w.extract)el.innerHTML=`<div class="sec">Из Википедии</div><div class="li"><p style="margin:0">${esc(w.extract)}</p><a href="https://ru.wikipedia.org/wiki/${encodeURIComponent(w.title||n)}" target="_blank" rel="noopener noreferrer">Источник ↗</a></div>`}).catch(()=>{})}},
 share(){if(!validRoom(T.room)){T.room=newRoom();TRIPS[TRIPS.findIndex(t=>t.id===T.id)]=T;saveTrips()}let L;try{L=shareLink(T)}catch{toast('Проверьте даты, город и участников поездки перед отправкой.');return}page('📲 Поделиться с семьёй',`<div class="card"><p style="margin:0;font-weight:600;line-height:1.5">Отправьте ссылку только людям из вашей поездки. Она даёт доступ к данным путеводителя и семейной комнате.</p></div>
  <button class="act pri" style="width:100%" id="shb">📤 Отправить ссылку</button><button class="act" style="width:100%;margin-top:8px" id="shc">📋 Скопировать</button>
  <div class="sec">Как сделать приложением</div><div class="li"><p style="margin:0"><b>iPhone:</b> Safari → кнопка «Поделиться» → «На экран Домой».<br><b>Android:</b> Chrome → ⋮ → «Добавить на главный экран».</p></div>
  <button class="act" style="width:100%;margin-top:8px" id="shoff">⬇️ Сохранить всё для офлайна</button>`);
  $('#shb').onclick=()=>{if(navigator.share)navigator.share({title:'JoliDay · '+T.dest.name,text:'Наш путеводитель по поездке',url:L}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(L);toast('Ссылка скопирована')}};$('#shc').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(L).then(()=>toast('Ссылка скопирована'))};
  $('#shoff').onclick=()=>VIEWS.offline()}};
document.addEventListener('click',e=>{const d=e.target.closest('[data-day]');if(d){history.back();setTimeout(()=>VIEWS.days(d.dataset.day),60);return}
 const n=e.target.closest('[data-nv]');if(n){history.back();setTimeout(()=>nearView(n.dataset.nv),60);return}
 if(e.target.closest('[data-hfull]')){guestDriverCard();return}
 if(e.target.closest('[data-edit]')){newWiz(T);WS=5;renderWiz()}});
function ckl(key,L){const ck=LS.get('ck_'+T.id+key,{});return `<div class="cklist">${L.map((t,i)=>`<label><input type="checkbox" data-ck="${key}|${i}" ${ck[i]?'checked':''}><span>${esc(t)}</span></label>`).join('')}</div>`}
document.addEventListener('change',e=>{const c=e.target.closest('[data-ck]');if(!c)return;const[k,i]=c.dataset.ck.split('|');const o=LS.get('ck_'+T.id+k,{});o[i]=c.checked;LS.set('ck_'+T.id+k,o)});
/* ---------- карта (Google) ---------- */
const GTERM={food:'restaurants',halal:'halal food',pharm:'pharmacy',med:'hospital',shop:'supermarket',money:'ATM',kids:'playground',beach:'beach',sight:'tourist attractions',spa:'spa massage',fuel:'gas station',police:'police',fire:'fire station',culture:'theatre',museum:'museum',night:'bar',mall:'shopping mall',worship:'',home:''};
function gTerm(k){if(k==='worship')return({muslim:'mosque',christian:'church',jewish:'synagogue',buddhist:'buddhist temple',hindu:'hindu temple'})[T.rel]||'place of worship';if(k==='home')return ({KZ:'kazakh restaurant',RU:'russian restaurant',UZ:'uzbek restaurant',KG:'kyrgyz restaurant',AZ:'azerbaijani restaurant',TR:'turkish restaurant',GE:'georgian restaurant',AM:'armenian restaurant',IN:'indian restaurant',CN:'chinese restaurant'})[T.cit||T.home.cc]||'restaurant';return GTERM[k]||k}
function openMap(category='', staying=false){
 TABOF='map';if(!staying){show('map');history.pushState({p:1},'')}
 const trip=T,hotel=HB(),area=offlineArea(trip),map=$('#map');
 $('#mapcats').innerHTML=`<button data-mk="" aria-pressed="${!category}" class="${!category?'on':''}">🏨 Отель</button>`+Object.entries(NEAR).map(([key,value])=>`<button data-mk="${key}" aria-pressed="${key===category}" class="${key===category?'on':''}">${value[0]} ${value[1]}</button>`).join('');
 const query=encodeURIComponent(category?gTerm(category)+' near '+hotel.lat+','+hotel.lng:hotel.lat+','+hotel.lng);
 const showGoogle=()=>{map.innerHTML=`<iframe title="Google Карты · ${esc(category?NEAR[category]?.[1]||gTerm(category):hotel.name)}" src="https://maps.google.com/maps?q=${query}&z=${category?14:15}&hl=ru&output=embed" style="border:0;width:100%;height:100%" loading="lazy" allowfullscreen referrerpolicy="no-referrer"></iframe>`};
 let updateMarkers;
 if(area){
  map.innerHTML=`<section class="od-geo-panel"><div class="od-geo-head"><b>${esc(trip.dest.name)} · район отеля</b><button class="act" data-v="offlineMap">Карта домой</button></div><div class="od-street-map" id="j-main-offline-map" role="group" aria-label="Карта района отеля"></div><div class="od-geo-details" id="j-main-pin" aria-live="polite"></div></section>`;
  const street=$('#j-main-offline-map'),detail=$('#j-main-pin');
  updateMarkers=places=>{
   const points=[{...hotel,kind:'home'},...places].filter(point=>onOfflineMap(area,point));
   const select=index=>{
    chooseOfflineMapPin(street,index);
    const point=points[index];
    detail.innerHTML=`<strong>${esc(point.name)}</strong><span>${esc(point.addr||point.address||(index?'':'Улицы сохранены на этом телефоне.'))}</span>`;
   };
   renderOfflineStreetMap(street,area,points,{select,labels:false});select(0);
   if(category&&places.length&&!points.slice(1).length)detail.insertAdjacentHTML('beforeend','<span>Найденные места находятся за пределами карты района. Они перечислены ниже.</span>');
  };
 }else if(!navigator.onLine){
  map.innerHTML='<div class="empty">Улицы для этой поездки загружаются через интернет. Сохранённые места доступны ниже.</div>';
 }else if(ECO()&&!openMap.ok){
  map.innerHTML='<button class="bigbtn" style="height:100%;background:#fff" id="j-map-load">Загрузить карту</button>';
  $('#j-map-load').onclick=()=>{openMap.ok=true;showGoogle()};
 }else showGoogle();
 $('#mapgo').innerHTML=`<a class="act pri" href="${category?`https://www.google.com/maps/search/${encodeURIComponent(gTerm(category))}/@${hotel.lat},${hotel.lng},15z`:gdir(hotel.lat,hotel.lng)}" target="_blank" rel="noopener noreferrer">${category?'Открыть в Google Картах':'Дорога в отель'}</a><a class="act" href="https://www.google.com/maps/search/?api=1&query=${hotel.lat},${hotel.lng}" target="_blank" rel="noopener noreferrer">Отель в Google Картах</a>`;
 showMapPlaces(category,updateMarkers);
}
document.addEventListener('click',event=>{const button=event.target.closest('[data-mk]');if(button)openMap(button.dataset.mk||'',true)});
/* ---------- дети ---------- */
function openKids(){TABOF='kids';const kids=T.people.filter(p=>p.age!=='a');const Z=[['🎨','Раскраска','#ff8fb1',kColor],['🃏','Найди пару','#7fb8ff',()=>kMemory()],['🫧','Лопни пузыри','#7fd6e8',kBubbles],...GAMES];
 $('#s-kids').innerHTML=`<div class="ph"><h2>${titleWithIcon('🧸 Для детей')}</h2></div><div class="pg"><p class="foot" style="margin-top:0">${kids.length?esc(kids.map(k=>k.e+' '+k.n).join(', '))+' — ':''}${Z.length} игр, работают без интернета.</p><div class="ktiles">${Z.map(([e,t,c],i)=>`<button class="ktile" data-kg="${i}" style="--c:${c}"><span>${tripIcon(['photo','tools','kids'][i%3])}</span><b>${t}</b></button>`).join('')}</div></div>`;show('kids');history.pushState({p:1},'');
 $('#s-kids').onclick=e=>{const b=e.target.closest('[data-kg]');if(!b)return;beep(700,.06);sayKid(Z[+b.dataset.kg][1]);Z[+b.dataset.kg][3]()}}
/* ---------- кабинет ---------- */
function renderCab(){TABOF='cab';$('#s-cab').innerHTML=`<div class="ph"><button class="bk" data-go="land" aria-label="На стартовую страницу">←</button><h2>Мои поездки</h2></div><div class="pg"><button class="act pri fc-new-trip" data-go="quick">${tripIcon('plus')} Создать поездку</button>${TRIPS.map(t=>`<div class="trip ${t.id===CUR?'on':''}"><span class="f">${flagE(t.dest.cc)}</span><div style="flex:1;min-width:0"><b>${esc(t.title||t.dest.name)}</b><small>${fmtD(t.from)} — ${fmtD(t.to)} · ${t.people.length} чел.</small></div><button class="act" data-open="${t.id}">Открыть</button></div>`).join('')}
 ${T?`<div class="acts2" style="margin-top:12px"><button class="act" data-edit2>✏️ Изменить поездку</button><button class="act" data-del>🗑️ Удалить</button></div>`:''}
 <button class="act pri" style="width:100%;margin-top:10px" data-go="quick">＋ Новая поездка</button><button class="act" style="width:100%;margin-top:8px" data-up>📎 Новая поездка из билета и ваучера</button><a class="act" style="width:100%;margin-top:8px" href="vault.html">Хранилище паспортов</a><div class="j-home-language">${languageButton()}</div><p class="foot">Поездки хранятся только на этом телефоне. Чтобы открыть на другом — «Поделиться» и отправить ссылку себе.</p></div>`}
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){CUR=o.dataset.open;saveTrips();openGuide();return}
 if(e.target.closest('[data-edit2]')){newWiz(T);return}
 if(e.target.closest('[data-del]')&&T){
  const trip=T;
  confirmLocal('Удалить поездку?',trip.title||trip.dest.name,()=>{
   TRIPS=TRIPS.filter(t=>t.id!==trip.id);
   CUR=TRIPS[0]?.id||null;
   saveTrips();
   if(curTrip())openGuide();
   else{T=null;showLanding()}
  });
 }
});
/* ---------- пример ---------- */
const isRetiredDemo=trip=>retiredDemos.includes(trip.id);
function isDemo(trip){return isRetiredDemo(trip)||cityGuides.some(city=>city.id===trip.id)}
function rollingDemo(trip){
 const today=ymdTz(Date.now(),trip.dest.tz);
 const shift=Math.round((dObj(addD(today,7))-dObj(trip.from))/864e5);
 const date=value=>value?addD(value.slice(0,10),shift)+value.slice(10):'';
 return {...trip,from:date(trip.from),to:date(trip.to),
  out:{...trip.out,dep:date(trip.out.dep),arr:date(trip.out.arr)},
  back:{...trip.back,dep:date(trip.back.dep),arr:date(trip.back.arr)}};
}
function updateSavedExamples(){
 let changed=false;
 for(const city of cityGuides){
  const index=TRIPS.findIndex(trip=>trip.id===city.id&&trip.guide!==guideVersion);
  if(index<0)continue;
  // Notes, budget and family details the visitor added stay; only the sample itself is renewed.
  const {guide,title,dest,home,hotel,from,to,out,back,ints,cit,cache}=rollingDemo(cityDemo(city));
  TRIPS[index]={...TRIPS[index],guide,title,dest,home,hotel,from,to,out,back,ints,cit,cache};
  changed=true;
 }
 if(changed)saveTrips();
}
/* ---------- экстренные номера по странам ---------- */
// Verified official emergency directories, scoped to the trip country only (checked 2026-12-27).
// Never substitute a generic number. A stored destination does NOT establish physical location.
// Only include numbers whose role is confirmed in the linked primary source.
const VERIFIED_EMERGENCY={
 KZ:{name:'Казахстан',numbers:[['Единый номер','112'],['Полиция','102'],['Скорая','103'],['Пожарные','101']],sources:['https://www.gov.kz/article/19305?lang=en']},
 UZ:{name:'Узбекистан',numbers:[['Экстренная служба','112'],['Полиция','102'],['Скорая','103'],['Пожарные','101']],sources:['https://gov.uz/ru/fvv/news/view/163002','https://gov.uz/en/pages/useful_info']},
 AZ:{name:'Азербайджан',numbers:[['МЧС (экстренная помощь)','112']],sources:['https://fhn.gov.az/ru/kontakty/telefonnaia-sluzba-112']},
 TH:{name:'Таиланд',numbers:[['Полиция / экстренное происшествие','191'],['Экстренная медицинская помощь','1669'],['Пожарные','199']],sources:['https://thailand.go.th/public/index.php/useful-information-detail/003_003']},
 AE:{name:'ОАЭ',numbers:[['Полиция','999'],['Скорая','998'],['Гражданская оборона / пожарные','997']],sources:['https://u.ae/en/Media/Emergencies']},
 US:{name:'США',numbers:[['Единый номер','911']],sources:['https://www.911.gov/calling-911/']},
 HK:{name:'Гонконг',numbers:[['Полиция, пожарные, скорая','999']],sources:['https://www.hkengage.gov.hk/en/essentials/basics/emergency-ambulance-services/']},
 GB:{name:'Великобритания',numbers:[['Единый номер','999'],['Единый номер','112']],sources:['https://www.gov.uk/guidance/999-and-112-the-uks-national-emergency-numbers']},
 GE:{name:'Грузия',numbers:[['Единый номер','112']],sources:['https://112.gov.ge/?lang=en&page_id=1715']},
 TR:{name:'Турция',numbers:[['Единый номер','112']],sources:['https://112.gov.tr/kurumlar/112.gov.tr/IcSite/ankara/ACIL_DURUM_KILAVUZU.pdf']}
};
// 27 EU member states explicitly listed; no inference from region/country name.
const EU_EMERGENCY_NAMES={AT:'Австрия',BE:'Бельгия',BG:'Болгария',HR:'Хорватия',CY:'Кипр',CZ:'Чехия',DK:'Дания',EE:'Эстония',FI:'Финляндия',FR:'Франция',DE:'Германия',GR:'Греция',HU:'Венгрия',IE:'Ирландия',IT:'Италия',LV:'Латвия',LT:'Литва',LU:'Люксембург',MT:'Мальта',NL:'Нидерланды',PL:'Польша',PT:'Португалия',RO:'Румыния',SK:'Словакия',SI:'Словения',ES:'Испания',SE:'Швеция'};
for(const [cc,name] of Object.entries(EU_EMERGENCY_NAMES))VERIFIED_EMERGENCY[cc]={name,numbers:[['Единый номер','112']],sources:['https://digital-strategy.ec.europa.eu/en/policies/112']};
function emergInfo(trip=T){
 const cc=String(trip?.dest?.cc||'').toUpperCase();
 return Object.prototype.hasOwnProperty.call(VERIFIED_EMERGENCY,cc)?VERIFIED_EMERGENCY[cc]:null;
}
function emergList(trip=T){return emergInfo(trip)?.numbers||[]}
function emergNotice(trip=T){
 const info=emergInfo(trip);
 const dest=info?.name||trip?.dest?.country||trip?.dest?.cc||'не указана';
 return 'Для страны поездки: '+String(dest)+'. Звоните по указанным номерам только если находитесь там. JoliDay не определяет вашу фактическую страну. Если вы в другой стране или номер недоступен, обратитесь в местные экстренные службы либо используйте функцию «Экстренный вызов / SOS» вашего устройства.';
}
function emergSources(trip=T){
 const info=emergInfo(trip);
 return !info?'':`<p class="foot">Официальные источники (проверены 27.12.2026): ${info.sources.map((url,i)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">Источник ${i+1} ↗</a>`).join(' · ')}</p>`;
}
function emergNumbersHTML(trip=T){
 const list=emergList(trip);
 return `<p class="li">${esc(emergNotice(trip))}</p>${list.length?list.map(([n,t])=>`<a class="li" style="display:flex;justify-content:space-between;align-items:center;text-decoration:none;color:inherit" href="tel:${t}"><b>${esc(n)}</b><span style="font-size:24px;font-weight:800;color:#e03131">📞 ${t}</span></a>`).join(''):'<p class="li">Для этой страны нет проверенного номера в справочнике. Используйте местную экстренную службу или функцию экстренного вызова устройства.</p>'}${emergSources(trip)}`;
}
/* ---------- доп. категории рядом ---------- */
Object.assign(NEAR,{fuel:['⛽','Заправки','nwr["amenity"="fuel"]',6000],police:['👮','Полиция','nwr["amenity"="police"]',10000],fire:['🚒','Пожарные','nwr["amenity"="fire_station"]',10000],culture:['🎭','Театры и кино','nwr["amenity"~"^(theatre|cinema|arts_centre)$"]',12000],museum:['🖼️','Музеи','nwr["tourism"~"^(museum|gallery)$"]',15000],night:['🌃','Бары и клубы','nwr["amenity"~"^(nightclub|bar|pub)$"]',4000],mall:['🛍️','Торговые центры и рынки','nwr["shop"="mall"];nwr["amenity"="marketplace"]',12000]});
const RELQ={muslim:['🕌','Мечети','muslim'],christian:['⛪','Церкви','christian'],jewish:['🕍','Синагоги','jewish'],buddhist:['🛕','Буддийские храмы','buddhist'],hindu:['🛕','Индуистские храмы','hindu']};
function relInit(){delete NEAR.mosque;delete NEAR.worship;const r=RELQ[T.rel];if(r)NEAR.worship=[r[0],r[1],`nwr["amenity"="place_of_worship"]["religion"="${r[2]}"]`,10000];const cz=CUIS[T.cit||T.home.cc];if(cz)NEAR.home=[flagE(T.cit||T.home.cc),'Ваша кухня',`nwr["cuisine"~"${cz}"]`,20000];else delete NEAR.home}
const CUIS={KZ:'kazakh|uzbek|central_asian|kyrgyz|russian',RU:'russian|ukrainian|georgian',UZ:'uzbek|central_asian',KG:'kyrgyz|uzbek|central_asian',TJ:'tajik|uzbek|central_asian',TM:'turkmen|central_asian|turkish',AZ:'azerbaijani|turkish',AM:'armenian',GE:'georgian',BY:'belarusian|russian',UA:'ukrainian',MN:'mongolian',TR:'turkish|kebab',CN:'chinese',IN:'indian',AE:'arab|lebanese',SA:'arab|lebanese',EG:'egyptian|arab',DE:'german',GB:'british|fish_and_chips',FR:'french',IT:'italian|pizza',ES:'spanish',PL:'polish',US:'american|burger',KR:'korean',JP:'japanese|sushi'};
/* ---------- посольство и консульство ---------- */
async function embLoad(){const c=tc();const cit=T.cit||T.home.cc;if(c.emb&&c.emb.cit===cit)return c.emb.d;
 const q=`[out:json][timeout:40];area["ISO3166-1"="${T.dest.cc}"][admin_level=2]->.a;(nwr(area.a)["diplomatic"~"embassy|consulate|honorary_consulate"]["country"="${cit}"];nwr(area.a)["amenity"="embassy"]["country"="${cit}"];);out center tags 20;`;
 const d=await OP(q);
 const L=d.elements.map(x=>{const t=x.tags||{};return{n:t['name:ru']||t.name||t['name:en']||'Посольство',kind:/consulate/.test(t.diplomatic||'')?(t.diplomatic==='honorary_consulate'?'Почётное консульство':'Консульство'):'Посольство',lat:x.lat||(x.center&&x.center.lat),lng:x.lon||(x.center&&x.center.lon),tel:t.phone||t['contact:phone']||'',web:t.website||t['contact:website']||'',em:t.email||t['contact:email']||'',addr:[t['addr:street'],t['addr:housenumber'],t['addr:city']].filter(Boolean).join(', ')}}).filter(x=>x.lat);
 c.emb={cit,d:L};saveTrips();return L}
VIEWS.emb=function(){const cit=T.cit||T.home.cc,nm=CITNAME(cit);page('🏛️ Посольство',`<div class="card"><b>${flagE(cit)} ${esc(nm)} в стране «${esc(T.dest.country)}»</b><p style="margin:6px 0 0;color:var(--mut);font-weight:600">Потеряли паспорт, нужна помощь — звоните в посольство или консульство своей страны.</p></div><div id="emblist"><div class="spin"></div></div>
 <a class="act" style="width:100%;margin-top:8px" href="https://www.google.com/search?q=${encodeURIComponent('посольство '+nm+' '+T.dest.country+' телефон')}" target="_blank">🔎 Найти в Google официальный сайт и телефон</a>
 ${NEAR.home?`<button class="act" style="width:100%;margin-top:8px" data-nv="home">${NEAR.home[0]} Рестораны вашей кухни рядом</button>`:''}<p class="foot">Данные OpenStreetMap. Телефоны сверяйте с официальным сайтом МИД.</p>`);
 embLoad().then(L=>{const el=$('#emblist');if(!el)return;el.innerHTML=L.length?L.map(x=>`<div class="li"><b>${esc(x.kind)}: ${esc(x.n)}</b>${x.addr?`<small>📍 ${esc(x.addr)}</small>`:''}${x.tel?x.tel.split(/[;,]/).slice(0,3).map(t=>`<small>📞 <a href="tel:${esc(t.replace(/[^\d+]/g,''))}">${esc(t.trim())}</a></small>`).join(''):''}${publicWebsite(x.web)?`<small>🌐 <a href="${esc(publicWebsite(x.web))}" target="_blank">${esc(x.web.replace(/^https?:\/\//,''))}</a></small>`:''}${pbtns({n:x.n,lat:x.lat,lng:x.lng,addr:x.addr,e:'🏛️'})}</div>`).join(''):'<div class="li"><b>В открытых картах не нашлось</b><p>Посольство может быть в другой стране региона. Нажмите поиск ниже.</p></div>'}).catch(()=>{const el=$('#emblist');if(el)el.innerHTML='<div class="empty">Нужен интернет</div>'})};
/* ---------- пул мест для программы ---------- */
async function poolLoad(){const c=tc();if(c.pool&&c.pool.d.length&&Date.now()-c.pool.t<7*864e5)return c.pool.d;const h=HB();const R=12000;
 const F=['nwr["tourism"~"^(attraction|museum|viewpoint|zoo|aquarium|theme_park|gallery)$"]','nwr["leisure"~"^(water_park|park)$"]["name"]','nwr["natural"="beach"]["name"]','nwr["amenity"~"^(theatre|cinema|marketplace)$"]','nwr["shop"="mall"]','nwr["historic"~"^(castle|ruins|fort)$"]["name"]','nwr["amenity"="place_of_worship"]["tourism"="attraction"]'];
 const q=`[out:json][timeout:40];(${F.map(f=>f+`(around:${R},${h.lat},${h.lng});`).join('')});out center tags 400;`;
 const d=await OP(q);
 const kind=t=>t.natural==='beach'?'beach':/water_park|zoo|aquarium|theme_park/.test(t.tourism+t.leisure)?'kids':t.tourism==='museum'||t.tourism==='gallery'?'museum':t.amenity==='theatre'||t.amenity==='cinema'?'show':t.amenity==='marketplace'?'market':t.shop==='mall'?'mall':t.tourism==='viewpoint'?'view':t.leisure==='park'?'park':'sight';
 const seen=new Set();const L=d.elements.map(x=>{const t=x.tags||{};const n=t['name:ru']||t['name:en']||t.name;const lat=x.lat||(x.center&&x.center.lat),lng=x.lon||(x.center&&x.center.lon);if(!n||!lat||!suggestedPlace(n,t))return null;const s=(t.wikidata?2:0)+(t.wikipedia?3:0)+(t['name:en']?1:0)+(t.website?2:0)+(t['name:ru']?1:0)+(t.tourism==='attraction'||t.tourism==='museum'||t.tourism==='zoo'||t.tourism==='aquarium'?2:0)-(t.memorial||t.artwork_type||t.tourism==='artwork'?5:0);return{n,local:t.name,lat,lng,k:kind(t),s,m:dist(h.lat,h.lng,lat,lng),hrs:t.opening_hours||'',web:t.website||t['contact:website']||'',tel:t.phone||t['contact:phone']||'',wp:t.wikipedia||''}}).filter(x=>x&&!seen.has(x.n)&&seen.add(x.n));
 const BAD=/sex|erot|strip|adult|секс|эрот|cannabis|weed|casino/i;const guided=cityHighlights(T), L2=[...guided,...L.filter(x=>!BAD.test(x.n)&&!guided.some(g=>g.n===x.n||dist(g.lat,g.lng,x.lat,x.lng)<90))];
 try{const ids=[...new Set(d.elements.map(x=>x.tags&&x.tags.wikidata).filter(Boolean))].slice(0,200);const pop={};for(let i=0;i<ids.length;i+=50){const w=await J(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids.slice(i,i+50).join('|')}&props=sitelinks&format=json&origin=*`);Object.entries(w.entities||{}).forEach(([q,e])=>pop[q]=Object.keys(e.sitelinks||{}).length)}
  d.elements.forEach(x=>{const t=x.tags||{};if(t.wikidata&&pop[t.wikidata]){const it=L2.find(y=>y.n===(t['name:ru']||t['name:en']||t.name));if(it)it.s+=Math.min(14,pop[t.wikidata]/6)}})}catch(e){}
 c.pool={t:Date.now(),d:L2};saveTrips();return L2}
/* ---------- программа по дням ---------- */
const KI={beach:'🏖️',kids:'🎢',museum:'🖼️',show:'🎭',market:'🛍️',mall:'🏬',view:'🌅',park:'🌳',sight:'📸',wiki:'🏛️',food:'🍽️'};
function buildPlan(){const c=tc();const pool=(c.pool&&c.pool.d||[]).slice();const W2=(c.sights||[]).filter(x=>!/sex|erot|секс|эрот/i.test(x.t)&&suggestedPlace(x.t)&&!pool.some(p=>p.guide&&dist(p.lat,p.lng,x.lat,x.lng)<150)).map(x=>({n:x.t,lat:x.lat,lng:x.lng,k:'wiki',s:4,m:dist(HB().lat,HB().lng,x.lat,x.lng),x:x.x}));const all=[...W2,...pool];
 const I=T.ints||[],kids=T.people.some(p=>p.age!=='a');const used=new Set();
 const score=(x,pref)=>{let s=x.s||0;if(pref.includes(x.k))s+=6;if(I.includes('beach')&&x.k==='beach')s+=3;if(I.includes('culture')&&(x.k==='museum'||x.k==='wiki'||x.k==='sight'))s+=3;if(kids&&x.k==='kids')s+=4;if(I.includes('shop')&&(x.k==='mall'||x.k==='market'))s+=3;if(I.includes('nature')&&(x.k==='park'||x.k==='view'||x.k==='beach'))s+=3;if(I.includes('night')&&x.k==='show')s+=2;s-=x.m/4000;return s};
 const pick=pref=>{const S=all.filter(x=>!used.has(x.n)).sort((a,b)=>score(b,pref)-score(a,pref));const c2=S[0];if(c2){used.add(c2.n);c2.alt=S.slice(1,4)}return c2};
 const days=[];for(let s=T.from;s<=T.to;s=addD(s,1))days.push(s);const F0=(c.near&&c.near.food&&c.near.food.d)||[];const H0=(T.rel==='muslim'&&c.near&&c.near.halal&&c.near.halal.d)||[];const food=[...H0.slice(0,3),...F0.filter(x=>x.a==='restaurant'),...F0.filter(x=>x.a!=='restaurant')];let fi=0;
 return days.map((s,i)=>{const f=fcDay(s),rain=f&&f.p>=60,hot=f&&f.mx>=31;const hol=(c.hol||[]).filter(x=>x.date===s);const sl=[];
  if(i===0){sl.push(['🛬','Заселение и отдых','После дороги — бассейн или прогулка возле отеля, без дальних поездок.',null]);const p=pick(['beach','park','view']);if(p&&p.m<5000)sl.push(['🌇','Вечерняя прогулка',p.n,p])}
  else if(i===days.length-1){sl.push(['🧳','Сборы и выезд','Завтрак, проверка сейфа и документов. Если есть время — короткая прогулка рядом.',null])}
  else{const m=pick(rain?['museum','mall','show','wiki']:['beach','sight','wiki','view','park']);if(m)sl.push(['🌅','Утро',m.n,m]);const d2=pick(rain||hot?(kids?['kids','mall','museum']:['museum','mall','show']):(kids?['kids','beach','park']:['sight','wiki','market']));if(d2)sl.push(['☀️','День',d2.n,d2]);const e2=pick(['market','show','view','mall']);if(e2)sl.push(['🌙','Вечер',e2.n,e2])}
  const r=food[fi%Math.max(1,food.length)];if(r&&i<days.length-1){r.alt=[1,2,3].map(j=>food[(fi+j)%food.length]).filter(x=>x&&x!==r);r.k='food';sl.push(['🍽️','Ужин',r.n,r])}fi+=4;
  return{s,f,hol,sl}})}
VIEWS.plan=function(){const c=tc();if(!c.pool){page('🗓️ Программа по дням','<div class="spin"></div><p class="foot">Подбираем лучшие места на ваши даты… При первом открытии это занимает до минуты, потом программа сохранится и откроется сразу.</p>');Promise.all([poolLoad().catch(()=>{tc().pool={t:0,d:[]}}),nearLoad('food').catch(()=>[]),T.rel==='muslim'?nearLoad('halal').catch(()=>[]):0]).then(()=>{if(SCR==='page'){history.back();setTimeout(VIEWS.plan,80)}}).catch(()=>{const el=$('#s-page .pg');if(el)el.innerHTML='<div class="empty">Нужен интернет, чтобы составить программу. Потом она сохранится.</div>'});return}
 if(!(c.near&&c.near.food))nearLoad('food').catch(()=>{});const P=buildPlan();
 page('🗓️ Программа по дням',`<p class="foot" style="margin-top:0">Составлено автоматически под ваши даты, погоду${T.people.some(p=>p.age!=='a')?', детей':''} и интересы. Нажмите на место — маршрут и карта.</p>`+P.map((d,i)=>`<div class="card"><b class="serif" style="font-size:19px">День ${i+1} · ${WDF[dObj(d.s).getDay()]}, ${fmtD(d.s)}</b>${d.f?`<p style="margin:4px 0 6px;font-weight:700;color:var(--mut)">${WMO(d.f.c)[0]} ${d.f.mx}° · дождь ${d.f.p??0}%</p>`:''}${d.hol.map(h=>`<p style="margin:4px 0;font-weight:800;color:#e64980">🎉 ${esc(h.localName)}</p>`).join('')}
 ${d.sl.map(([e,t,x,o])=>`<div style="border-top:1px dashed #eee;padding:8px 0"><b>${e} ${esc(t)}</b><p style="margin:3px 0 0;font-weight:${o?'800':'600'}">${o?(KI[o.k]||'📍')+' ':''}${esc(x)}${o&&o.m?` <small style="display:inline;color:var(--mut)">· ${dTxt(o.m)} от отеля</small>`:''}</p>${o&&o.x?`<small>${esc(o.x.length>140?o.x.slice(0,140)+'…':o.x)}</small>`:''}${o?pbtns({...o,e:KI[o.k]||'📍',walk:o.m<2000})+bookBtns(o):''}${o&&o.alt&&o.alt.length?`<div class="alts"><small>Ещё варианты:</small>${o.alt.map(x=>`<a href="${gplace(x)}" target="_blank">${KI[x.k]||'📍'} ${esc(x.n)}</a>`).join('')}</div>`:''}</div>`).join('')}</div>`).join('')+`<div class="acts2"><button class="act pri" data-v="tourEditor">Сделать программу своей</button><button class="act" data-v="sights">Все места</button><button class="act" data-v="near">Что рядом</button></div><p class="foot">Места — OpenStreetMap и Википедия. Часы работы уточняйте на месте.</p>`,'home')};
/* ---------- плавающая SOS ---------- */
(function(){const b=document.createElement('button');b.id='fsos';b.innerHTML='SOS';b.setAttribute('aria-label','SOS — экстренная помощь');b.style.display='none';$('#app').appendChild(b);b.onclick=()=>{if(T&&SCR!=='land')VIEWS.sos();else showFull('<div class="j-phrase-dialog"><div class="big">Экстренная помощь</div><p class="ru">Страна вашего фактического нахождения не определена. В экстренной ситуации используйте функцию «Экстренный вызов / SOS» вашего устройства или обратитесь в местные экстренные службы.</p></div>')}})();

/* ---------- 📎 Загрузка билетов и ваучеров: разбор прямо в телефоне ---------- */
const IATA={ALA:'Алматы',NQZ:'Астана',TSE:'Астана',CIT:'Шымкент',SCO:'Актау',GUW:'Атырау',AKX:'Актобе',KGF:'Караганда',UKK:'Усть-Каменогорск',PWQ:'Павлодар',KSN:'Костанай',URA:'Уральск',KZO:'Кызылорда',DMB:'Тараз',SVO:'Москва',DME:'Москва',VKO:'Москва',LED:'Санкт-Петербург',KZN:'Казань',AER:'Сочи',OVB:'Новосибирск',SVX:'Екатеринбург',TAS:'Ташкент',SKD:'Самарканд',FRU:'Бишкек',OSS:'Ош',GYD:'Баку',TBS:'Тбилиси',BUS:'Батуми',EVN:'Ереван',DYU:'Душанбе',ASB:'Ашхабад',MSQ:'Минск',IST:'Стамбул',SAW:'Стамбул',AYT:'Анталья',DLM:'Даламан',BJV:'Бодрум',ADB:'Измир',DXB:'Дубай',DWC:'Дубай',AUH:'Абу-Даби',SHJ:'Шарджа',RKT:'Рас-эль-Хайма',HRG:'Хургада',SSH:'Шарм-эль-Шейх',CAI:'Каир',RMF:'Марса-Алам',HKT:'Пхукет',BKK:'Бангкок',DMK:'Бангкок',USM:'Самуи',CNX:'Чиангмай',KBV:'Краби',UTP:'Паттайя',CXR:'Нячанг',SGN:'Хошимин',HAN:'Ханой',PQC:'Фукуок',DAD:'Дананг',DPS:'Бали',MLE:'Мале',CMB:'Коломбо',GOI:'Гоа',GOX:'Гоа',DEL:'Дели',PEK:'Пекин',PKX:'Пекин',PVG:'Шанхай',URC:'Урумчи',SYX:'Санья',HAK:'Хайкоу',ICN:'Сеул',NRT:'Токио',HND:'Токио',KUL:'Куала-Лумпур',SIN:'Сингапур',DOH:'Доха',JED:'Джидда',MED:'Медина',RUH:'Эр-Рияд',CDG:'Париж',ORY:'Париж',FCO:'Рим',MXP:'Милан',LIN:'Милан',BCN:'Барселона',MAD:'Мадрид',LHR:'Лондон',LGW:'Лондон',STN:'Лондон',FRA:'Франкфурт',MUC:'Мюнхен',BER:'Берлин',VIE:'Вена',PRG:'Прага',BUD:'Будапешт',ATH:'Афины',HER:'Ираклион',RHO:'Родос',LCA:'Ларнака',PFO:'Пафос',TIV:'Тиват',AMS:'Амстердам',ZRH:'Цюрих',GVA:'Женева',WAW:'Варшава',HEL:'Хельсинки',JFK:'Нью-Йорк',EWR:'Нью-Йорк',LGA:'Нью-Йорк',LAX:'Лос-Анджелес',MIA:'Майами',LAS:'Лас-Вегас',SFO:'Сан-Франциско',ORD:'Чикаго',CUN:'Канкун',ZNZ:'Занзибар',MRU:'Маврикий',SEZ:'Сейшелы',PMI:'Пальма-де-Майорка',AGP:'Малага',TFS:'Тенерифе',NCE:'Ницца',VCE:'Венеция',NAP:'Неаполь',SPU:'Сплит',DBV:'Дубровник',TGD:'Подгорица'};
function readTravelFiles(files){
 return new Promise((resolve,reject)=>{
  const frame=document.createElement('iframe'),id=crypto.randomUUID();
  frame.hidden=true;frame.title='Безопасное чтение билетов';frame.sandbox='allow-scripts';
  frame.referrerPolicy='no-referrer';frame.src='document-reader.html';
  const finish=(handler,value)=>{
   clearTimeout(timer);window.removeEventListener('message',receive);frame.remove();handler(value);
  };
  const receive=event=>{
   const value=event.data;
   if(event.source!==frame.contentWindow||event.origin!=='null'||value?.type!=='joliday-read-result'||value.id!==id)return;
   if(typeof value.text!=='string'||value.text.length>250000||!Number.isInteger(value.rejected))return;
   finish(resolve,value);
  };
  const timer=setTimeout(()=>finish(reject,Error('reading timed out')),90000);
  window.addEventListener('message',receive);
  frame.onload=()=>frame.contentWindow.postMessage({type:'joliday-read',id,files},'*');
  document.body.append(frame);
 });
}
const dmy=s=>{let m=s.match(/(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})/);if(m)return `${m[3]}-${pad(m[2])}-${pad(m[1])}`;m=s.match(/(\d{4})-(\d{2})-(\d{2})/);return m?m[0]:null};
function parseDocs(txt){const L=txt.split(/\n/).map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean);const R={fl:[],people:[],codes:[]};
 const DT=/(\d{1,2}[.\/]\d{1,2}[.\/]\d{4}|\d{4}-\d{2}-\d{2})/;
 L.forEach((l,i)=>{const d=l.match(DT);const f=l.match(/\b([A-Z]{2,3}|[A-Z]\d|\d[A-Z])\s?(\d{2,4})\b/);const t=l.match(/\b(\d{1,2}:\d{2})\b.*?\b(\d{1,2}:\d{2})\b/);
  if(d&&f&&t&&!/KG|PC/.test(f[1])){const near=L.slice(i,i+3).join(' ');let cs=[...near.matchAll(/\(([A-Z]{3})\)/g)].map(x=>x[1]).filter(c=>IATA[c]).slice(0,2);if(cs.length<2)cs=[...L.slice(Math.max(0,i-2),i+3).join(' ').matchAll(/\(([A-Z]{3})\)|\b([A-Z]{3})\b/g)].map(x=>x[1]||x[2]).filter(c=>IATA[c]).slice(0,2);R.fl.push({no:f[1]+' '+f[2],date:dmy(d[0]),t1:t[1].padStart(5,'0'),t2:t[2].padStart(5,'0'),codes:cs})}
  const p=l.match(/\b([A-Z][A-Z'-]{1,})\s+([A-Z][A-Z'-]{1,})\s+(MR|MRS|MS|MISS|MSTR|CHD|INF)\b/);if(p&&!R.people.some(x=>x.n===p[2]&&x.s===p[1])){const db=l.slice(p.index+p[0].length).match(/(\d{2})[.\/](\d{2})[.\/](\d{4})/);R.people.push({s:p[1],n:p[2],t:p[3],by:db?+db[3]:null,bm:db?+db[2]:null})}
  const h=l.match(/(?:Hotel Name|Hotel|Отель|Гостиница|Accommodation)\s*[:\/]?\s*(?:\/\s*Отель:?)?\s*(.{3,80})/i);if(h&&!R.hotel){let n=h[1].replace(/^\d\s*\*+\s*/,'').replace(/\*+/g,'').replace(/^[:\s]+/,'').trim();const ar=n.match(/\(([^)]+)\)/);if(ar){R.area=ar[1];n=n.replace(ar[0],'').trim()}if(n.length>2&&!/voucher|ваучер|name/i.test(n))R.hotel=n}
  const pr=l.match(/(\d{2}[.\/]\d{2}[.\/]\d{4})\s*[-–—]{1,4}\s*(\d{2}[.\/]\d{2}[.\/]\d{4})/);if(pr&&!R.from){R.from=dmy(pr[1]);R.to=dmy(pr[2])}
  const ci=l.match(/(?:check[- ]?in|заезд)\D{0,15}(\d{1,2}[.\/]\d{1,2}[.\/]\d{4})/i);if(ci&&!R.from)R.from=dmy(ci[1]);const co=l.match(/(?:check[- ]?out|выезд)\D{0,15}(\d{1,2}[.\/]\d{1,2}[.\/]\d{4})/i);if(co&&!R.to)R.to=dmy(co[1]);
  if(/partner|принимающая|hotline|горячая линия|emergency|экстренн/i.test(l)&&!R.op){const ph=l.match(/\+?\d[\d\s()-]{7,}\d/);if(ph)R.op={name:(l.match(/[:\/]\s*([A-Za-zА-Яа-я][\w .&-]{2,40}?)\s+\+/)||[])[1]||'Туроператор',tel:ph[0].replace(/\s+/g,' ').trim(),wa:/whatsapp/i.test(l+' '+(L[i+1]||''))}}
  const ml=l.match(/\b(AI|UAI|ALL INCLUSIVE|BB|HB|FB|RO)\b/);if(/meal|питани/i.test(l+(L[i-1]||''))&&ml&&!R.meal)R.meal=ml[1];
  if(/transfer|трансфер/i.test(l)&&/group|групп|individual|индивид/i.test(l))R.transfer=/individual|индивид/i.test(l)?'индивидуальный':'групповой';
  [...l.matchAll(/\(([A-Z]{3})\)/g)].forEach(x=>IATA[x[1]]&&R.codes.push(x[1]))});
 const seen=new Set();R.fl=R.fl.filter(f=>{const k=f.no+f.date;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>a.date.localeCompare(b.date));
 return R}
const MEALS={AI:'всё включено',UAI:'ультра всё включено','ALL INCLUSIVE':'всё включено',BB:'завтраки',HB:'завтрак и ужин',FB:'трёхразовое',RO:'без питания'};
/* IndexedDB для документов (только в телефоне) */
const IDB=()=>new Promise((ok,no)=>{const r=indexedDB.open('voyalo',2);r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains('docs'))db.createObjectStore('docs',{keyPath:'id'});if(!db.objectStoreNames.contains('photos'))db.createObjectStore('photos',{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=no});
async function docList(trip){
 const db=await IDB();
 try{
  return await new Promise((resolve,reject)=>{
   const req=db.transaction('docs').objectStore('docs').getAll();
   req.onsuccess=()=>resolve(req.result.filter(doc=>doc.trip===trip));
   req.onerror=()=>reject(req.error);
  });
 }finally{db.close()}
}
async function docDel(id){
 const db=await IDB();
 try{
  await new Promise((resolve,reject)=>{
   const tx=db.transaction('docs','readwrite');
   tx.objectStore('docs').delete(id);
   tx.oncomplete=resolve;
   tx.onabort=()=>reject(tx.error);
  });
 }finally{db.close()}
}
/* экран загрузки */
function renderUp(){$('#s-wiz').innerHTML=`<div class="wiz"><h2>📎 Загрузите документы</h2><p class="hint">Выберите билеты и ваучеры в PDF, Word, ZIP или на фото. JoliDay прочитает их на устройстве. Для первой загрузки модулей распознавания нужен интернет.</p>
 <label class="drop" id="drop"><input type="file" id="upf" multiple accept=".pdf,.zip,.docx,.txt,.html,.eml,image/*" hidden><span>📄</span><b>Выбрать файлы</b><small>или перетащите сюда</small></label>
 <div id="upres"></div>
 <div class="li" style="margin-top:12px"><b>Только билеты и ваучеры</b><p>JoliDay использует данные о поездке для её заполнения. Для паспортов и других личных документов откройте отдельное <a href="vault.html">защищённое хранилище</a>.</p></div>
 <div class="wnav"><button class="bk" data-upback>← Назад</button><button class="nx" data-go="wiz">Ввести вручную</button></div></div>`;show('wiz');
 const inp=$('#upf');inp.onchange=()=>handleFiles([...inp.files]);const dr=$('#drop');dr.ondragover=e=>{e.preventDefault();dr.classList.add('on')};dr.ondragleave=()=>dr.classList.remove('on');dr.ondrop=e=>{e.preventDefault();dr.classList.remove('on');handleFiles([...e.dataTransfer.files])}}
const passportName=name=>/passport|pasport|паспорт|паспарт/i.test(name);
const passportText=text=>/(?:^|[\r\n])\s*P[<＜]\s*[A-Z]{3}[A-Z<＜ ]{4,}<<|(?:^|[\r\n])\s*(?:REPUBLIC OF [A-Z ]+\s+)?(?:PASSPORT|ПАСПОРТ)\s*(?:[\r\n]|$)/im.test(text);
let importRevision=0;
async function handleFiles(files){
 if(!files.length)return;
 const revision=++importRevision;
 const box=$('#upres');
 const matchesPassport=()=>box.innerHTML='<div class="li"><b>Похоже, среди файлов есть паспорт</b><p>Добавьте его в <a href="vault.html">хранилище паспортов</a>, а здесь выберите только билеты и ваучеры.</p></div>';
 if(files.some(file=>passportName(file.name))){matchesPassport();return}
 box.innerHTML=`<div class="li"><div class="spin"></div><p style="text-align:center">Читаем ${files.length} ${plural(files.length,'файл','файла','файлов')}…${files.some(f=>/image/.test(f.type))?' Фото распознаются до минуты.':''}</p></div>`;
 if(files.length>8||files.some(file=>file.size>12*1024*1024)){
  box.textContent='Выберите до 8 файлов, до 12 МБ каждый.';return;
 }
 let txt;
 try{
  const result=await readTravelFiles(files);
  if(revision!==importRevision||!box.isConnected)return;
  txt=result.text;
  if(result.rejected)toast('Часть файлов прочитать не удалось.');
 }catch{
  if(revision===importRevision&&box.isConnected)box.textContent='Не удалось прочитать документы. Попробуйте PDF или введите данные вручную.';
  return;
 }
 if(passportText(txt)){matchesPassport();return}
 const R=parseDocs(txt);const ok=R.fl.length||R.hotel||R.from;
 if(!ok){box.innerHTML='<div class="li"><b>🤔 Не нашли данных поездки</b><p>Попробуйте другой файл (лучше PDF из турагентства) или введите вручную.</p></div>';return}
 const ad=R.people.filter(p=>/MR|MRS|MS|MISS/.test(p.t)).length,ch=R.people.length-ad;
 box.innerHTML=`<div class="card"><b>✅ Нашли в документах</b><p style="margin:8px 0 0;line-height:1.8;font-weight:600">${R.fl.map(f=>`✈️ ${f.no} · ${fmtD(f.date)} · ${f.t1}→${f.t2}${f.codes.length?' · '+f.codes.map(c=>IATA[c]).join(' → '):''}`).join('<br>')}${R.hotel?`<br>🏨 ${esc(R.hotel)}${R.area?' ('+esc(R.area)+')':''}`:''}${R.from?`<br>📅 ${fmtD(R.from)} — ${fmtD(R.to)}`:''}${R.people.length?`<br>👨‍👩‍👧 ${R.people.length} чел.: ${ad} взр.${ch?', '+ch+' дет.':''}`:''}${R.meal?`<br>🍽️ Питание: ${MEALS[R.meal]||R.meal}`:''}${R.transfer?`<br>🚌 Трансфер: ${R.transfer}`:''}${R.op?`<br>📞 ${esc(R.op.name)}: ${esc(R.op.tel)}`:''}</p></div><button class="bigbtn" style="background:var(--c1);color:#fff" id="upgo">✨ Собрать путеводитель</button>`;
 $('#upgo').onclick=()=>fromDocs(R)}
async function fromDocs(R){const b=$('#upgo');b.disabled=true;b.textContent='⏳ Находим город и отель…';newWiz(null,false,uploadOrigin);
 const draft=W;
 const out=R.fl[0],back=R.fl.length>1?R.fl[R.fl.length-1]:null;const arrCode=out&&out.codes[1],depCode=out&&out.codes[0];
 const destName=(arrCode&&IATA[arrCode])||(R.area?R.area.split(/[ ,]/)[0]:'');
 try{if(destName){const g=await geo(destName);if(g[0])draft.dest=await fixTz(g[0])}}catch(e){}
 try{if(depCode&&IATA[depCode]){const g=await geo(IATA[depCode]);if(g[0])draft.home=await fixTz(g[0])}}catch(e){}
 if(R.from)draft.from=R.from;else if(out)draft.from=out.date;if(R.to)draft.to=R.to;else if(back)draft.to=back.date;
 if(out)draft.out={no:out.no,dep:out.date+'T'+out.t1,arr:(out.t2<out.t1?addD(out.date,1):out.date)+'T'+out.t2,from:out.codes[0],to:out.codes[1]};
 if(back)draft.back={no:back.no,dep:back.date+'T'+back.t1,arr:(back.t2<back.t1?addD(back.date,1):back.date)+'T'+back.t2,from:back.codes[0],to:back.codes[1]};
 if(R.people.length){const yr=+(draft.from||'2026').slice(0,4);draft.people=R.people.map(p=>{const age=p.by?yr-p.by:null;const cat=p.t==='INF'||age!==null&&age<3?'0':p.t==='CHD'||age!==null&&age<18?(age===null?'6':age<6?'3':age<10?'6':age<14?'10':'14'):'a';const nm=p.n.charAt(0)+p.n.slice(1).toLowerCase();return{n:nm,age:cat,e:cat==='a'?(/MRS|MS|MISS/.test(p.t)?'👩':'👨'):cat==='0'?'👶':'🧒'}});const fam=(R.people.find(p=>p.t==='MR')||R.people[0]).s;draft.title='Семья '+fam.charAt(0)+fam.slice(1).toLowerCase()}
 if(R.hotel&&draft.dest){try{const d=draft.dest,vb=`${d.lng-.8},${d.lat+.8},${d.lng+.8},${d.lat-.8}`;let r=await J(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=3&accept-language=ru&viewbox=${vb}&bounded=1&q=${encodeURIComponent(R.hotel)}`);if(!r.length&&R.area)r=await J(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=3&accept-language=ru&q=${encodeURIComponent(R.hotel+' '+R.area)}`);if(r[0])draft.hotel={name:R.hotel,addr:r[0].display_name,lat:+r[0].lat,lng:+r[0].lon};else draft.hotel={name:R.hotel,addr:R.area||'',lat:d.lat,lng:d.lng,approx:true}}catch(e){}}
 if(R.op)draft.op=R.op;if(R.meal)draft.meal=MEALS[R.meal]||R.meal;if(R.transfer)draft.transfer=R.transfer;
 draft.fromDocs=1;
 if(W!==draft||SCR!=='wiz')return;
 WS=0;renderWiz();toast('Заполнили по документам — проверьте и жмите «Далее»')}
document.addEventListener('click',e=>{if(e.target.closest('[data-up]')){uploadOrigin=SCR;setupOrigin=SCR;renderUp();return}if(e.target.closest('[data-upback]'))returnFromSetup(uploadOrigin)});
/* раздел «Документы» */
VIEWS.docs=async function(){const L=await docList(T.id);page('📎 Документы',`<div class="li"><p style="margin:0">Ранее сохранённые билеты и ваучеры доступны на этом устройстве.</p></div>${L.map(d=>`<div class="li" style="display:flex;align-items:center;gap:10px"><span style="font-size:28px">${/pdf/.test(d.type)||/\.pdf$/i.test(d.name)?'📄':/image/.test(d.type)?'🖼️':'🗂️'}</span><div style="flex:1;min-width:0"><b style="word-break:break-all">${esc(d.name)}</b><small>${new Date(d.t).toLocaleDateString('ru')}</small></div><button class="act pri" data-dopen="${esc(d.id)}">Открыть</button><button class="act" data-ddel="${esc(d.id)}">✕</button></div>`).join('')||'<div class="empty">Пока пусто</div>'}
 <a class="act pri" style="width:100%;margin-top:8px" href="vault.html">Открыть защищённое хранилище</a><a class="act" style="width:100%;margin-top:8px" href="vault.html#import">Перенести старый документ</a><p class="foot">Новые копии личных документов можно сохранить в хранилище. Ранее добавленные файлы доступны выше.</p>
 ${T.op?`<div class="sec">Туроператор</div><div class="li"><b>📞 ${esc(T.op.name)}</b><small>${esc(T.op.tel)}</small><div class="acts2"><a class="act pri" href="tel:${T.op.tel.replace(/[^\d+]/g,'')}">Позвонить</a>${T.op.wa?`<a class="act" href="https://wa.me/${T.op.tel.replace(/\D/g,'')}" target="_blank">WhatsApp</a>`:''}</div></div>`:''}
 ${T.meal||T.transfer?`<div class="li">${T.meal?`<b>🍽️ Питание: ${esc(T.meal)}</b>`:''}${T.transfer?`<small>🚌 Трансфер: ${esc(T.transfer)} — время уточните у гида</small>`:''}</div>`:''}`);
 $('#s-page').onclick=async e=>{
  const open=e.target.closest('[data-dopen]');
  if(open){
   const doc=L.find(item=>item.id===open.dataset.dopen);
   if(!doc)return;
   const types={'image/png':'image/png','image/jpeg':'image/jpeg','image/webp':'image/webp','application/pdf':'application/pdf'};
   const type=types[doc.type]||'application/octet-stream';
   const url=URL.createObjectURL(doc.blob.slice(0,doc.blob.size,type));
   if(type==='application/octet-stream'){
    const link=document.createElement('a');link.href=url;link.download=doc.name;link.click();
   }else window.open(url,'_blank','noopener,noreferrer');
   setTimeout(()=>URL.revokeObjectURL(url),60000);
   return;
  }
  const remove=e.target.closest('[data-ddel]');
  if(remove){
   const current=T.id, doc=L.find(item=>item.id===remove.dataset.ddel);
   if(doc)confirmLocal('Удалить файл?',doc.name,async()=>{
    await docDel(doc.id);
    if(T?.id===current&&SCR==='page'){history.back();setTimeout(VIEWS.docs,80)}
   });
  }
 };
};

/* ===================== Язык интерфейса ===================== */
const LANGS=[
 ['az','Азербайджанский','Azərbaycanca'], ['en','Английский','English'],
 ['ar','Арабский','العربية'], ['be','Белорусский','Беларуская'],
 ['es','Испанский','Español'], ['it','Итальянский','Italiano'],
 ['kk','Казахский','Қазақ тілі'], ['ky','Кыргызский','Кыргызча'],
 ['de','Немецкий','Deutsch'], ['ru','Русский','Русский'],
 ['tg','Таджикский','Тоҷикӣ'], ['tr','Турецкий','Türkçe'],
 ['uz','Узбекский','Oʻzbekcha'], ['uk','Украинский','Українська'],
 ['fr','Французский','Français']
];
const OTHER_LANGS=[['tk','Türkmençe'],['hy','Հայերեն'],['ka','ქართული'],['mn','Монгол'],['pt','Português'],['pl','Polski'],['cs','Čeština'],['nl','Nederlands'],['sv','Svenska'],['fi','Suomi'],['no','Norsk'],['da','Dansk'],['el','Ελληνικά'],['ro','Română'],['hu','Magyar'],['bg','Български'],['sr','Српски'],['hr','Hrvatski'],['fa','فارسی'],['iw','עברית'],['hi','हिन्दी'],['ur','اردو'],['bn','বাংলা'],['zh-CN','中文（简体）'],['zh-TW','中文（繁體）'],['ja','日本語'],['ko','한국어'],['th','ไทย'],['vi','Tiếng Việt'],['id','Bahasa Indonesia'],['ms','Bahasa Melayu'],['tl','Filipino'],['sw','Kiswahili']];
const UI_LANGS=[...LANGS,...OTHER_LANGS];
const interfaceLanguage=()=>UI_LANGS.find(([code])=>code===LS.get('lang','ru'))||LANGS.find(([code])=>code==='ru');

const NAVIGATION_STRINGS={
 az:["Dil", "Bağla", "Digər dillər", "Ana səhifə", "Xəritə", "Söhbət", "Uşaqlar", "Hesab"],
 en:["Language", "Close", "More languages", "Home", "Map", "Chat", "Kids", "Account"],
 ar:["اللغة", "إغلاق", "لغات أخرى", "الرئيسية", "الخريطة", "الدردشة", "الأطفال", "الحساب"],
 be:["Мова", "Закрыць", "Іншыя мовы", "Галоўная", "Карта", "Чат", "Дзеці", "Кабінет"],
 es:["Idioma", "Cerrar", "Más idiomas", "Inicio", "Mapa", "Chat", "Niños", "Cuenta"],
 it:["Lingua", "Chiudi", "Altre lingue", "Home", "Mappa", "Chat", "Bambini", "Account"],
 kk:["Тіл", "Жабу", "Басқа тілдер", "Басты бет", "Карта", "Чат", "Балалар", "Жеке кабинет"],
 ky:["Тил", "Жабуу", "Башка тилдер", "Башкы бет", "Карта", "Чат", "Балдар", "Жеке кабинет"],
 de:["Sprache", "Schließen", "Weitere Sprachen", "Start", "Karte", "Chat", "Kinder", "Konto"],
 ru:["Язык", "Закрыть", "Другие языки", "Главная", "Карта", "Чат", "Дети", "Кабинет"],
 tg:["Забон", "Пӯшидан", "Забонҳои дигар", "Асосӣ", "Харита", "Чат", "Кӯдакон", "Ҳисоб"],
 tr:["Dil", "Kapat", "Diğer diller", "Ana sayfa", "Harita", "Sohbet", "Çocuklar", "Hesap"],
 uz:["Til", "Yopish", "Boshqa tillar", "Bosh sahifa", "Xarita", "Chat", "Bolalar", "Hisob"],
 uk:["Мова", "Закрити", "Інші мови", "Головна", "Карта", "Чат", "Діти", "Кабінет"],
 fr:["Langue", "Fermer", "Autres langues", "Accueil", "Carte", "Chat", "Enfants", "Compte"]
};
const navigationLabels=()=>NAVIGATION_STRINGS[interfaceLanguage()[0]]||NAVIGATION_STRINGS.ru;
const PLACE_STRINGS={
 az:["Hara gedək?", "Yaxınlıqda və ya reytinqə görə restoran, mağaza və maraqlı yerlər tapın.", "Yer tap", "Nə axtarırıq?", "Yaxınlıqda", "Reytinqə görə", "Restoranlar", "Mağazalar"],
 en:["Where to now?", "Find restaurants, shops and things to do nearby or by rating.", "Find a place", "What are you looking for?", "Nearby", "By rating", "Restaurants", "Shops"],
 ar:["إلى أين نذهب الآن؟", "اعثر على المطاعم والمتاجر والأماكن الممتعة بالقرب منك أو حسب التقييم.", "اعثر على مكان", "عمّ تبحث؟", "بالقرب منك", "حسب التقييم", "المطاعم", "المتاجر"],
 be:["Куды зараз?", "Знайдзіце рэстараны, крамы і цікавыя месцы паблізу або паводле рэйтынгу.", "Знайсці месца", "Што шукаем?", "Паблізу", "Паводле рэйтынгу", "Рэстараны", "Крамы"],
 es:["¿Adónde vamos ahora?", "Encuentra restaurantes, tiendas y lugares de interés cerca de ti o por valoración.", "Buscar un lugar", "¿Qué buscas?", "Cerca de ti", "Por valoración", "Restaurantes", "Tiendas"],
 it:["Dove andiamo adesso?", "Trova ristoranti, negozi e luoghi di interesse nelle vicinanze o per valutazione.", "Trova un posto", "Cosa cerchi?", "Nelle vicinanze", "Per valutazione", "Ristoranti", "Negozi"],
 kk:["Қазір қайда барамыз?", "Мейрамханаларды, дүкендерді және қызықты жерлерді жақындыққа немесе рейтингке қарай табыңыз.", "Орын табу", "Не іздейміз?", "Жақын маңда", "Рейтинг бойынша", "Мейрамханалар", "Дүкендер"],
 ky:["Азыр кайда барабыз?", "Ресторандарды, дүкөндөрдү жана кызыктуу жерлерди жакындык же рейтинг боюнча табыңыз.", "Жер табуу", "Эмне издейбиз?", "Жакын жерде", "Рейтинг боюнча", "Ресторандар", "Дүкөндөр"],
 de:["Wohin jetzt?", "Finde Restaurants, Geschäfte und interessante Orte in der Nähe oder nach Bewertung.", "Ort finden", "Was suchst du?", "In der Nähe", "Nach Bewertung", "Restaurants", "Geschäfte"],
 ru:["Куда сейчас?", "Рестораны, магазины и интересные места поблизости или по рейтингу.", "Найти место", "Что ищем?", "Поблизости", "По рейтингу", "Кафе и рестораны", "Магазины"],
 tg:["Ҳоло ба куҷо равем?", "Тарабхонаҳо, мағозаҳо ва ҷойҳои ҷолибро дар наздикӣ ё аз рӯи рейтинг ёбед.", "Ҷой ёфтан", "Чӣ меҷӯем?", "Дар наздикӣ", "Аз рӯи рейтинг", "Тарабхонаҳо", "Мағозаҳо"],
 tr:["Şimdi nereye?", "Yakındaki veya yüksek puanlı restoranları, mağazaları ve ilgi çekici yerleri bulun.", "Yer bul", "Ne arıyorsunuz?", "Yakında", "Puana göre", "Restoranlar", "Mağazalar"],
 uz:["Hozir qayerga boramiz?", "Restoranlar, doʻkonlar va qiziqarli joylarni yaqinlik yoki reyting boʻyicha toping.", "Joy topish", "Nima qidiramiz?", "Yaqin atrofda", "Reyting boʻyicha", "Restoranlar", "Doʻkonlar"],
 uk:["Куди зараз?", "Знайдіть ресторани, магазини й цікаві місця поблизу або за рейтингом.", "Знайти місце", "Що шукаємо?", "Поблизу", "За рейтингом", "Ресторани", "Магазини"],
 fr:["Où aller maintenant ?", "Trouvez des restaurants, des boutiques et des lieux à découvrir à proximité ou par note.", "Trouver un lieu", "Que cherchez-vous ?", "À proximité", "Par note", "Restaurants", "Boutiques"]
};
function placeLabels(){
 const [code]=interfaceLanguage();
 const [title,intro,find,prompt,near,rating,food,shop]=PLACE_STRINGS[code]||PLACE_STRINGS.ru;
 const locale=PLACE_STRINGS[code]?code:'ru';
 const text=value=>`<span lang="${locale}" dir="auto"${PLACE_STRINGS[code]?' class="notranslate" translate="no"':''}>${esc(value)}</span>`;
 return {title:text(title),intro:text(intro),find:text(find),prompt:text(prompt),near:text(near),rating:text(rating),food:text(food),shop:text(shop)};
}

function detectLang(){
 for(const locale of navigator.languages||[navigator.language||'ru']){
  const tag=locale.toLowerCase(), base=tag.split('-')[0].replace(/^he$/,'iw');
  const match=UI_LANGS.find(([code])=>code.toLowerCase()===tag)||UI_LANGS.find(([code])=>code.split('-')[0]===base);
  if(match)return match[0];
 }
 return 'ru';
}

function gte(){
 const [code]=interfaceLanguage();
 document.documentElement.lang=code==='iw'?'he':code;
 document.getElementById('app').dir=['ar','fa','iw','ur'].includes(code)?'rtl':'ltr';
 if(NAVIGATION_STRINGS[code]){
  document.querySelectorAll('#tabs [data-tab-label]').forEach((label,index)=>{
   label.textContent=navigationLabels()[index+3];
   label.translate=false;
   label.classList.add('notranslate');
  });
 }
 applyUnifiedTabLabels();
 startJoliLocalizer(code);
 if(code!=='ru'&&globalThis.Translator){
  Translator.availability({sourceLanguage:'ru',targetLanguage:code}).then(state=>{
   if(state==='available')void translateOnDevice(code,false);
  }).catch(()=>{});
 }
}

let interfaceTranslator, translationObserver;
async function translateOnDevice(code,userAction){
 const language={sourceLanguage:'ru',targetLanguage:code};
 try{
  if(!globalThis.Translator||await Translator.availability(language)==='unavailable')throw Error('unavailable');
  interfaceTranslator=await Translator.create(language);
  const translated=new WeakMap(), phrases=new Map(), root=$('#app');
  let timer,working=false,again=false;
  const apply=async()=>{
   if(working){again=true;return}
   working=true;
   try{
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:node=>
     /[А-Яа-яЁё]/.test(node.data)&&!node.parentElement.closest('script,style,textarea,input,.notranslate,[translate="no"]')?
      NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
    const nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    for(const node of nodes){
     const source=node.data, text=source.trim();
     if(!node.isConnected||translated.get(node)===source||text.length>1000)continue;
     try{
      const localized=phrases.get(text)||await interfaceTranslator.translate(text);
      if(!localized||!node.isConnected||node.data!==source)continue;
      if(phrases.size<900)phrases.set(text,localized);
      const replacement=source.replace(text,()=>localized);
      translated.set(node,replacement);node.data=replacement;
     }catch{}
    }
   }finally{working=false;if(again){again=false;queue()}}
  };
  const queue=()=>{clearTimeout(timer);timer=setTimeout(apply,60)};
  translationObserver?.disconnect();
  translationObserver=new MutationObserver(queue);
  translationObserver.observe(root,{childList:true,subtree:true,characterData:true});
  queue();
 }catch{if(userAction)toast('Полный перевод на устройстве недоступен в этом браузере. Основные разделы уже переключены.')}
}

function setLang(code){
 if(!UI_LANGS.some(([value])=>value===code))return;
 const current=interfaceLanguage()[0];
 LS.set('lang',code);
 if(code===current){languageDialog.close();if(code!=='ru'&&!interfaceTranslator)void translateOnDevice(code,true);return}
 if(code==='ru'){
  if(languageDialog.dataset.returnTo==='near'){try{sessionStorage.setItem('joliday-language-return','near')}catch{}}
  location.reload();return;
 }
 translationObserver?.disconnect();interfaceTranslator?.destroy();interfaceTranslator=null;
 document.documentElement.lang=code==='iw'?'he':code;
 $('#app').dir=['ar','fa','iw','ur'].includes(code)?'rtl':'ltr';
 const returnTo=languageDialog.dataset.returnTo;
 languageDialog.close();
 if(returnTo==='near'&&T)VIEWS.near();
 else if(T&&SCR==='home')renderHome();
 else if(SCR==='land')renderLand();
 document.querySelectorAll('#tabs [data-tab-label]').forEach((label,index)=>{
  label.textContent=navigationLabels()[index+3];
  label.translate=false;label.classList.add('notranslate');
 });
 applyUnifiedTabLabels();
 startJoliLocalizer(code);
 void translateOnDevice(code,false);
}

function languageButton(returnTo=''){
 const [code,,native]=interfaceLanguage();
 return `<button type="button" class="j-lang-trigger notranslate" data-langpick="${returnTo}" aria-label="${esc(navigationLabels()[0])}" aria-haspopup="dialog">${tripIcon('globe')}<span lang="${esc(code==='iw'?'he':code)}" dir="auto">${esc(native||interfaceLanguage()[1])}</span></button>`;
}

const languageDialog=$('#interface-language');
function renderLang(returnTo=''){
 const [current]=interfaceLanguage(),[title,close,more]=navigationLabels();
 languageDialog.dataset.returnTo=returnTo;
 const options=languages=>languages.map(([code,name,native])=>
  `<button type="button" data-ui-lang="${esc(code)}" aria-pressed="${code===current}"><span>${esc(name)}${native&&native!==name?`<small lang="${code}" dir="auto">${esc(native)}</small>`:''}</span>${code===current?'<span aria-hidden="true">✓</span>':''}</button>`).join('');
 languageDialog.innerHTML=`<div class="j-lang-head"><h2 id="j-language-title" lang="${esc(current)}" dir="auto">${esc(title)}</h2>
  <button type="button" class="j-lang-close" data-lang-close aria-label="${esc(close)}" autofocus>✕</button></div>
  <div class="j-lang-list">${options(LANGS)}</div>
  <details class="j-lang-more"${OTHER_LANGS.some(([code])=>code===current)?' open':''}><summary lang="${esc(current)}" dir="auto">${esc(more)}</summary>
  <div class="j-lang-list">${options(OTHER_LANGS)}</div></details>`;
 languageDialog.showModal();
}
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-langpick]');
 if(trigger){renderLang(trigger.dataset.langpick);return}
 const option=event.target.closest('[data-ui-lang]');
 if(option){setLang(option.dataset.uiLang);return}
 if(event.target.closest('[data-lang-close]'))languageDialog.close();
});
/* ===================== Семейная комната (ntfy, шифрование) ===================== */
const enc=new TextEncoder(),dec=new TextDecoder();
const b64u=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
let RK=null,RTOP='',RSSE=null;
const validRoom=id=>typeof id==='string'&&/^(?:v2\.)?[A-Za-z0-9_-]{22}$/.test(id);
const newRoom=()=> 'v2.'+b64u(crypto.getRandomValues(new Uint8Array(16)));
async function room(){
 const trip=T;if(!trip)return;
 if(!validRoom(trip.room)){trip.room=newRoom();saveTrips()}
 if(RK?.id===trip.room)return;
 const id=trip.room, hash=value=>crypto.subtle.digest('SHA-256',enc.encode(value));
 const isV2=id.startsWith('v2.');
 const digest=await hash((isV2?'joliday:room:key:':'voyalo:')+id);
 const topicDigest=isV2?await hash('joliday:room:topic:'+id):digest;
 const key=await crypto.subtle.importKey('raw',digest,'AES-GCM',false,['encrypt','decrypt']);
 if(T===trip&&trip.room===id){RK={id,k:key};RTOP=(isV2?'jday':'voy')+b64u(topicDigest).replace(/[-_]/g,'').slice(0,22)}
}
/* ntfy.sh принимает сообщения только с серверов, не с сайтов: отправляем через свой сервер (адрес в index.html). */
const relayUrl=document.querySelector('meta[name="joliday-relay"]')?.content||'';
async function deliver(topic,kind,body,headers={}){
 if(!relayUrl)return false;
 try{
  const response=await fetch(relayUrl+'?'+new URLSearchParams({room:topic,kind}),{method:'POST',referrerPolicy:'no-referrer',body,headers,signal:AbortSignal.timeout(kind==='photo'?60000:15000)});
  return response.ok;
 }catch{return false}
}
const notifyTrip=(topic,options)=>deliver(topic,'notice',JSON.stringify(options));
async function seal(o,key=RK.k){const iv=crypto.getRandomValues(new Uint8Array(12));const c=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(o)));return b64u(iv)+'.'+b64u(c)}
async function open_(s,key=RK.k){
 if(typeof s!=='string'||s.length>20000||!/^[-_A-Za-z0-9]{16}\.[-_A-Za-z0-9]{22,}$/.test(s))throw Error('Invalid envelope');
 const [iv,data]=s.split('.');
 return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(iv)},key,ub64(data))));
}
const token=value=>typeof value==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(value);
function acceptedRoomMessage(m){
 if(!m||!token(m.id)||!token(m.uid)||!Number.isFinite(m.ts)||m.ts<0||m.ts>Date.now()+300000)return false;
 if(typeof m.n!=='string'||m.n.length>180||typeof m.e!=='string'||m.e.length>30)return false;
 const short=text=>typeof text==='string'&&text.length<=180;
 switch(m.k){
  case 't':return typeof m.t==='string'&&m.t.length<=2000;
  case 'loc':return validOfflinePoint(m);
  case 'sos':return m.lat==null&&m.lng==null||validOfflinePoint(m);
  case 'poll':return token(m.pid)&&short(m.q)&&Array.isArray(m.o)&&m.o.length>=2&&m.o.length<=4&&m.o.every(short);
  case 'vote':return token(m.pid)&&Number.isInteger(m.i)&&m.i>=0&&m.i<4;
  case 'exp':return short(m.who)&&short(m.what)&&/^[A-Z]{3}$/.test(m.cur)&&Number.isFinite(m.sum)&&m.sum>0&&Array.isArray(m.for)&&m.for.length>0&&m.for.length<=32&&m.for.every(short);
  default:return false;
 }
}
const MSGS=(trip=T)=>{
 const cached=LS.get('m_'+trip.id,[]);
 return Array.isArray(cached)?cached.filter(acceptedRoomMessage):[];
};
const setMSGS=(m,trip=T)=>LS.set('m_'+trip.id,m.slice(-600));
function me(trip=T){return LS.get('me_'+trip.id,null)}
async function send(o){
 const trip=T, user=me(trip);
 if(!user)return false;
 await room();
 if(T!==trip||RK?.id!==trip.room)return false;
 const key=RK.k, topic=RTOP;
 const message={...o,uid:user.uid,n:user.n,e:user.e,ts:Date.now(),id:b64u(crypto.getRandomValues(new Uint8Array(6)))};
 if(!acceptedRoomMessage(message)){toast('Проверьте длину и формат сообщения.');return false}
 setMSGS([...MSGS(trip),message],trip);
 onMsg();
 try{
  if(!await deliver(topic,'message',await seal(message,key)))throw new Error('message delivery');
  if(o.k==='t'||o.k==='poll'||o.k==='sos'){
   void notifyTrip(topic,{message:'Откройте JoliDay, чтобы посмотреть обновление.',priority:o.k==='sos'?5:3});
  }
  return true;
 }catch(error){
  message.pend=1;
  setMSGS(MSGS(trip).map(item=>item.id===message.id?message:item),trip);
  if(T===trip){toast('Сообщение сохранено на этом устройстве. Синхронизация повторится.');onMsg()}
  return false;
 }
}
async function sync(){
 const trip=T;
 if(!trip)return;
 await room();
 if(T!==trip||RK?.id!==trip.room)return;
 const topic=RTOP,key=RK.k,since=LS.get('since_'+trip.id,'12h'),received=[];
 try{
  const response=await fetch('https://ntfy.sh/'+topic+'/json?poll=1&since='+encodeURIComponent(since),{cache:'no-store'});
  if(!response.ok)throw new Error('fetch messages');
  let last=since;
  for(const line of (await response.text()).split('\n')){
   if(!line.trim())continue;
   try{
    const event=JSON.parse(line);
    if(event.event!=='message')continue;
    last=event.id;
    const message=await open_(event.message,key);
   if(acceptedRoomMessage(message))received.push(message);
   }catch(error){}
  }
  const messages=MSGS(trip);
  const ids=new Set(messages.map(message=>message.id));
  for(const message of received){
   if(message?.id&&!ids.has(message.id)){messages.push(message);ids.add(message.id)}
  }
  setMSGS(messages.sort((a,b)=>a.ts-b.ts),trip);
  LS.set('since_'+trip.id,last);
 }catch(error){}
 for(const saved of MSGS(trip).filter(message=>message.pend&&message.uid===me(trip)?.uid)){
  try{
   const message={...saved};
   delete message.pend;
   if(!await deliver(topic,'message',await seal(message,key)))break;
   setMSGS(MSGS(trip).map(item=>item.id===message.id?message:item),trip);
  }catch(error){break}
 }
 if(T===trip)onMsg();
}
function live(){
 const trip=T;
 room().then(()=>{
  if(T!==trip||RK?.id!==trip.room)return;
  if(RSSE)RSSE.close();
  const key=RK.k;
  try{
   RSSE=new EventSource('https://ntfy.sh/'+RTOP+'/sse');
   RSSE.onmessage=async event=>{
    if(T!==trip||RK?.id!==trip.room)return;
    try{
     const message=await open_(JSON.parse(event.data).message,key);
     const messages=MSGS(trip);
     if(!acceptedRoomMessage(message)||messages.some(item=>item.id===message.id))return;
     messages.push(message);
     setMSGS(messages,trip);
     if(T!==trip)return;
     const received=message.uid!==me(trip)?.uid;
     if(received&&message.k==='t')toast(message.e+' '+message.n+': '+String(message.t).slice(0,40));
     if(received&&message.k==='sos')showFull(`<div class="big">${esc(message.n)} просит помощи!</div>${message.lat?`<a class="act pri" href="${gdir(message.lat,message.lng)}" target="_blank">Маршрут</a>`:''}`);
     onMsg();
    }catch(error){}
   };
  }catch(error){}
 }).catch(()=>{});
}
let onMsgCb=null;function onMsg(){if(onMsgCb)onMsgCb()}
function pickMe(then){const P=T.people;page('👤 Кто вы?',`<p class="foot" style="margin-top:0">Выберите себя — так семья увидит, кто пишет.</p>${P.map((p,i)=>`<button class="trip" style="width:100%" data-meidx="${i}"><span class="f">${esc(p.e)}</span><div style="text-align:left"><b>${esc(p.n)}</b></div></button>`).join('')}`);$('#s-page').onclick=e=>{const b=e.target.closest('[data-meidx]');if(!b)return;const member=Number(b.dataset.meidx),p=P[member],prev=me();LS.set('me_'+T.id,{uid:prev?.member===member?prev.uid:b64u(crypto.getRandomValues(new Uint8Array(6))),n:p.n,e:p.e,member});history.back();setTimeout(then,80)}}
const need=(fn)=>()=>{if(!me())return pickMe(fn);fn()};
/* ---------- чат ---------- */
const hhmm=ts=>{const d=new Date(ts);return pad(d.getHours())+':'+pad(d.getMinutes())};
VIEWS.chat=need(function(){TABOF='chat';page('💬 Чат поездки',`<div class="li" style="font-size:13px"><b>🔒 Чат только для тех, у кого есть ссылка на поездку</b><small>Пригласить: «Поделиться» → отправить ссылку семье. Сообщения зашифрованы.</small></div><div id="chl"></div>
 <div class="qrow2"><button class="act" data-v="familyChoice">Семейный выбор</button><button class="act" data-v="poll">Быстрый опрос</button><button class="act" data-sendloc>📍 Я здесь</button><button class="act" data-v="exp">💰 Расход</button></div>
 <div class="chin"><input class="inp" id="chi" maxlength="2000" placeholder="Сообщение…"><button class="act pri" id="chs">➤</button></div><p class="foot">Получать уведомления, когда приложение закрыто: <button class="act" data-v="notif" style="padding:6px 10px">🔔 Включить</button></p>`,'chat');
 const draw=()=>{const el=$('#chl');if(!el)return;const L=MSGS().filter(m=>m.k!=='vote');const my=me().uid;el.innerHTML=L.slice(-150).map(m=>{const mine=m.uid===my;let body='';if(m.k==='t')body=esc(m.t);else if(m.k==='loc')body=`📍 Я здесь · <a href="${gm(m.lat,m.lng)}" target="_blank">Google Карты</a> · <a href="${gdir(m.lat,m.lng,'walking')}" target="_blank">маршрут</a>`;else if(m.k==='poll')body=pollHTML(m);else if(m.k==='exp')body=`💰 ${esc(m.what)} — <b>${fmtMoney(m.sum,m.cur)}</b>`;else if(m.k==='sos')body='🆘 <b>SOS!</b>'+(m.lat?` <a href="${gdir(m.lat,m.lng)}" target="_blank">маршрут</a>`:'');else return '';return `<div class="msg ${mine?'me':''}">${mine?'':`<span class="av">${esc(m.e)}</span>`}<div class="bub"><small>${mine?'':esc(m.n)+' · '}${hhmm(m.ts)}${m.pend?' ⏳':''}</small><div>${body}</div></div></div>`}).join('')||'<div class="empty">Пока тихо. Напишите первым 👋</div>';el.scrollIntoView({block:'end'})};
 onMsgCb=draw;draw();sync();live();
 const s=()=>{const v=$('#chi').value.trim();if(!v)return;$('#chi').value='';send({k:'t',t:v})};$('#chs').onclick=s;$('#chi').onkeydown=e=>{if(e.key==='Enter')s()}});
document.addEventListener('click',e=>{if(e.target.closest('[data-sendloc]')){if(!navigator.geolocation)return toast('Геолокация недоступна');const trip=T,user=me(trip)?.uid;toast('Определяем место…');navigator.geolocation.getCurrentPosition(p=>{if(T===trip&&me(trip)?.uid===user)void send({k:'loc',lat:+p.coords.latitude.toFixed(5),lng:+p.coords.longitude.toFixed(5),acc:Math.round(p.coords.accuracy)})},()=>toast('Разрешите доступ к геолокации'),{enableHighAccuracy:true,timeout:15000})}});
/* ---------- где наши ---------- */
const liveFamilyView=need(function(){page('👨‍👩‍👧 Где наши',`<p class="foot" style="margin-top:0">Последние отметки «Я здесь» от каждого. Нажмите «📍 Отметиться», чтобы все увидели вас.</p><button class="act pri" style="width:100%" data-sendloc>📍 Отметиться сейчас</button><div id="faml" style="margin-top:10px"></div>`);
 const draw=()=>{const el=$('#faml');if(!el)return;const last={};MSGS().filter(m=>m.k==='loc'||(m.k==='sos'&&validOfflinePoint(m))).forEach(m=>last[m.uid]=m);const my=Object.values(last).find(m=>m.uid===me().uid);const L=Object.values(last).sort((a,b)=>b.ts-a.ts);
  el.innerHTML=L.filter(validOfflinePoint).map(m=>{const ago=Math.max(0,Math.round((Date.now()-m.ts)/6e4));const d=my&&m!==my?dist(my.lat,my.lng,m.lat,m.lng):null;return `<div class="li"><b>${esc(m.e)} ${esc(m.n)}${m.uid===me().uid?' (вы)':''}</b><small>${ago<60?ago+' мин назад':Math.round(ago/60)+' ч назад'}${d!==null?' · '+dTxt(d)+' от вас':''} · ${dTxt(dist(HB().lat,HB().lng,m.lat,m.lng))} от отеля</small><div class="acts2"><a class="act pri" href="${gdir(m.lat,m.lng,'walking')}" target="_blank">🧭 Маршрут</a><a class="act" href="${gm(m.lat,m.lng)}" target="_blank">🗺️ Google Карты</a></div></div>`}).join('')||'<div class="empty">Пока никто не отмечался</div>'};
 onMsgCb=draw;draw();sync();live()});
VIEWS.fam=()=>isDemo(T)?showOfflineFamily():liveFamilyView();
VIEWS.famCheckin=liveFamilyView;
/* ---------- голосование ---------- */
function pollHTML(m){const v={};MSGS().filter(x=>x.k==='vote'&&x.pid===m.pid).forEach(x=>v[x.uid]=x);const vs=Object.values(v),tot=vs.length||1,mine=v[(me()||{}).uid];
 return `<div class="poll"><b>🗳️ ${esc(m.q)}</b>${m.o.map((o,i)=>{const w=vs.filter(x=>x.i===i);return `<button class="popt2 ${mine&&mine.i===i?'on':''}" data-vote="${m.pid}|${i}"><span class="pbar" style="width:${Math.round(w.length/tot*100)}%"></span><span class="ptx">${esc(o)}</span><span class="pct">${w.map(x=>x.e).join('')} ${w.length||''}</span></button>`}).join('')}<small>${vs.length} проголосовали</small></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vote]');if(!b)return;const[pid,i]=b.dataset.vote.split('|');send({k:'vote',pid,i:+i})});
VIEWS.poll=need(function(){const ideas=[...new Set([...((tc().pool&&tc().pool.d)||[]).sort((a,b)=>b.s-a.s).slice(0,8).map(x=>(KI[x.k]||'📍')+' '+x.n),'🏖️ Пляж','🏊 Бассейн в отеле','🛍️ Шопинг','🍽️ Ресторан','😴 Отдыхаем'])].slice(0,14);
 page('🗳️ Куда идём?',`<label class="lab">Вопрос</label><input class="inp" id="pq" maxlength="180" value="Куда идём сегодня?"><label class="lab">Варианты — нажмите идею или впишите</label><div class="pchips" id="pid">${ideas.map(x=>`<button data-pi="${esc(x)}">${esc(x)}</button>`).join('')}</div>${[1,2,3,4].map(i=>`<input class="inp popt" maxlength="180" style="margin-top:6px" placeholder="Вариант ${i}">`).join('')}<button class="act pri" style="width:100%;margin-top:12px" id="psend">📨 Отправить семье</button>`);
 $('#pid').onclick=e=>{const b=e.target.closest('[data-pi]');if(!b)return;const f=[...document.querySelectorAll('.popt')].find(x=>!x.value);if(f){f.value=b.dataset.pi;b.disabled=true}};
 $('#psend').onclick=()=>{const o=[...document.querySelectorAll('.popt')].map(x=>x.value.trim()).filter(Boolean);if(o.length<2)return toast('Нужно 2 варианта');send({k:'poll',q:$('#pq').value.trim()||'Куда идём?',o,pid:b64u(crypto.getRandomValues(new Uint8Array(6)))});history.back();setTimeout(VIEWS.chat,80)}});
/* ---------- расходы ---------- */
const fmtMoney=(s,c)=>(+s).toLocaleString('ru',{maximumFractionDigits:2})+' '+c;
function toHome(s,c){const hc=homeCur();if(c===hc)return +s;const r=tc().rates&&tc().rates.r[c];return r?s/r:null}
VIEWS.exp=need(function(){const dc=destCur()||homeCur(),hc=homeCur();const P=T.people.filter(p=>p.age==='a'||p.age==='14');
 page('💰 Общие расходы',`<div class="card"><label class="lab" style="margin-top:0">Кто заплатил</label><select class="inp" id="ew">${P.map(p=>`<option>${esc(p.n)}</option>`).join('')}</select><label class="lab">За что</label><input class="inp" id="ewh" maxlength="180" placeholder="Такси, ужин, экскурсия…"><div class="row"><div><label class="lab">Сумма</label><input class="inp" id="es" type="number" inputmode="decimal"></div><div><label class="lab">Валюта</label><select class="inp" id="ec"><option>${dc}</option>${dc!==hc?`<option>${hc}</option>`:''}<option>USD</option></select></div></div><label class="lab">Делим между</label><div class="pchips" id="efor">${P.map(p=>`<button class="on" data-ef="${esc(p.n)}">${esc(p.e)} ${esc(p.n)}</button>`).join('')}</div><button class="act pri" style="width:100%;margin-top:12px" id="eadd">＋ Добавить расход</button></div><div id="ebal"></div><div id="elist"></div>`);
 $('#efor').onclick=e=>{const b=e.target.closest('[data-ef]');if(b)b.classList.toggle('on')};
 $('#eadd').onclick=()=>{const sum=+$('#es').value;if(!sum)return toast('Введите сумму');const f=[...document.querySelectorAll('[data-ef].on')].map(b=>b.dataset.ef);if(!f.length)return toast('Выберите, между кем делить');send({k:'exp',who:$('#ew').value,what:$('#ewh').value.trim()||'Расход',sum,cur:$('#ec').value,for:f});$('#es').value='';$('#ewh').value='';toast('Добавлено')};
 const draw=()=>{const E=MSGS().filter(m=>m.k==='exp'&&!m.del);const bal={};let tot=0,miss=0;E.forEach(x=>{const v=toHome(x.sum,x.cur);if(v===null){miss++;return}tot+=v;bal[x.who]=(bal[x.who]||0)+v;x.for.forEach(n=>bal[n]=(bal[n]||0)-v/x.for.length)});
  const pos=Object.entries(bal).filter(x=>x[1]>.5).sort((a,b)=>b[1]-a[1]),neg=Object.entries(bal).filter(x=>x[1]<-.5).sort((a,b)=>a[1]-b[1]);const tr=[];let i=0,j=0;const P2=pos.map(x=>[...x]),N2=neg.map(x=>[...x]);while(i<P2.length&&j<N2.length){const a=Math.min(P2[i][1],-N2[j][1]);tr.push([N2[j][0],P2[i][0],a]);P2[i][1]-=a;N2[j][1]+=a;if(P2[i][1]<.5)i++;if(N2[j][1]>-.5)j++}
  const el=$('#ebal');if(!el)return;el.innerHTML=E.length?`<div class="card"><b>Итого: ${fmtMoney(Math.round(tot),hc)}</b>${tr.length?tr.map(([a,b,s])=>`<p style="margin:6px 0 0;font-weight:700">➡️ ${esc(a)} → ${esc(b)}: ${fmtMoney(Math.round(s),hc)}</p>`).join(''):'<p style="margin:6px 0 0">Все в расчёте 👍</p>'}${miss?'<small>Часть расходов без курса — нужен интернет</small>':''}</div>`:'';
  $('#elist').innerHTML=E.slice().reverse().map(x=>`<div class="li"><b>${esc(x.what)} — ${fmtMoney(x.sum,x.cur)}</b><small>Платил(а) ${esc(x.who)} · делим на ${x.for.length} · ${new Date(x.ts).toLocaleDateString('ru')}</small></div>`).join('')};
 onMsgCb=draw;draw();sync()});
/* ---------- уведомления и напоминания ---------- */
VIEWS.notif=function(){const trip=T;room().then(()=>{if(T!==trip||RK?.id!==trip.room)return;const topic=RTOP,nt=topic+'n';page('🔔 Уведомления',`<div class="li"><b>1. Установите бесплатное приложение ntfy</b><div class="acts2"><a class="act" href="https://apps.apple.com/app/ntfy/id1625396347" target="_blank"> iPhone</a><a class="act" href="https://play.google.com/store/apps/details?id=io.heckel.ntfy" target="_blank">🤖 Android</a></div></div>
 <div class="li"><b>2. Подпишитесь на вашу поездку</b><small>В ntfy нажмите «+» и вставьте название:</small><p class="notranslate" style="font-family:monospace;font-size:15px;word-break:break-all;background:#f5f2ec;padding:8px;border-radius:10px">${nt}</p><button class="act pri" style="width:100%" id="ncp">📋 Скопировать название</button></div>
 <div class="li"><b>3. Поставьте напоминания о рейсе</b><small>Подписчики получат нейтральное напоминание. Номера рейсов и содержание сообщений остаются в JoliDay. Сервис принимает напоминания максимум на 3 дня вперёд — нажмите ещё раз ближе к обратному рейсу.</small><button class="act pri" style="width:100%;margin-top:8px" id="nrem">⏰ Поставить напоминания</button><p id="nremm" class="foot"></p></div>
 <button class="act" style="width:100%" id="ntest">🔔 Проверить — прислать тест</button>`);
 $('#ncp').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(nt).then(()=>toast('Скопировано'));
 $('#ntest').onclick=()=>notifyTrip(topic,{message:'Проверка уведомлений JoliDay.'}).then(ok=>toast(ok?'Отправили':'Не удалось отправить уведомление'));
 $('#nrem').onclick=async()=>{
  const R=[],now=Date.now();
  if(trip.out.dep){
   const ts=zoned(trip.out.dep,trip.home.tz);R.push(ts-3*864e5,ts-5*3600e3,ts-90*6e4);
  }
  if(trip.back.dep){
   const ts=zoned(trip.back.dep,trip.dest.tz);R.push(ts-20*3600e3,ts-5*3600e3,ts-90*6e4);
  }
  const ok=R.filter(ts=>ts>now+6e4&&ts-now<70*3600e3),later=R.filter(ts=>ts-now>=70*3600e3).length;
  let n=0;
  for(const time of ok)if(await notifyTrip(topic,{message:'Проверьте напоминание о поездке в JoliDay.',priority:5,delay:String(Math.floor(time/1000))}))n++;
  if(!$('#nremm')||T!==trip)return;
  $('#nremm').textContent=(R.length?`Поставлено: ${n}.`:'Добавьте рейсы в поездку — тогда появятся напоминания.')+(later?` Ещё ${later} — позже, нажмите снова за 2–3 дня.`:'')}})};
/* ---------- туры на день (любой город) ---------- */
VIEWS.tours=function(){const c=T.dest.name,eng=cityGuide(T.dest)?.en||tc().enName||c,en=encodeURIComponent,sea=!!tc().marine,kids=T.people.some(p=>p.age!=='a');
 const TY=[...(cityGuide(T.dest)?.tours||[]),['🗺️','Обзорная экскурсия по городу','city tour'],sea&&['🚤','Морская прогулка и острова','boat trip islands'],kids&&['🧸','С детьми: зоопарк, аквапарк, океанариум','family kids'],['🍜','Гастротур — местная кухня','food tour'],['🏛️','Музеи и билеты без очереди','tickets museum'],['🌅','Закат и вечерние прогулки','sunset tour'],!cityGuide(T.dest)&&['🌿','Природа: водопады, горы, парки','nature day trip'],['🎭','Шоу и развлечения','show tickets']].filter(Boolean);
 page('🚤 Туры и экскурсии',`<div class="li"><b>💡 Как не переплатить</b><p>Сравните цену на 2–3 сайтах и у уличных агентств. Спросите: входит ли трансфер от вашего отеля, детская цена, бесплатная отмена при плохой погоде.</p></div>${TY.map(([e,t,q])=>`<div class="li"><b>${e} ${t}</b><div class="tc-l"><a class="act" href="https://www.klook.com/search/result/?query=${en(eng+' '+q)}" target="_blank">Klook</a><a class="act" href="https://www.getyourguide.com/s/?q=${en(eng+' '+q)}" target="_blank">GetYourGuide</a><a class="act" href="https://www.viator.com/searchResults/all?text=${en(eng+' '+q)}" target="_blank">Viator</a><a class="act" href="https://www.tripadvisor.com/Search?q=${en(eng+' '+q)}" target="_blank">Tripadvisor</a></div></div>`).join('')}
 <div class="li"><b>🇷🇺 На русском языке</b><div class="tc-l"><a class="act" href="https://www.google.com/search?q=${en('экскурсии '+c+' на русском sputnik8 OR tripster')}" target="_blank">Спутник8 / Трипстер</a><a class="act" href="https://www.google.com/search?q=${en('экскурсии '+c+' отзывы цены')}" target="_blank">Отзывы и цены</a></div></div>`)};
/* ---------- PDF для печати ---------- */
VIEWS.print=function(){const P=tc().pool?buildPlan():[];const h=T.hotel||{};const w=window.open('','_blank');if(!w)return toast('Разрешите всплывающие окна');
 w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>JoliDay · ${esc(T.dest.name)}</title><style>body{font:14px/1.45 system-ui,sans-serif;margin:24px;color:#111}h1{margin:0 0 4px}h2{margin:18px 0 6px;font-size:17px;border-bottom:2px solid #7048e8}table{border-collapse:collapse;width:100%}td{padding:4px 6px;border-bottom:1px solid #ddd;vertical-align:top}.big{font-size:20px;font-weight:700}@media print{button{display:none}}</style></head><body>
 <button id="j-print" style="padding:10px 16px;font-size:16px;margin-bottom:12px">🖨️ Печать / сохранить PDF</button><h1>${flagE(T.dest.cc)} ${esc(T.dest.name)}</h1><div>${fmtD(T.from)} — ${fmtD(T.to)} · ${esc(T.people.map(p=>p.n).join(', '))}</div>
 <h2>🏨 Отель — показать таксисту</h2><div class="big">${esc(h.name||'')}</div><div>${esc(h.addr||'')}</div>
 <h2>✈️ Рейсы</h2><table>${T.out.dep?`<tr><td>Туда</td><td>${esc(T.out.no)}</td><td>${esc(T.out.dep.replace('T',' '))} → ${esc(T.out.arr.replace('T',' '))}</td></tr>`:''}${T.back.dep?`<tr><td>Обратно</td><td>${esc(T.back.no)}</td><td>${esc(T.back.dep.replace('T',' '))} → ${esc(T.back.arr.replace('T',' '))}</td></tr>`:''}</table>
 <h2>🆘 Экстренные номера</h2><p>${esc(emergNotice())}</p>${emergSources()}${emergList().length?'':'<p>Для этой страны нет проверенного номера в справочнике.</p>'}<table>${emergList().map(([n,t])=>`<tr><td>${esc(n)}</td><td class="big">${t}</td></tr>`).join('')}${T.op?`<tr><td>${esc(T.op.name)}</td><td class="big">${esc(T.op.tel)}</td></tr>`:''}</table>
 ${P.length?`<h2>🗓️ Программа</h2><table>${P.map((d,i)=>`<tr><td><b>День ${i+1}</b><br>${fmtD(d.s)}</td><td>${d.sl.map(s=>`${s[0]} <b>${esc(s[1])}:</b> ${esc(s[2])}`).join('<br>')}</td></tr>`).join('')}</table>`:''}
 <h2>🗣️ Фразы</h2><table>${(PK()?PK().ph:GEN_PH).map(x=>`<tr><td>${esc(x[0])}</td><td class="big">${esc(x[1])}</td><td>${esc(x[2])}</td></tr>`).join('')}</table><p style="color:#888">Создано в JoliDay</p></body></html>`);w.document.close();w.opener=null;w.document.getElementById("j-print").onclick=()=>w.print()};

/* ===================== Город: фото, факты ===================== */
async function cityWiki(){const c=tc();if(c.city&&c.city.v===5)return;const nm=T.dest.name,cn=cName(T.dest.cc);const S=async(l,t)=>J(`https://${l}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(t)}`).catch(()=>null);
 let w=await S('ru',nm);if(!w||w.type==='disambiguation'||!w.extract)w=await S('ru',nm+' (город)');if(!w||!w.extract)w=await S('en',nm);
 const k=await S('ru',cn);
 c.city={v:5,x:w?.extract||'',cx:k?.extract||''};saveTrips()}
function factsAll(){const c=tc(),p=PK();const sp=t=>(t||'').replace(/\([^)]*\)/g,'').split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(s=>s.length>45&&s.length<230);
 const city=sp(c.city&&c.city.x).map(s=>'🏙️ '+s),ctry=sp(c.city&&c.city.cx).map(s=>'🌍 '+s),pk=(p?p.facts:[]).map(s=>'💡 '+s);const out=[];const mx=Math.max(city.length,ctry.length,pk.length);for(let i=0;i<mx;i++){if(city[i])out.push(city[i]);if(pk[i])out.push(pk[i]);if(ctry[i])out.push(ctry[i])}return out}
let factOff=0;
function factCard(){const F=factsAll();if(!F.length)return '';const i=(Math.floor(Date.now()/72e5)+factOff)%F.length;return `<button class="card fact" data-fact style="margin-top:12px;width:100%;text-align:left"><b style="color:var(--c1)">💡 Знаете ли вы? <small style="color:var(--mut);font-weight:700">· меняется каждые 2 часа · нажмите — следующий</small></b><p style="margin:6px 0 0;font-weight:600;line-height:1.45">${esc(F[i])}</p></button>`}
document.addEventListener('click',e=>{const f=e.target.closest('[data-fact]');if(f){factOff++;f.outerHTML=factCard()}});
setInterval(()=>{const f=document.querySelector('[data-fact]');if(f&&SCR==='home'){factOff=0;f.outerHTML=factCard()}},6e5);
/* ===================== Что взять: погода на даты + аптечка + особенности страны ===================== */
const PLUG={TH:'A, B, C, O · 220 В',TR:'C, F · 230 В',AE:'G (британская) · 230 В',EG:'C, F · 220 В',VN:'A, C · 220 В',GE:'C, F · 220 В',US:'A, B · 120 В',CA:'A, B · 120 В',IT:'C, F, L · 230 В',ES:'C, F · 230 В',FR:'C, E · 230 В',ID:'C, F · 230 В',CN:'A, C, I · 220 В',MV:'G, D · 230 В',GB:'G · 230 В',IE:'G · 230 В',CY:'G · 240 В',MT:'G · 230 В',SG:'G · 230 В',MY:'G · 240 В',HK:'G · 220 В',IN:'C, D, M · 230 В',LK:'D, G · 230 В',JP:'A, B · 100 В',KR:'C, F · 220 В',AU:'I · 230 В',CH:'C, J · 230 В',IL:'C, H · 230 В',SA:'G · 230 В',QA:'G · 240 В',BR:'C, N · 127/220 В',MX:'A, B · 127 В',KZ:'C, F · 220 В',RU:'C, F · 220 В',UZ:'C, F · 220 В',KG:'C, F · 220 В',AZ:'C, F · 220 В',AM:'C, F · 220 В',DE:'C, F · 230 В',GR:'C, F · 230 В',ME:'C, F · 230 В',CZ:'C, E · 230 В',ZA:'C, D, M, N · 230 В',MA:'C, E · 220 В',TN:'C, E · 230 В'};
const TROPIC='TH VN ID MV LK IN MY PH KH LA MM BR MX CU DO TZ KE MU SC EG BD NP CO PE EC CR PA JM'.split(' ');
const MEDNOTE={AE:'В ОАЭ строгие правила ввоза лекарств: препараты с кодеином, сильные обезболивающие, снотворные и некоторые успокоительные могут быть запрещены без рецепта. Берите рецепт на английском и оригинальные упаковки, сверьтесь с официальным списком перед поездкой.',QA:'Как в ОАЭ: рецептурные и «сильные» лекарства — только с рецептом на английском.',SA:'Как в ОАЭ: рецептурные и «сильные» лекарства — только с рецептом на английском.',JP:'В Японии запрещены лекарства с псевдоэфедрином (многие средства от насморка и простуды) — проверьте состав.',SG:'В Сингапуре строгие правила ввоза лекарств — рецептурные только с рецептом.',CN:'Рецептурные лекарства — с рецептом; в Китае может не быть привычных препаратов, берите запас.',ID:'На Бали ввоз некоторых рецептурных лекарств ограничен — берите рецепт.',TH:'Некоторые лекарства (с кодеином, сильные снотворные) в Таиланд можно ввозить только с рецептом.'};
const CDCSLUG=cc=>({US:null,AE:'united-arab-emirates',GB:'united-kingdom',KR:'south-korea',CZ:'czechia',DO:'dominican-republic',ZA:'south-africa',LK:'sri-lanka',CR:'costa-rica'})[cc]??(cName(cc)&&new Intl.DisplayNames(['en'],{type:'region'}).of(cc).toLowerCase().replace(/[^a-z]+/g,'-'));
function tripWeather(){const days=[];for(let s=T.from;s<=T.to;s=addD(s,1))days.push(s);const F=days.map(s=>fcDay(s)).filter(Boolean),A=days.map(s=>archDay(s)).filter(Boolean);const src=F.length?F:A;if(!src.length)return null;
 return{mx:Math.max(...src.map(x=>x.mx)),mn:Math.min(...src.map(x=>x.mn)),rain:F.length?F.filter(x=>x.p>=50).length:A.filter(x=>x.r>2).length,uv:F.length?Math.max(...F.map(x=>x.uv||0)):null,fc:!!F.length,n:src.length}}
VIEWS.pack=function(){const kids=T.people.filter(p=>p.age!=='a'),baby=T.people.some(p=>p.age==='0'),cc=T.dest.cc;const W2=tripWeather();const sea=!!tc().marine;
 const hot=W2?W2.mx>=27:Math.abs(T.dest.lat)<28,warm=W2?W2.mx>=20:false,cold=W2?W2.mn<8:false,frost=W2?W2.mn<=0:false,rain=W2?W2.rain>=2:false,uv=W2&&W2.uv?W2.uv>=7:hot;
 const G={'📄 Документы':['🛂 Загранпаспорта всех (срок — минимум 6 месяцев после поездки)','🎫 Билеты, ваучер и страховка — сохранённые копии','🩺 Страховка — номер полиса в телефоне','💳 Две карты разных банков и немного наличных'],
  '👕 Одежда по погоде':[],'💊 Аптечка':['🌡️ Жаропонижающее (детское — по возрасту)','🤕 Обезболивающее','🚽 От диареи и энтеросорбент','🧂 Соли для регидратации','🤧 Антигистаминное (от аллергии)','🚤 От укачивания','🩹 Пластыри, антисептик, бинт','👁️ Капли для глаз и ушей','🌡️ Градусник'],
  '🔌 Техника':[`🔌 Переходник для розеток: ${PLUG[cc]||'уточните тип розеток'}`,'🔋 Пауэрбанк — только в ручную кладь','🎧 Наушники','📲 JoliDay на экране «Домой» + «Скачать для офлайна»']};
 const C=G['👕 Одежда по погоде'];if(hot)C.push('👕 Лёгкая одежда из хлопка и льна','👒 Панамы и кепки','🩴 Сандалии и шлёпанцы');if(warm&&!hot)C.push('🧥 Лёгкая куртка или ветровка на вечер','👟 Удобная обувь для прогулок');if(cold)C.push('🧥 Тёплая куртка','🧶 Свитер или флис','🧣 Шапка и шарф');if(frost)C.push('🧤 Перчатки','🥾 Тёплая непромокаемая обувь');if(rain)C.push('☔ Компактный зонт или дождевик');if(sea)C.push('🩱 Купальники (по 2 на человека)','🏖️ Пляжное полотенце','🤿 Маска для снорклинга');C.push('👟 Удобная обувь для прогулок');
 const M=G['💊 Аптечка'];if(uv||hot)M.push('🧴 Солнцезащитный крем SPF 50+','🧴 Средство после загара (пантенол / алоэ)');if(TROPIC.includes(cc)||hot)M.push('🦟 Репеллент от комаров (особенно для детей)','🐜 Средство от зуда после укусов');if(sea)M.push('🌊 Капли для ушей после моря');
 if(kids.length)G['🧸 Детям']=['🧸 Любимая игрушка для сна','🎧 Мультики и игры офлайн на дорогу','🍪 Перекус и вода в самолёт','🦺 Нарукавники или жилет',...(baby?['🍼 Бутылочки и смесь','🧷 Подгузники на 2 дня в ручную кладь','🚼 Лёгкая коляска','🧻 Влажные салфетки']:[])];
 const wtxt=W2?`${W2.fc?'Прогноз на ваши даты':'Так было в эти даты в прошлом году'}: днём до ${W2.mx}°, ночью от ${W2.mn}°${W2.rain?`, дождливых дней: ${W2.rain}`:''}${W2.uv?`, УФ до ${Math.round(W2.uv)}`:''}.`:'Погода на ваши даты появится с интернетом.';
 const slug=CDCSLUG(cc);let i=0;
 page('🧳 Что взять с собой',`<div class="card"><b>☀️ Погода на ваши даты</b><p style="margin:6px 0 0;font-weight:600">${wtxt}</p></div>
 <div class="li" style="background:#fff4e6"><b>🩺 Здоровье и прививки</b><p>Обязательных прививок для большинства туристических стран нет, но рекомендации зависят от страны и возраста детей. За 4–6 недель до поездки покажите маршрут педиатру или терапевту.${TROPIC.includes(cc)?' Для тропиков врачи часто советуют проверить прививки от гепатита A и брюшного тифа, а также защиту от комаров (лихорадка денге).':''}</p>${slug?`<a class="act" style="width:100%;margin-top:6px" href="https://wwwnc.cdc.gov/travel/destinations/traveler/none/${slug}" target="_blank">📋 Рекомендации для туристов: ${esc(cName(cc))} (CDC)</a>`:''}${MEDNOTE[cc]?`<p style="margin-top:8px;font-weight:700">⚠️ ${MEDNOTE[cc]}</p>`:''}<p style="margin-top:6px">Везите лекарства в оригинальных упаковках, рецептурные — с рецептом на английском.</p></div>
 ${Object.entries(G).filter(([,L])=>L.length).map(([h,L])=>`<div class="sec">${h}</div>`+ckl('pk'+(i++),L)).join('')}<p class="foot">Список собран по прогнозу на ваши даты и составу семьи. Галочки сохраняются.</p>`)};
/* ===================== Красивые места (фото) ===================== */
VIEWS.pretty=function(){
 const c=tc();
 const sights=(c.sights||[]).map(item=>({n:item.t,lat:item.lat,lng:item.lng,source:`https://${item.l==='en'?'en':'ru'}.wikipedia.org/wiki/${encodeURIComponent(item.t)}`}));
 const known=new Set(sights.map(item=>item.n));
 const nearby=(c.pool?.d||[]).filter(item=>!known.has(item.n)).sort((a,b)=>b.s-a.s);
 const guided=cityHighlights(T);
 const all=[...guided,...[...sights,...nearby].filter(item=>!item.guide&&suggestedPlace(item.n)&&!guided.some(g=>g.n===item.n||dist(g.lat,g.lng,item.lat,item.lng)<90))].slice(0,35);
 page('Красивые места',`${cityGuide(T.dest)?`<div class="j-pretty-photos">${cityGuide(T.dest).photos.map(photo=>`<figure><img src="${photo.src}" alt="${esc(photo.name)}" loading="lazy" decoding="async"><figcaption>${photo.name}<small class="notranslate">${photoCredit(photo)}</small></figcaption></figure>`).join('')}</div>`:''}
 ${all.length?all.map(item=>`<div class="li"><b>${esc(item.n)}</b>${item.x?`<p>${esc(item.x)}</p>`:''}${pbtns(item)}
 <a class="act" href="${item.source||'https://commons.wikimedia.org/w/index.php?title=Special%3ASearch&amp;ns6=1&amp;search='+encodeURIComponent(item.n+' '+T.dest.name)}" target="_blank" rel="noopener noreferrer">Источник ↗</a></div>`).join(''):'<div class="empty">Места рядом появятся после загрузки данных</div>'}`);
};
/* ===================== Билеты, сайт, телефон у мест ===================== */
function bookBtns(o){const q=encodeURIComponent((o.local||o.n)+' '+T.dest.name);const out=[];const website=publicWebsite(o.web)||(!o.web?.includes(':')?publicWebsite('https://'+(o.web||'')):'');if(website)out.push(`<a class="act" href="${esc(website)}" target="_blank" rel="noopener">🌐 Сайт</a>`);if(o.tel)out.push(`<a class="act" href="tel:${esc(String(o.tel).split(/[;,]/)[0].replace(/[^\d+]/g,''))}">📞 Позвонить</a>`);if(o.book!==false)out.push(`<a class="act" href="https://www.google.com/search?q=${q}+${encodeURIComponent(o.k==='food'||o.a==='restaurant'?'бронь столика':'билеты купить')}" target="_blank">${o.k==='food'||o.a==='restaurant'||o.a==='cafe'?'🍽️ Забронировать':'🎟️ Билеты'}</a>`);out.push(`<a class="act" href="https://www.google.com/search?tbm=isch&q=${q}" target="_blank">📷 Фото</a>`);return `<div class="acts" style="grid-template-columns:repeat(${Math.min(4,out.length)},minmax(0,1fr))">${out.join('')}</div>`}
/* ===================== Офлайн ===================== */
function netBanner(){let b=document.getElementById('netb');if(!b){b=document.createElement('div');b.id='netb';b.textContent='📴 Нет интернета — работаем на сохранённых данных';$('#app').appendChild(b)}b.style.display=navigator.onLine?'none':'block'}
addEventListener('online',()=>{netBanner();if(T)sync&&sync()});addEventListener('offline',netBanner);setTimeout(netBanner,500);

/* ===================== Экономия трафика ===================== */
function ecoAuto(){const c=navigator.connection||{};return !!(c.saveData||/(^|-)2g/.test(c.effectiveType||''))}
const ECO=()=>{const s=LS.get('eco','auto');return s==='on'||(s==='auto'&&ecoAuto())};
VIEWS.eco=function(){const s=LS.get('eco','auto');page('🪶 Лёгкий режим',`<div class="card"><b>Экономия интернета</b><p style="margin:6px 0 0;font-weight:600">В лёгком режиме фото и карта загружаются только по нажатию, а данные обновляются реже. Всё остальное работает так же.</p></div>
 ${[['auto','⚙️ Автоматически','Включается сам при медленном интернете или «экономии трафика» в телефоне'],['on','🪶 Всегда лёгкий','Минимум трафика — для роуминга и плохой связи'],['off','🖼️ Полный','Фото и карты сразу']].map(([k,t,d])=>`<button class="trip ${s===k?'on':''}" style="width:100%" data-eco="${k}"><div style="text-align:left"><b>${t}</b><small>${d}</small></div></button>`).join('')}
 <div class="li"><b>Сейчас: ${ECO()?'🪶 лёгкий режим':'🖼️ полный режим'}</b><small>Основные файлы приложения сохраняются в браузере. Места, программа, документы и игры не тратят интернет после первой загрузки.</small></div>
 <button class="act pri" style="width:100%" data-v="offline">⬇️ Скачать всё по Wi‑Fi для офлайна</button>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-eco]');if(b){LS.set('eco',b.dataset.eco);history.back();setTimeout(VIEWS.eco,80)}});

/* ===================== Данные по странам: правила, покупки, фразы ===================== */
const RULES={UZ:['💊 Сильные лекарства (кодеин, трамадол, снотворные) — только с рецептом и в оригинальной упаковке.','🛂 Регистрация иностранцев: отель делает её сам. Если живёте в квартире, спросите хозяина.','🚁 Дроны без специального разрешения ввозить нельзя.','🏺 Антиквариат и старинные вещи вывозят только с разрешением.','🕌 В мечетях и мавзолеях — скромная одежда и тишина.'],
KZ:['💊 Наркотики, включая лёгкие, — уголовная ответственность. Сильные лекарства (кодеин, трамадол, снотворные) — только с рецептом и в оригинальной упаковке.','🛂 Регистрация иностранцев: отель делает её автоматически. Если живёте в квартире — хозяин должен зарегистрировать вас в течение 3 рабочих дней.','🚭 Курить и пить алкоголь в общественных местах (парки, остановки, улицы) — штраф. Вейпы продаются только с 21 года.','🚗 За рулём — ноль промилле. Улицу переходят только по зебре и на зелёный — штрафуют.','📸 Не фотографируйте военные объекты, пограничников и полицию.','🏔️ В горах ходите только по маршрутам; в погранзону нужен пропуск.','🗑️ Мусор на улице и в горах — штраф.'],
TH:['👑 Неуважение к королю и королевской семье — уголовная статья, вплоть до тюрьмы. Не шутите и не наступайте на купюры с портретом.','🚭 Электронные сигареты и вейпы запрещены — ввоз и использование, крупные штрафы.','💊 Наркотики — очень суровые наказания. Каннабис можно только в лицензированных местах, курить на улице нельзя.','🛕 В храм — закрытые плечи и колени, обувь снимают. Не трогайте Будду и не поворачивайтесь к нему спиной для селфи.','🍺 Алкоголь продают 11:00–14:00 и 17:00–24:00; в буддийские праздники — не продают.','🐠 Нельзя кормить рыб, трогать кораллы и брать ракушки в нацпарках — штраф.','🚬 На многих пляжах курение запрещено — штраф.'],
 AE:['💑 Поцелуи и объятия на людях запрещены, за руки держаться можно.','🍷 Алкоголь — только в отелях и лицензированных местах. Быть пьяным на улице — арест.','📸 Нельзя фотографировать людей (особенно женщин) без разрешения и госучреждения.','🤬 Ругательства и грубые жесты, в том числе в соцсетях и мессенджерах, — штрафы и арест.','🌙 В Рамадан днём не едят и не пьют на улице — из уважения.','💊 Наркотики — даже следы в анализах = тюрьма. Лекарства с кодеином — только с рецептом.','👗 В ТЦ и мечетях — скромная одежда, плечи и колени закрыты.'],
 TR:['🇹🇷 Оскорбление Ататюрка, турецкого флага и государства — уголовная статья.','🏺 Вывоз антиквариата, старых монет и даже камней с раскопок запрещён — проверяют на таможне.','🕌 В мечеть — плечи и колени закрыты, женщинам платок, обувь снимают. Не заходите во время намаза.','📸 Нельзя снимать военные объекты.','💊 Наркотики — длительные сроки.'],
 EG:['🐚 Вывоз кораллов, ракушек и камней с пляжа запрещён — штрафы на таможне.','🚁 Дроны запрещены — их изымают в аэропорту.','📸 Нельзя снимать военные объекты, полицию, мосты и Суэцкий канал.','🏺 Вывоз антиквариата запрещён — сохраняйте чеки на сувениры.','🤿 Не трогайте кораллы и рыб — штраф.'],
 VN:['💊 Наркотики — вплоть до смертной казни.','🚁 Дроны — только с разрешением.','📸 Нельзя снимать военные объекты и пограничные зоны.','🛵 Без прав категории A кататься на мопеде нельзя — страховка не покроет аварию.','🏛️ Неуважение к флагу и руководству страны — наказуемо.'],
 GE:['🏔️ В Абхазию и Южную Осетию нельзя въезжать со стороны России — это нарушение закона Грузии.','⛪ В церковь — женщинам платок и юбка, мужчинам без шорт.','🚗 Ремень безопасности обязателен, штрафы за превышение приходят по камерам.'],
 US:['🍺 Алкоголь — с 21 года; открытая бутылка на улице запрещена.','🚗 Детей нельзя оставлять одних в машине и в номере — это преступление.','🚸 Переходите только на зелёный — штраф за «jaywalking».','🚬 Курение во многих общественных местах и парках запрещено.','💵 Чаевые 18–20% — фактически обязательны.'],
 IT:['🪑 В Риме нельзя сидеть на Испанской лестнице и купаться в фонтанах — штрафы.','🛶 В Венеции нельзя купаться в каналах, есть на ступенях и ходить в купальнике по городу.','👜 Покупка подделок у уличных продавцов — штраф для покупателя.','⛪ В соборы — плечи и колени закрыты.'],
 ES:['👙 В Барселоне и ряде городов ходить в купальнике вне пляжа — штраф.','🍺 Распитие алкоголя на улице во многих городах запрещено.','👜 Покупка подделок у уличных продавцов — штраф.'],
 FR:['🧕 Закрывать лицо в общественных местах (никаб, балаклава) запрещено законом — штраф.','🍷 В некоторых районах запрещено пить алкоголь на улице.','👜 Покупка подделок — штраф и конфискация.','🚇 Проезд без билета — штраф на месте.'],
 ID:['💊 Наркотики — вплоть до смертной казни.','🛕 На Бали нельзя забираться на святыни и храмы, во время месячных в храм не заходят.','🔇 В Ньепи (день тишины на Бали) нельзя выходить на улицу — всё закрыто, даже аэропорт.','🚁 Дроны у храмов — запрещены.','🤝 Не трогайте голову людей и не передавайте вещи левой рукой.'],
 CN:['🌐 Google, WhatsApp, Instagram заблокированы — заранее скачайте офлайн-карты и мессенджеры, которые работают.','🪪 Паспорт всегда носите с собой — его могут проверить.','💊 Наркотики — вплоть до смертной казни.','📸 Нельзя снимать военных и полицию.','🗣️ Политические темы в публичных местах лучше не обсуждать.'],
 MV:['🍷 Ввоз алкоголя, свинины и порнографии запрещён — изымают в аэропорту.','👙 На местных (не курортных) островах — закрытая одежда, бикини только на пляжах для туристов.','🐢 Нельзя трогать кораллы, черепах и брать ракушки.','🕌 В пятницу днём многое закрыто на время молитвы.']};
const GENRULES=['💊 Наркотики в большинстве стран — суровые наказания, даже за малое количество.','📸 Не снимайте военные объекты, полицию, аэропорты без разрешения.','🛂 Носите копию паспорта, оригинал — в сейфе отеля.','🕌 В религиозных местах — закрытая одежда и тишина.'];
const SHOP={UZ:{tf:'Условия возврата налога меняются: спросите в магазине до покупки и сохраните чек.',buy:['🧵 Ткани адрас и икат','🪡 Сюзане ручной вышивки','🏺 Керамика из Риштана','🍬 Навват и халва','🌰 Сухофрукты и орехи','📜 Самаркандская бумага','🔪 Ножи пчак — только в багаж']},
KZ:{tf:'Tax Free в Казахстане работает в крупных ТЦ Алматы и Астаны (Esentai Mall, Mega и др.) со знаком «Tax Free»: чек от ~70 000 ₸ в одном магазине, возврат НДС в аэропорту при вылете — покажите покупки и чек на таможне.',buy:['🍎 Яблоки апорт и яблочные сладости','🍫 Шоколад «Рахат» и «Казахстанский»','🧀 Курт (сушёный сыр)','🧣 Войлочные изделия и шапки','🎶 Домбра (маленькая — как сувенир)','🍯 Горный мёд','🐎 Изделия из кожи и сувениры с орнаментом']},
TH:{tf:'Tax Free (VAT Refund) в магазинах со знаком «VAT Refund for Tourists»: обычно от 2 000 ฿ в одном магазине за день и от 5 000 ฿ всего. Форму заполняют в магазине, возврат — в аэропорту до регистрации.',buy:['🥥 Кокосовое масло и косметика','🧴 Тайские бальзамы и ингаляторы','🍵 Чай и сушёные фрукты','🧣 Изделия из шёлка','🐘 Сувениры со слонами','🌶️ Специи и пасты для карри']},
 AE:{tf:'Tax Free через систему Planet: в магазинах-участниках от 250 AED, вернуть можно на автоматах в аэропорту.',buy:['🌴 Финики и сладости','🧴 Арабские духи и масла','☕ Арабский кофе и дле','🪙 Золото на Золотом рынке','🐪 Верблюжий шоколад']},
 TR:{tf:'Tax Free в магазинах со знаком Tax Free (обычно от определённой суммы в чеке) — штамп в таможне и возврат в аэропорту.',buy:['🍬 Лукум и пахлава','☕ Турецкий кофе и турка','🧿 Назар (от сглаза)','🧴 Оливковое мыло и масло','🧶 Текстиль и полотенца']},
 EG:{tf:'Tax Free для туристов в Египте практически не работает — торгуйтесь.',buy:['🧴 Эфирные масла','🌿 Каркаде и специи','📜 Папирус (с сертификатом)','🧣 Хлопок']},
 VN:{tf:'VAT Refund в отдельных магазинах крупных городов — спрашивайте форму.',buy:['☕ Вьетнамский кофе и фильтр','🧴 Косметика с улиткой и кокосом','🍬 Сухофрукты','🎋 Шёлк и вышивка']},
 GE:{tf:'Tax Free: при покупке от 200 GEL в магазине с наклейкой Tax Free — возврат в аэропорту.',buy:['🍷 Вино и чача','🍬 Чурчхела','🧀 Сулугуни','🥄 Специи (хмели-сунели)']},
 US:{tf:'В США нет общего Tax Free для туристов (налог с продаж не возвращают, кроме отдельных штатов).',buy:['🧸 Игрушки и одежда в аутлетах','🍁 Кленовый сироп','📱 Техника','🎓 Сувениры университетов']},
 IT:{tf:'Tax Free в ЕС: обычно от ~70 € в одном магазине — форму и паспорт в магазине, штамп таможни в последней стране ЕС.',buy:['🫒 Оливковое масло','🧀 Пармезан','🍝 Паста и соусы','👞 Кожаные изделия']},
 ES:{tf:'Tax Free в ЕС: электронная форма DIVA, штамп на автомате в аэропорту.',buy:['🫒 Оливки и масло','🥩 Хамон','🍬 Туррон','🪭 Веер']},
 FR:{tf:'Tax Free в ЕС: обычно от 100 € в одном магазине за день — система PABLO в аэропорту.',buy:['🧀 Сыры','🍫 Шоколад и макаруны','🧴 Косметика из аптек','🍷 Вино']},
 ID:{tf:'VAT Refund от определённой суммы в магазинах-участниках — возврат в аэропорту.',buy:['☕ Кофе Лювак','🧴 Масла и спа-косметика','🎨 Батик','🪵 Резьба по дереву']},
 CN:{tf:'Tax Refund в магазинах со знаком «Tax Free» — возврат в аэропорту.',buy:['🍵 Чай','🥢 Палочки и посуда','🧣 Шёлк','🐼 Сувениры с пандой']},
 MV:{tf:'Tax Free для туристов не работает.',buy:['🐟 Сувениры с морской тематикой','🥥 Кокосовые изделия','🧴 Солнцезащитная косметика (дорого — лучше взять с собой)']}};
const LOSTPH={KZ:'Мен адасып қалдым, ата-анама қоңырау шалыңызшы. / Я потерялся, позвоните моим родителям.',TH:'หนูหลงทาง กรุณาโทรหาพ่อแม่ของหนู',TR:'Kayboldum, lütfen ailemi arayın.',AE:'لقد ضعت، من فضلك اتصل بوالديّ',EG:'أنا تايه، من فضلك كلم بابا وماما',VN:'Cháu bị lạc, xin hãy gọi cho bố mẹ cháu.',GE:'დავიკარგე, გთხოვთ დაურეკოთ ჩემს მშობლებს',IT:'Mi sono perso, per favore chiama i miei genitori.',ES:'Me he perdido, por favor llama a mis padres.',FR:'Je suis perdu, appelez mes parents s’il vous plaît.',ID:'Saya tersesat, tolong telepon orang tua saya.',CN:'我迷路了，请给我爸爸妈妈打电话。',MV:'I am lost. Please call my parents.'};
const TAXI={UZ:'Yandex Go — цена видна до поездки. Из аэропорта вызывайте машину в приложении.',KZ:'Yandex Go и inDrive — цена видна до поездки. В Алматы на улице «бомбилам» не садитесь; из аэропорта — только через приложение или официальную стойку такси.',TH:'Grab и Bolt — цена фиксируется в приложении. На Пхукете уличные такси без счётчика — договаривайтесь о цене заранее.',TR:'BiTaksi и Uber (вызывают обычное жёлтое такси). Просите включить счётчик — «taksimetre lütfen».',AE:'Careem и Uber; городские такси Дубая со счётчиком — честные.',EG:'Uber и Careem. Уличным таксистам называйте цену до посадки.',VN:'Grab, Be, Xanh SM. Уличные — только Mai Linh и Vinasun со счётчиком.',GE:'Bolt и Yandex Go — цена видна сразу.',US:'Uber и Lyft; жёлтое такси в Нью-Йорке со счётчиком.',IT:'FreeNow, itTaxi; из аэропортов Рима — фиксированный тариф в город.',ES:'Cabify, FreeNow, Uber; официальное такси со счётчиком.',FR:'G7, Uber, Bolt; из аэропортов Парижа — фиксированный тариф.',ID:'Grab и Gojek. На Бали в некоторых районах «местные» таксисты против приложений — встречайтесь чуть в стороне.',CN:'DiDi (есть английский). Уличные такси — со счётчиком.',MV:'На Мале — такси по фиксированной цене; между островами — катера и гидросамолёты.'};
/* ===================== Предупреждения о погоде и событиях ===================== */
function alertsFor(s){const f=fcDay(s),A=[];const M=tc().marine&&tc().marine.d;if(f){if(f.c>=95)A.push(['⛈️','Гроза','Держитесь подальше от воды и открытых пляжей; морские экскурсии могут отменить.']);else if(f.p>=70)A.push(['🌧️','Сильный дождь '+f.p+'%','Возьмите дождевик; на этот день — музеи, ТЦ, аквариум.']);if(f.mx>=36)A.push(['🥵','Жара '+f.mx+'°','С 11 до 16 — в тени и в помещении, много воды, детям панамы.']);if((f.uv||0)>=10)A.push(['☀️','Экстремальный УФ '+Math.round(f.uv),'Крем SPF 50+ каждые 2 часа, футболки для купания детям.']);if(f.mn<=0)A.push(['🥶','Мороз '+f.mn+'°','Тёплая одежда и обувь, скользко.'])}
 if(M&&M.daily&&M.daily.time){const i=M.daily.time.indexOf(s);const w=i>=0?M.daily.wave_height_max[i]:null;if(w>=1.5)A.push(['🌊','Высокие волны '+w+' м','Прогноз высоты волн не определяет безопасность купания. Сверяйтесь с официальными местными предупреждениями, пляжными флагами и указаниями спасателей.'])}
 (tc().hol||[]).filter(x=>x.date===s).forEach(x=>A.push(['🎉','Праздник: '+x.localName,'Возможны закрытые банки и госучреждения, пробки и толпы.']));return A}
/* ===================== Перелёт (всё про самолёт) ===================== */
async function airportLoad(){const c=tc();const want0=(T.out&&T.out.to)||(T.back&&T.back.from);if(c.airport&&!(want0&&c.airport.iata!==want0))return c.airport;const h=HB();const d=await OP(`[out:json][timeout:25];nwr["aeroway"="aerodrome"]["iata"](around:120000,${h.lat},${h.lng});out center tags 20;`);const L=d.elements.map(x=>{const t=x.tags||{};return{n:t['name:ru']||t['name:en']||t.name,iata:t.iata,lat:x.lat||x.center.lat,lng:x.lon||x.center.lon,big:/international|междунар/i.test((t.name||'')+(t['name:en']||''))}}).map(x=>({...x,m:dist(h.lat,h.lng,x.lat,x.lng)})).sort((a,b)=>(b.big-a.big)||(a.m-b.m));const want=(T.out&&T.out.to)||(T.back&&T.back.from);c.airport=(want&&L.find(x=>x.iata===want))||L[0]||null;saveTrips();return c.airport}
const fno=s=>(s||'').replace(/\s+/g,'');
VIEWS.flight=function(){const o=T.out,b=T.back,ap=tc().airport;const ms=[];if(o.dep){const t=zoned(o.dep,T.home.tz);ms.push([t-3*3600e3,'Открытие регистрации (обычно)'],[t-50*6e4,'Закрытие регистрации (обычно)'],[t,'Вылет '+o.no])}if(o.arr)ms.push([zoned(o.arr,T.dest.tz),'Прилёт в '+T.dest.name]);if(b.dep){const t=zoned(b.dep,T.dest.tz);ms.push([t-3*3600e3,'Регистрация домой (обычно)'],[t-50*6e4,'Конец регистрации (обычно)'],[t,'Вылет домой '+b.no])}
 const nx=ms.sort((x,y)=>x[0]-y[0]).find(x=>x[0]>Date.now());const cd=x=>{const m=Math.floor(x/6e4),d=Math.floor(m/1440),h=Math.floor(m%1440/60);return (d?d+' д ':'')+(d||h?h+' ч ':'')+m%60+' мин'};
 const st=f=>f.no?`<div class="tc-l"><a class="act" href="https://www.google.com/search?q=${encodeURIComponent('flight '+fno(f.no)+' status')}" target="_blank">🔎 Статус в Google</a><a class="act" href="https://www.flightradar24.com/data/flights/${fno(f.no).toLowerCase()}" target="_blank">📡 Flightradar24</a></div>`:'';
 const tk=(f,an,bn,nm)=>f.dep?`<div class="tkt"><b>${nm} ${esc(f.no)}</b><div class="r"><div><small>${esc(an)}</small><br><b>${f.dep.slice(11)}</b><br><small>${fmtD(f.dep.slice(0,10))}</small></div><div style="font-size:26px">✈️</div><div style="text-align:right"><small>${esc(bn)}</small><br><b>${f.arr?f.arr.slice(11):'—'}</b><br><small>${f.arr?fmtD(f.arr.slice(0,10)):''}</small></div></div>${st(f)}</div>`:'';
 let leave='';if(b.dep&&ap){const km=ap.m/1000,drive=Math.round(km*1.35/45*60+10),t=zoned(b.dep,T.dest.tz)-3*3600e3-(drive+15)*6e4;leave=`<div class="card grad"><b>🚕 Когда выезжать в аэропорт (домой)</b><p style="margin:6px 0 0;font-weight:700;font-size:20px">${fmtD(ymdTz(t,T.dest.tz))} в ${hm(t,T.dest.tz)}</p><small>До аэропорта ${esc(ap.n)} (${ap.iata}) ≈ ${Math.round(km)} км, ~${drive} мин без пробок + 3 часа до вылета. Точное время в пути с пробками — в Google:</small><a class="act pri" style="width:100%;margin-top:8px" href="https://www.google.com/maps/dir/?api=1&origin=${HB().lat},${HB().lng}&destination=${ap.lat},${ap.lng}&travelmode=driving" target="_blank">🧭 Маршрут до аэропорта с пробками</a></div>`}
 page('✈️ Перелёт',`${nx?`<div class="nextcd"><small>⏳ ${esc(nx[1])} — через</small><b>${cd(nx[0]-Date.now())}</b><small>${hm(nx[0],T.home.tz)} ${esc(T.home.name)} · ${hm(nx[0],T.dest.tz)} ${esc(T.dest.name)}</small></div>`:''}
 ${o.dep||b.dep?tk(o,T.home.name,T.dest.name,'Туда')+tk(b,T.dest.name,T.home.name,'Обратно'):'<div class="li"><b>Рейсы не указаны</b><button class="act pri" style="width:100%;margin-top:8px" data-edit>✏️ Добавить рейсы</button></div>'}
 ${leave}<div id="apbox">${ap?'':(()=>{const w=(T.out&&T.out.to)||(T.back&&T.back.from);return w?`<div class="li"><b>🛫 Аэропорт ${esc(w)}${IATA[w]?' · '+esc(IATA[w]):''}</b><a class="act pri" style="width:100%;margin-top:8px" href="https://www.google.com/maps/dir/?api=1&origin=${HB().lat},${HB().lng}&destination=${encodeURIComponent(w+' airport')}&travelmode=driving" target="_blank">🧭 Маршрут до аэропорта с пробками</a></div>`:'<div class="spin"></div>'})()}</div>
 <div class="sec">🛬 Аэропорт: шаг за шагом</div><div class="steps2">${[['✈️','Выход из самолёта','Идите по табличкам «Arrival» / «Baggage claim». Туалет — до очереди на паспортный контроль.'],['🛂','Паспортный контроль','Паспорта и карты прибытия всех в руках. С младенцами часто пускают в приоритетную очередь — спросите.'],['🧳','Багаж','Номер ленты — на табло по номеру рейса. Потеряли багаж — сразу к стойке Lost & Found, не выходя из зоны.'],['🟢','Таможня','Нечего декларировать — зелёный коридор.'],['🚪','Выход','Трансфер туроператора обычно ждёт сразу у выхода с табличкой. Такси — только официальное или через приложение.']].map((s2,i)=>`<div class="stp"><span>${i+1}</span><div><b>${s2[0]} ${s2[1]}</b><p>${s2[2]}</p></div></div>`).join('')}</div>
 <div class="sec">🔄 Пересадка</div><div class="li"><p style="margin:0">Идите по табличкам «Transfer / Connecting flights», не выходя через паспортный контроль (если багаж зарегистрирован до конечного пункта). Минимум на пересадку — обычно 1–2 часа. Детские комнаты и тихие зоны есть в большинстве крупных аэропортов.</p><div class="tc-l"><a class="act" href="https://www.google.com/search?q=${encodeURIComponent((ap?ap.n:T.dest.name+' airport')+' terminal map')}" target="_blank">🗺️ Карта терминала</a><a class="act" href="https://www.google.com/search?q=${encodeURIComponent((ap?ap.n:T.dest.name+' airport')+' kids play area')}" target="_blank">🧸 Детские зоны</a></div></div>
 <button class="act pri" style="width:100%;margin-top:10px" data-v="lost">🧒 Карточка «Я потерялся» для детей</button>
 ${PK()&&PK().entry?`<a class="act" style="width:100%;margin-top:8px" href="${PK().entry[1]}" target="_blank">📝 ${esc(PK().entry[0])}</a>`:`<a class="act" style="width:100%;margin-top:8px" href="https://www.google.com/search?q=${encodeURIComponent('правила въезда '+T.dest.country+' для граждан '+CITNAME(T.cit||T.home.cc))}" target="_blank">🛂 Правила въезда</a>`}
 <div class="sec">Чек‑лист перед вылетом</div>${ckl('fly',['🛂 Загранпаспорта всех, включая детей','🎫 Билеты и ваучер — в «Документах»','🩺 Страховка','💵 Наличные и карты','🔋 Пауэрбанк — только в ручную кладь','💊 Лекарства — в ручную кладь','🍼 Перекус и вода для детей','🧒 Карточки «Я потерялся» детям'])}`);
 airportLoad().then(a=>{const el=$('#apbox');if(!el)return;if(!a){el.innerHTML='';return}el.innerHTML=`<div class="li"><b>🛫 Аэропорт: ${esc(a.n)} (${esc(a.iata)})</b><small>${dTxt(a.m)} от отеля</small><div class="tc-l"><a class="act pri" href="${gdir(a.lat,a.lng)}" target="_blank">🧭 Маршрут</a><a class="act" href="https://www.google.com/maps/dir/?api=1&origin=${a.lat},${a.lng}&destination=${HB().lat},${HB().lng}&travelmode=driving" target="_blank">🏨 Из аэропорта в отель</a></div></div>`;if(!leave&&b.dep){history.back();setTimeout(VIEWS.flight,60)}}).catch(()=>{const el=$('#apbox');if(el)el.innerHTML=''})};
VIEWS.lost=function(){const K=T.people.filter(p=>p.age!=='a');const ph=LS.get('ph_'+T.id,['','']);page('🧒 «Я потерялся»',`<div class="li"><p style="margin:0">Покажите ребёнку: если потерялся — подойти к сотруднику в форме или маме с детьми и показать этот экран. Сделайте скриншот и поставьте на экран блокировки телефона ребёнка или распечатайте.</p></div>
 <label class="lab">Телефоны родителей</label><input class="inp" id="lp1" type="tel" placeholder="+7 ..." value="${esc(ph[0])}"><input class="inp" id="lp2" type="tel" placeholder="+7 ..." style="margin-top:6px" value="${esc(ph[1])}">
 <div class="sec">Чья карточка?</div>${(K.length?K:T.people).map((p,i)=>`<button class="trip" style="width:100%" data-lost="${i}"><span class="f">${esc(p.e)}</span><b>${esc(p.n)}</b></button>`).join('')}`);
 const P=K.length?K:T.people;$('#s-page').onclick=e=>{const b=e.target.closest('[data-lost]');if(!b)return;const p1=$('#lp1').value.trim(),p2=$('#lp2').value.trim();LS.set('ph_'+T.id,[p1,p2]);const p=P[+b.dataset.lost],h=T.hotel||{};const lp=LOSTPH[T.dest.cc];
  showFull(`<div class="lostc notranslate"><div style="font-size:60px">${esc(p.e)}</div><div class="big">${esc(p.n)}</div><p class="lpb">I am lost. Please call my parents.</p>${lp?`<p class="lpb">${esc(lp)}</p>`:''}<p class="lpb">Я потерялся. Позвоните моим родителям.</p>${[p1,p2].filter(Boolean).map(x=>`<a class="lph" href="tel:${x.replace(/[^\d+]/g,'')}">📞 ${esc(x)}</a>`).join('')}<p class="ru">🏨 ${esc(h.name||'')}<br>${esc(h.addr||'')}</p>${isDemo(T)&&publicWebsite(h.web)?`<a class="act" href="${esc(publicWebsite(h.web))}" target="_blank" rel="noopener noreferrer">Об отеле ↗</a>`:''}</div>`)}};
/* ===================== Переводчик ===================== */
const conversationExample={
 ru:'Извините, где ближайшая аптека?',
 kk:'Кешіріңіз, ең жақын дәріхана қай жерде?',
 ar:'عذرًا، أين أقرب صيدلية؟',
 tr:'Affedersiniz, en yakın eczane nerede?'
};
function commonTranslation(text,from,to){
 if(from===to||from!=='ru'&&to!=='ru')return '';
 const local=from==='ru'?to:from;
 const family=Object.values(PACKS).filter(pack=>travelTranslation.code(pack.lang)===local);
 const current=PK();
 const packs=current&&family.includes(current)?[current,...family.filter(pack=>pack!==current)]:family;
 const normalize=value=>value.toLocaleLowerCase().normalize('NFC').replace(/[?!؟！？。、.]+$/u,'').trim();
 if(conversationExample[from]&&conversationExample[to]&&normalize(text)===normalize(conversationExample[from]))return conversationExample[to];
 const index=from==='ru'?0:1;
 const phrase=[...packs.flatMap(pack=>pack.ph),...(local==='en'?GEN_PH:[])].find(row=>normalize(row[index])===normalize(text));
 return phrase?.[1-index]||'';
}
VIEWS.trans=function(){
 const tr=travelTranslation, local=tr.code(PK()?.lang||'en');
 const own=tr.code(LS.get('lang','ru'));
 const codes=[...new Set([...LANGS.map(([code])=>code),own,local,'zh-CN','zh-TW','th','vi','ka','ja','ko','pt'])];
 codes.sort((a,b)=>tr.languageName(a).localeCompare(tr.languageName(b),'ru'));
 const destination=local===own?'en':local;
 const options=value=>codes.map(code=>`<option value="${esc(code)}" ${code===value?'selected':''}>${esc(tr.languageName(code))}</option>`).join('');
 page('Переводчик',`<div class="j-page-intro"><h3>Разговор в поездке</h3><p>Напишите или продиктуйте фразу. Укажите, кто говорит. Проверьте распознанную фразу перед переводом.</p></div>
  <form class="card j-trans" id="t-form">
   <div class="acts2 j-talk-tabs" aria-label="Кто говорит">
    <button class="act pri" type="button" id="t-my-turn" aria-pressed="true">Говорю я</button>
    <button class="act" type="button" id="t-other-turn" aria-pressed="false">Говорит собеседник</button>
   </div>
   <div class="j-trans-languages">
    <label>С языка<select class="inp" id="t-source">${options(own)}</select></label>
    <button class="act" id="t-swap" type="button" aria-label="Поменять языки местами">⇄</button>
    <label>На язык<select class="inp" id="t-target">${options(destination)}</select></label>
   </div>
   <label class="lab" for="tq">Ваша фраза</label>
   <textarea class="inp notranslate" id="tq" rows="3" maxlength="1000" dir="auto" placeholder="Например, как пройти к ближайшей аптеке?"></textarea>
   <div class="acts2"><button class="act" type="button" id="tmic">Диктовать</button><button class="act pri" id="tgo">Перевести</button></div>
   <p class="j-trans-status" id="t-state" role="status"></p>
   <a class="act" id="t-web" target="_blank" rel="noopener noreferrer" hidden>Открыть в Google Переводчике ↗</a>
   <div class="j-trans-result" id="t-result" hidden>
    <span class="j-step" id="t-model"></span>
    <p class="notranslate" id="t-output" dir="auto"></p>
    <div class="acts"><button class="act pri" id="t-play" type="button">Послушать</button><button class="act" id="t-slow" type="button">Медленно</button><button class="act" id="t-display" type="button">На весь экран</button></div><button class="act" id="t-copy" type="button">Копировать</button>
    <p class="j-trans-status" id="t-voice-state" role="status"></p>
   </div>
  </form>
  <div class="acts2"><button class="act" data-v="phrases">Разговорник</button><a class="act" id="t-camera" target="_blank" rel="noopener noreferrer">Камера в Google ↗</a></div><button class="act j-voice-demo" id="t-voice-demo">Проверить произношение</button>`);
 const form=$('#t-form'), input=$('#tq'), source=$('#t-source'), target=$('#t-target');
 const status=$('#t-state'), result=$('#t-result'), output=$('#t-output'), web=$('#t-web'), go=$('#tgo');
 const mic=$('#tmic'), camera=$('#t-camera');
 let work=null, recognizer=null, translated='', myLanguage=own, otherLanguage=destination;
 const me=$('#t-my-turn'), other=$('#t-other-turn');
 const updateCamera=()=>camera.href=tr.google('auto',source.value,'','images');
 const clear=()=>{
  work?.abort();
  work=null;
  go.disabled=false;
  result.hidden=true;
  web.hidden=true;
  status.textContent='';
  translated='';
  travelSpeech.stop();
 };
 updateCamera();
 const voiceButtons=mine=>{
  me.setAttribute('aria-pressed',String(mine));
  other.setAttribute('aria-pressed',String(!mine));
  me.classList.toggle('pri',mine);
  other.classList.toggle('pri',!mine);
 };
 source.onchange=target.onchange=()=>{
  const mine=me.getAttribute('aria-pressed')==='true';
  [myLanguage,otherLanguage]=mine?[source.value,target.value]:[target.value,source.value];
  clear();updateCamera();
 };
 input.oninput=clear;
 $('#t-swap').onclick=()=>{
  [source.value,target.value]=[target.value,source.value];
  voiceButtons(other.getAttribute('aria-pressed')==='true');
  if(translated)input.value=translated;
  clear();
  updateCamera();
 };
 form.onsubmit=async e=>{
  e.preventDefault();
  clear();
  const text=input.value.trim(), from=source.value, to=target.value;
  const phrase=commonTranslation(text,from,to);
  if(!text){status.textContent='Напишите или продиктуйте фразу.';input.focus();return}
  const request=new AbortController();
  work=request;
  go.disabled=true;
  status.textContent='Переводим…';
  web.href=tr.google(from,to,text);
  web.hidden=false;
  try{
   const value=phrase||await tr.translate(text,from,to,message=>{
    if(form.isConnected&&!request.signal.aborted)status.textContent=message;
   },request.signal);
   if(!form.isConnected||request.signal.aborted)return;
   translated=value;
   output.textContent=value;
   output.lang=to;
   $('#t-model').textContent=phrase?'Из разговорника':from===to?'Языки совпадают':'Переведено на устройстве';
   result.hidden=false;
   web.hidden=true;
   status.textContent='';
  }catch(error){
   if(!form.isConnected||request.signal.aborted)return;
   status.textContent='Локальный перевод для этой пары языков сейчас недоступен.';
   web.hidden=false;
  }finally{
   if(work===request)go.disabled=false;
  }
 };
 const speak=slow=>travelSpeech.speak(translated,tr.spokenLanguage(target.value),message=>{
  const label=form.querySelector('#t-voice-state');
  if(label)label.textContent=message;
 },{slow});
 $('#t-play').onclick=()=>speak(false);
 $('#t-slow').onclick=()=>speak(true);
 $('#t-display').onclick=()=>{
  const text=translated, lang=tr.spokenLanguage(target.value);
  showFull(`<div class="j-phrase-dialog"><p class="j-eyebrow">Перевод</p><div class="big notranslate" dir="auto" lang="${esc(lang)}">${esc(text)}</div><div class="acts2"><button class="act pri" id="j-large-play">Послушать</button><button class="act" data-fx>Вернуться</button></div><p role="status" id="j-large-status"></p></div>`);
  $('#j-large-play').onclick=()=>travelSpeech.speak(text,lang,value=>{$('#j-large-status').textContent=value});
 };
 $('#t-voice-demo').onclick=()=>{
  const languages=['kk','ar','tr'];
  showFull(`<div class="j-phrase-dialog"><p class="j-eyebrow">Проба голоса</p><div class="ru">${esc(conversationExample.ru)}</div><div class="acts j-voice-buttons">${languages.map(code=>`<button class="act" data-demo-voice="${code}">${esc(tr.languageName(code))}</button>`).join('')}</div><div class="big notranslate" dir="auto" id="j-example"></div><p role="status" id="j-example-status"></p><p class="foot">Проверка использует голоса этого устройства.</p></div>`);
  for(const button of $('#fullin').querySelectorAll('[data-demo-voice]')){
   button.onclick=()=>{
    const code=button.dataset.demoVoice, text=conversationExample[code], lang=tr.spokenLanguage(code);
    $('#j-example').textContent=text;$('#j-example').lang=lang;
    travelSpeech.speak(text,lang,value=>{$('#j-example-status').textContent=value});
   };
  }
 };
 $('#t-copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(translated);toast('Перевод скопирован')}
  catch(error){toast('Выделите текст, чтобы скопировать')}
 };
 const dictate=()=>{
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SpeechRecognition){
   status.textContent='Диктовка недоступна. Введите фразу или откройте Google Переводчик.';
   web.href=tr.google(source.value,target.value,input.value.trim());
   web.hidden=false;
   return;
  }
  if(recognizer){recognizer.stop();return}
  const recognition=new SpeechRecognition();
  recognizer=recognition;
  recognition.lang=tr.spokenLanguage(source.value);
  recognition.onstart=()=>{if(form.isConnected){mic.textContent='Остановить';status.textContent='Слушаем…'}};
  recognition.onresult=e=>{
   if(!form.isConnected)return;
   clear();
   input.value=e.results[0][0].transcript;
   status.textContent='Проверьте фразу и нажмите «Перевести».';
  };
  recognition.onerror=()=>{if(form.isConnected)status.textContent='Диктовка не удалась. Проверьте доступ к микрофону или напишите фразу.'};
  recognition.onend=()=>{recognizer=null;if(form.isConnected)mic.textContent='Диктовать'};
  try{recognition.start()}catch(error){recognizer=null;status.textContent='Микрофон сейчас недоступен.'}
 };
 const chooseSpeaker=mine=>{
  if(recognizer){const old=recognizer;recognizer=null;old.onend=old.onresult=old.onerror=old.onstart=null;old.abort();mic.textContent='Диктовать'}
  source.value=mine?myLanguage:otherLanguage;
  target.value=mine?otherLanguage:myLanguage;
  voiceButtons(mine);
  clear();updateCamera();
  dictate();
 };
 mic.onclick=dictate;
 me.onclick=()=>chooseSpeaker(true);
 other.onclick=()=>chooseSpeaker(false);
 leaveTranslation=()=>{work?.abort();recognizer?.abort();travelSpeech.stop();};
};
/* ===================== Такси и цены ===================== */
VIEWS.taxi=async function(){const p=PK();const en=tc().enName||T.dest.name;const sl=en.replace(/\s+/g,'-');page('🚕 Такси без обмана',`<div class="li"><b>📱 Чем пользоваться</b><p>${esc((cityGuide(T.dest)?.taxi||TAXI[T.dest.cc])||(p?p.apps:'Uber, Bolt или местное приложение такси — цена видна до поездки.'))}</p></div>
 <div class="li"><b>✅ Правила</b><p>• Цену узнавайте в приложении или договаривайтесь до посадки.<br>• Показывайте адрес через кнопку «🚕 Таксисту» — так не повезут «в объезд».<br>• Фото номера машины отправьте в чат семьи.<br>• В аэропорту — только официальные стойки такси или приложение.</p></div>
 <div class="sec">Сколько стоит доехать</div><select class="inp" id="tdst"><option value="">Куда едем? (места из вашей программы)</option></select><div id="tres"></div>
 <a class="act" style="width:100%;margin-top:8px" href="https://www.numbeo.com/taxi-fare/in/${encodeURIComponent(sl)}" target="_blank">📊 Тарифы такси в ${esc(T.dest.name)} (Numbeo)</a>`);
 const L=[...((tc().pool&&tc().pool.d)||[]).sort((a,b)=>b.s-a.s).slice(0,40)];const sel=$('#tdst');sel.innerHTML+=L.map((x,i)=>`<option value="${i}">${esc(x.n)} — ${dTxt(x.m)}</option>`).join('');
 sel.onchange=()=>{const x=L[+sel.value];if(!x){$('#tres').innerHTML='';return}const km=x.m*1.35/1000;$('#tres').innerHTML=`<div class="card"><b>${esc(x.n)}</b><p style="margin:6px 0 0;font-weight:700">≈ ${km.toFixed(1)} км по дороге · ~${Math.max(5,Math.round(km/30*60))} мин</p><small>Цену точно покажет приложение такси. Сравните с тарифом за километр по ссылке Numbeo ниже.</small><div class="tc-l"><a class="act pri" href="${gdir(x.lat,x.lng)}" target="_blank">🧭 Маршрут</a><a class="act" href="${gplace(x)}" target="_blank">🗺️ Google Карты</a></div></div>`}};
VIEWS.prices=function(){const en=(tc().enName||T.dest.name).replace(/\s+/g,'-');const dc=destCur()||'';page('🏷️ Справедливые цены',`<div class="li"><b>📊 Реальные цены в городе</b><p>Сколько стоят обед, кофе, вода, такси, продукты — по данным жителей и туристов.</p><a class="act pri" style="width:100%" href="https://www.numbeo.com/cost-of-living/in/${encodeURIComponent(en)}" target="_blank">Цены в ${esc(T.dest.name)} (Numbeo)</a></div>
 <div class="li"><b>🛍️ Как не переплатить</b><p>• На рынках первая цена часто завышена в 2–3 раза — торгуйтесь с улыбкой.<br>• Сравните цену в 2–3 местах, прежде чем покупать.<br>• Цены «для туристов» у главных достопримечательностей выше — отойдите на 2–3 улицы.<br>• Платите в ${dc||'местной валюте'} — откажитесь от «конвертации» на терминале.<br>• Вода и перекусы дешевле в супермаркетах, чем на пляже.</p></div><button class="act" style="width:100%" data-v="money">💱 Конвертер валют</button><button class="act" style="width:100%;margin-top:8px" data-v="shop">🛍️ Tax Free и сувениры</button>`)};
/* ===================== Сегодня ===================== */
function todayStr(){const t=ymdTz(Date.now(),T.dest.tz);return t<T.from?T.from:t>T.to?T.to:t}
VIEWS.today=function(){const s=todayStr(),f=fcDay(s),A=alertsFor(s);const P=tc().pool?buildPlan():[];const d=P.find(x=>x.s===s);const D=tc().fc&&tc().fc.d.daily;const i=D?D.time.indexOf(s):-1;const isToday=s===ymdTz(Date.now(),T.dest.tz);
 page(`☀️ ${isToday?'Сегодня':'День поездки'}`,`<div class="card grad"><b class="serif" style="font-size:22px">${WDF[dObj(s).getDay()]}, ${fmtD(s)}</b>${f?`<p style="margin:6px 0 0;font-weight:700;font-size:18px">${WMO(f.c)[0]} ${f.mx}° / ${f.mn}° · дождь ${f.p??0}% · УФ ${Math.round(f.uv||0)}</p>`:''}${i>=0?`<small>🌅 Рассвет ${D.sunrise[i].slice(11)} · 🌇 Закат ${D.sunset[i].slice(11)}</small>`:''}</div>
 ${A.map(a=>`<div class="li alert"><b>${a[0]} ${esc(a[1])}</b><p>${esc(a[2])}</p></div>`).join('')}
 ${d?d.sl.map(([e,t,x,o])=>`<div class="li"><b>${e} ${esc(t)}</b><p style="font-weight:700">${esc(x)}</p>${o?pbtns({...o,e:KI[o.k]||'📍'}):''}</div>`).join(''):'<div class="li"><b>🗓️ Программа</b><p>Откройте «Программу», чтобы подобрать места на день.</p><button class="act pri" data-v="plan">Открыть программу</button></div>'}
 <div class="tc-l"><button class="act" data-v="sun">🧴 Солнце и вода</button><button class="act" data-v="diary">📔 Дневник дня</button></div>`)};
/* ===================== Солнце и вода (таймеры) ===================== */
const TM=()=>LS.get('tm_'+T.id,{});
function tmTick(){if(!T)return;const t=TM();let ch=0;for(const[k,v] of Object.entries(t)){if(v&&Date.now()>=v.end){const n=k==='sun'?'🧴 Пора обновить солнцезащитный крем!':'💧 Пора попить воды!';toast(n);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}beep(880,.15);setTimeout(()=>beep(1175,.2),180);try{if(Notification.permission==='granted')new Notification('JoliDay',{body:n})}catch(e){}t[k]={end:Date.now()+v.min*6e4,min:v.min};ch=1}}if(ch)LS.set('tm_'+T.id,t);const el=$('#tmst');if(el)el.innerHTML=tmTxt()}
setInterval(tmTick,20000);
const tmTxt=()=>{const t=TM();return ['sun','water'].map(k=>t[k]?`${k==='sun'?'🧴 Крем':'💧 Вода'}: через ${Math.max(0,Math.round((t[k].end-Date.now())/6e4))} мин`:'').filter(Boolean).join(' · ')||'Таймеры выключены'};
VIEWS.sun=function(){const s=todayStr(),f=fcDay(s);const uv=f?Math.round(f.uv||0):null;page('🧴 Солнце и вода',`<div class="card grad"><b>${uv!==null?`УФ‑индекс сегодня: ${uv} — ${uv>=8?'очень высокий ☀️':uv>=6?'высокий':uv>=3?'умеренный':'низкий'}`:'УФ‑индекс появится с интернетом'}</b><p style="margin:6px 0 0;font-weight:600">${uv>=6?'Детям — крем SPF 50+, панама, футболка для купания. С 11 до 15 — в тени.':'Крем всё равно нужен на море и в горах.'}</p></div>
 <p id="tmst" class="foot" style="font-size:15px;font-weight:800">${tmTxt()}</p>
 <button class="bigbtn" style="background:#f08c00;color:#fff" data-tm="sun|120">🧴 Крем — напоминать каждые 2 часа</button><button class="bigbtn" style="background:#1c7ed6;color:#fff;margin-top:8px" data-tm="water|45">💧 Вода детям — каждые 45 минут</button><button class="act" style="width:100%;margin-top:8px" data-tm="off">⏹️ Выключить напоминания</button>
 <p class="foot">Напоминания приходят, пока JoliDay открыт (звук и вибрация). Чтобы приходили и при закрытом приложении — включите «🔔 Напоминания» через ntfy.</p>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-tm]');if(!b)return;const t=TM();if(b.dataset.tm==='off'){LS.set('tm_'+T.id,{});toast('Выключено')}else{const[k,m]=b.dataset.tm.split('|');t[k]={end:Date.now()+m*6e4,min:+m};LS.set('tm_'+T.id,t);toast('Включено');try{Notification.requestPermission&&Notification.requestPermission()}catch(er){}
 if(RK?.id===T.room&&RTOP)[1,2,3].forEach(i=>void notifyTrip(RTOP,{message:'Проверьте напоминание в JoliDay.',delay:String(Math.floor((Date.now()+i*m*6e4)/1000))}))}const el=$('#tmst');if(el)el.innerHTML=tmTxt()});
/* ===================== Фотоальбом (общий, зашифрованный) ===================== */
const IDB2=()=>new Promise((ok,no)=>{const r=indexedDB.open('voyalo',2);r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains('docs'))db.createObjectStore('docs',{keyPath:'id'});if(!db.objectStoreNames.contains('photos'))db.createObjectStore('photos',{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=no});
async function phPut(photo){
 const db=await IDB2();
 try{
  await new Promise((resolve,reject)=>{
   const tx=db.transaction('photos','readwrite');
   tx.objectStore('photos').put(photo);
   tx.oncomplete=resolve;
   tx.onabort=()=>reject(tx.error);
  });
 }finally{db.close()}
}
async function phList(tripId=T.id){
 const db=await IDB2();
 try{
  return await new Promise((resolve,reject)=>{
   const request=db.transaction('photos').objectStore('photos').getAll();
   request.onsuccess=()=>resolve(request.result.filter(photo=>photo.trip===tripId).sort((a,b)=>a.ts-b.ts));
   request.onerror=()=>reject(request.error);
  });
 }finally{db.close()}
}
async function shrink(file,max=1280){
 if(!file||!file.size||file.size>20*1024*1024)throw Error('Image size');
 const image=await createImageBitmap(file);
 try{
  const k=Math.min(1,max/Math.max(image.width,image.height)),canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.floor(image.width*k));canvas.height=Math.max(1,Math.floor(image.height*k));
  canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
  return await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.72));
 }finally{image.close()}
}
async function phAdd(files){
 const trip=T;await room();
 if(T!==trip||RK?.id!==trip.room)return;
 const key=RK.k, topic=RTOP, member=me(trip)||{n:'',e:'📷'};
 for(const file of files.slice(0,12)){
  try{
   const blob=await shrink(file);if(!blob||T!==trip)break;
   const id=b64u(crypto.getRandomValues(new Uint8Array(9))),ts=Date.now();
   const photo={id,trip:trip.id,blob,ts,day:ymdTz(ts,trip.dest.tz),n:member.n,e:member.e};
   await phPut(photo);
   if(T!==trip||RK?.id!==trip.room)break;
   const iv=crypto.getRandomValues(new Uint8Array(12));
   const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,await blob.arrayBuffer());
   const meta=await seal({id,ts:photo.ts,day:photo.day,n:member.n,e:member.e,iv:b64u(iv)},key);
   if(T!==trip||RK?.id!==trip.room)break;
   void deliver(topic,'photo',bytes,{'X-Joliday-Meta':meta});
  }catch{if(T===trip)toast('Не удалось добавить фото')}
 }
}
async function phSync(){
 const trip=T;await room();
 if(T!==trip||RK?.id!==trip.room)return;
 const key=RK.k, topic=RTOP;
 try{
  const response=await fetch('https://ntfy.sh/'+topic+'a/json?poll=1&since=12h',{cache:'no-store'});
  if(!response.ok)return;
  const have=new Set((await phList(trip.id)).map(photo=>photo.id));
  for(const line of (await response.text()).split('\n')){
   if(!line.trim()||T!==trip||RK?.id!==trip.room)continue;
   try{
    const event=JSON.parse(line),size=event.attachment?.size;
    if(!Number.isSafeInteger(size)||size<16||size>2*1024*1024)continue;
    const meta=await open_(event.message,key);
    if(!token(meta.id)||have.has(meta.id)||!inviteDate(meta.day)||!Number.isFinite(meta.ts)||!/^[-_A-Za-z0-9]{16}$/.test(meta.iv))continue;
    const url=new URL(event.attachment.url);
    if(url.origin!=='https://ntfy.sh'||!/^\/file\/[A-Za-z0-9_-]+(?:\.[A-Za-z0-9]+)?$/.test(url.pathname)||url.search||url.hash||url.username||url.password)continue;
    const file=await fetch(url,{cache:'no-store',redirect:'error',credentials:'omit'});
    if(!file.ok)continue;
    const encrypted=await readResponseBytes(file,size);
    if(encrypted.byteLength!==size)continue;
    const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(meta.iv)},key,encrypted);
    if(T!==trip||RK?.id!==trip.room)break;
    await phPut({id:meta.id,trip:trip.id,blob:new Blob([clear],{type:'image/jpeg'}),ts:meta.ts,day:meta.day,n:shareText(meta.n),e:shareText(meta.e,20)});
    have.add(meta.id);
   }catch{}
  }
 }catch{}
}
async function readResponseBytes(response,limit){
 const reader=response.body?.getReader();
 if(!reader)throw Error('Missing body');
 const bytes=new Uint8Array(limit);
 let offset=0;
 try{
  while(true){
   const {value,done}=await reader.read();
   if(done)return bytes.subarray(0,offset);
   if(offset+value.byteLength>limit){await reader.cancel();throw Error('Response too large')}
   bytes.set(value,offset);offset+=value.byteLength;
  }
 }finally{reader.releaseLock()}
}
VIEWS.album=async function(){page('📷 Фотоальбом поездки',`<label class="j-check j-photo-permission"><input type="checkbox" id="phrights"> Я могу поделиться этими фото с участниками поездки.</label><label class="drop" style="padding:18px"><input type="file" id="phin" accept="image/*" multiple disabled hidden><span>📷</span><b>Добавить фото</b><small>Увидит вся семья · фото сжимаются и шифруются</small></label><button class="act pri" style="margin-bottom:12px" data-v="film">Собрать фильм из фото</button><div id="albl"><div class="spin"></div></div><p class="foot">Фото хранятся в телефонах семьи. Чтобы фото дошли до всех, откройте альбом в течение 12 часов после добавления.</p>`);
 const draw=async()=>{const L=await phList();const by=Object.create(null);L.filter(p=>inviteDate(p.day)).forEach(p=>(by[p.day]=by[p.day]||[]).push(p));const el=$('#albl');if(!el)return;el.innerHTML=Object.keys(by).sort().map(d=>`<div class="sec">${fmtD(d)}</div><div class="phg">${by[d].map(p=>`<img src="${URL.createObjectURL(p.blob)}" data-phv="${esc(p.id)}" alt="">`).join('')}</div>`).join('')||'<div class="empty">Пока нет фото</div>'};
 const rights=$('#phrights'),picker=$('#phin');
 rights.onchange=()=>{picker.disabled=!rights.checked};
 picker.onchange=async()=>{if(!rights.checked)return;const files=[...picker.files];picker.value='';if(!files.length)return;rights.checked=false;picker.disabled=true;toast('Добавляем…');await phAdd(files);draw()};$('#albl').onclick=e=>{const i=e.target.closest('[data-phv]');if(i)showFull(`<img src="${i.src}" style="max-width:100%;max-height:80vh;border-radius:16px">`)};draw();phSync().then(draw)};
/* ===================== Дневник ===================== */
VIEWS.diary=function(sel){const days=[];for(let s=T.from;s<=T.to;s=addD(s,1))days.push(s);sel=sel||tripDay(T);const D=LS.get('dia_'+T.id,{});const cur=D[sel]||{t:'',m:''};
 page('📔 Дневник поездки',`<div class="days">${days.map(s=>`<button class="day ${s===sel?'on':''}" data-dia="${s}"><small>${WD[dObj(s).getDay()]}</small><b>${dObj(s).getDate()}</b><i>${journalMoods[D[s]?.m]?tripIcon(journalMoods[D[s].m][0]):''}</i></button>`).join('')}</div>
 <div class="card" style="margin-top:10px"><b>${fmtD(sel)}</b><div class="pchips" style="margin:8px 0">${Object.entries(journalMoods).map(([m,[icon,label]])=>`<button type="button" data-mood="${m}" aria-label="${label}" aria-pressed="${cur.m===m}" title="${label}" class="${cur.m===m?'on':''}">${tripIcon(icon)}</button>`).join('')}</div><textarea class="inp" id="diat" rows="6" placeholder="Что было сегодня? Что понравилось детям?">${esc(cur.t)}</textarea></div>
 <button class="act pri" style="width:100%" id="diash">📤 Поделиться всей историей поездки</button><button class="act" style="width:100%;margin-top:8px" data-v="memoryMap">Дневник на карте</button><button class="act" style="width:100%;margin-top:8px" data-v="film">Собрать фильм о поездке</button>`);
 const save=()=>{const D2=LS.get('dia_'+T.id,{});D2[sel]={t:$('#diat').value,m:(document.querySelector('[data-mood].on')||{}).dataset?.mood||''};LS.set('dia_'+T.id,D2)};$('#diat').oninput=save;
 $('#s-page').onclick=e=>{const m=e.target.closest('[data-mood]');if(m){document.querySelectorAll('[data-mood]').forEach(x=>{x.classList.toggle('on',x===m);x.setAttribute('aria-pressed',String(x===m))});save();return}const d=e.target.closest('[data-dia]');if(d){save();history.back();setTimeout(()=>VIEWS.diary(d.dataset.dia),60)}};
 $('#diash').onclick=()=>{save();const D2=LS.get('dia_'+T.id,{});const txt=`📔 Наша поездка: ${T.dest.name} ${flagE(T.dest.cc)}\n${fmtD(T.from)} — ${fmtD(T.to)}\n\n`+days.filter(s=>D2[s]&&(D2[s].t||D2[s].m)).map((s,i)=>`${fmtD(s)} ${D2[s].m||''}\n${D2[s].t}`).join('\n\n')+'\n\n— JoliDay';if(navigator.share)navigator.share({text:txt}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(txt);toast('Скопировано')}}};
/* ===================== Открытка родным ===================== */
VIEWS.card=async function(){page('💌 Открытка родным',`<p class="foot" style="margin-top:0">Красивая открытка с оформлением JoliDay, погодой и днём поездки — отправьте бабушкам и дедушкам.</p><input class="inp" id="pcm" placeholder="Текст: Привет из ${esc(T.dest.name)}! Скучаем 💛" maxlength="60"><button class="act pri" style="width:100%;margin-top:8px" id="pcgo">🎨 Сделать открытку</button><div id="pcout" style="margin-top:10px"></div>`);
 $('#pcgo').onclick=async()=>{const W2=1080,H2=1350,cv=document.createElement('canvas');cv.width=W2;cv.height=H2;const g=cv.getContext('2d');const pk=PK(),cs=pk?pk.c:['#7048e8','#e64980','#1c7ed6'];const gr=g.createLinearGradient(0,0,W2,H2);gr.addColorStop(0,cs[0]);gr.addColorStop(1,cs[1]==='#f8f9fa'?cs[2]:cs[1]);g.fillStyle=gr;g.fillRect(0,0,W2,H2);
  const im=await new Promise(resolve=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>resolve(null);i.src='kz-ornament.svg'});
  if(im){g.save();g.globalAlpha=.83;for(let x=0;x<W2;x+=270)g.drawImage(im,x,66,270,90);g.restore()}
  const sh=g.createLinearGradient(0,H2*.4,0,H2);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=sh;g.fillRect(0,0,W2,H2);g.fillStyle='#fff';g.textAlign='left';
  g.font='bold 54px Georgia,serif';g.fillText('Привет из',60,H2-420);g.font='bold 120px Georgia,serif';g.fillText(T.dest.name,60,H2-300);const st=tripState(),f=fcDay(todayStr());g.font='600 44px system-ui,sans-serif';g.fillText([st.k==='during'?`День ${st.day} из ${st.total}`:fmtD(T.from)+' — '+fmtD(T.to),f?`${f.mx}° ${WMO(f.c)[0]}`:''].filter(Boolean).join('  ·  '),60,H2-220);
  g.font='600 46px system-ui,sans-serif';g.fillText(($('#pcm').value||'Скучаем и обнимаем! 💛').slice(0,60),60,H2-150);g.font='64px system-ui';g.fillText(T.people.map(p=>p.e).join(' '),60,H2-60);g.font='600 28px system-ui';g.textAlign='right';g.fillText('JoliDay',W2-40,H2-40);
  cv.toBlob(b=>{const u=URL.createObjectURL(b);$('#pcout').innerHTML=`<img src="${u}" style="width:100%;border-radius:18px"><button class="act pri" style="width:100%;margin-top:8px" id="pcsh">📤 Отправить</button><a class="act" style="width:100%;margin-top:6px" href="${u}" download="joliday-${esc(T.dest.name)}.jpg">⬇️ Сохранить</a>`;$('#pcsh').onclick=()=>{const fl=new File([b],'joliday.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[fl]}))navigator.share({files:[fl],text:'Привет из '+T.dest.name+'!'}).catch(()=>{});else toast('Нажмите «Сохранить» и отправьте из галереи')}},'image/jpeg',.88)}};
/* ===================== Роли в семье ===================== */
const ROLES=[['docs','🛂','Документы и билеты'],['money','💰','Деньги и расходы'],['kids','🧒','Дети на пляже'],['med','💊','Аптечка'],['nav','🧭','Маршруты и такси'],['photo','📸','Фото и дневник'],['food','🍽️','Еда и рестораны'],['time','⏰','Время и сборы']];
function rolesNow(){const L=(typeof MSGS==='function'?MSGS():[]).filter(m=>m.k==='roles');return L.length?L[L.length-1].r:LS.get('roles_'+T.id,{})}
VIEWS.roles=function(){const R=rolesNow();page('🧑‍🤝‍🧑 Роли в семье',`<p class="foot" style="margin-top:0">Кто за что отвечает в поездке — видно всем.</p>${ROLES.map(([k,e,t])=>`<div class="li"><b>${e} ${t}</b><div class="pchips" style="margin-top:6px">${T.people.filter(p=>p.age==='a'||p.age==='14'||p.age==='10').map(p=>`<button data-role="${k}|${esc(p.n)}" class="${(R[k]||[]).includes(p.n)?'on':''}">${esc(p.e)} ${esc(p.n)}</button>`).join('')}</div></div>`).join('')}`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-role]');if(!b)return;const[k,n]=b.dataset.role.split('|');const R=JSON.parse(JSON.stringify(rolesNow()));R[k]=R[k]||[];R[k]=R[k].includes(n)?R[k].filter(x=>x!==n):[...R[k],n];LS.set('roles_'+T.id,R);b.classList.toggle('on');if(me()&&T.room)send({k:'roles',r:R}).catch(()=>{})});
/* ===================== Бюджет ===================== */
VIEWS.budget=function(){const hc=homeCur();const B=LS.get('bud_'+T.id,{t:0});const E=(typeof MSGS==='function'?MSGS():[]).filter(m=>m.k==='exp');let sp=0;E.forEach(x=>{const v=toHome(x.sum,x.cur);if(v)sp+=v});const days=Math.round((dObj(T.to)-dObj(T.from))/864e5)+1;const st=tripState();const left=Math.max(1,st.k==='during'?st.left+1:st.k==='before'?days:1);const rem=B.t-sp,pct=B.t?Math.min(100,sp/B.t*100):0;
 page('💼 Бюджет поездки',`<div class="card grad"><label class="lab" style="margin-top:0">Бюджет на всю поездку, ${hc}</label><input class="inp" id="bt" type="number" inputmode="decimal" value="${B.t||''}" placeholder="Например, 1 500 000"><div class="bar"><i style="width:${pct}%;background:${pct>90?'#e03131':pct>70?'#f08c00':'#2f9e44'}"></i></div>
 <p style="margin:8px 0 0;font-weight:800;font-size:18px">Потрачено: ${fmtMoney(Math.round(sp),hc)}${B.t?` из ${fmtMoney(B.t,hc)}`:''}</p>${B.t?`<p style="margin:4px 0 0;font-weight:700">Осталось: ${fmtMoney(Math.round(rem),hc)} · можно тратить ~${fmtMoney(Math.max(0,Math.round(rem/left)),hc)} в день</p>`:''}</div>
 <button class="act pri" style="width:100%" data-v="exp">💰 Добавить расход</button><p class="foot">Расходы берутся из «Общих расходов» и пересчитываются в ${hc} по курсу.</p>`);
 $('#bt').onchange=e=>{LS.set('bud_'+T.id,{t:+e.target.value||0});history.back();setTimeout(VIEWS.budget,60)}};
/* ===================== Tax Free и сувениры ===================== */
VIEWS.shop=function(){const S=SHOP[T.dest.cc];const L=S?S.buy:['🧲 Магнит и открытки','🍬 Местные сладости','☕ Местный чай или кофе','🧴 Местная косметика','🎨 Изделия мастеров'];
 page('🛍️ Tax Free и сувениры',`<div class="li"><b>🧾 Tax Free</b><p>${esc(S?S.tf:'Узнайте в магазине, работает ли возврат налога для туристов (Tax Free / VAT Refund). Нужен паспорт и форма из магазина, возврат — в аэропорту до регистрации.')}</p><small>Правила и минимальные суммы меняются — уточняйте в магазине.</small></div>
 <div class="sec">🎁 Что привезти</div>${ckl('buy',L)}<div class="sec">📝 Подарки родным</div><div id="gifts"></div><div class="chin" style="position:static"><input class="inp" id="gin" placeholder="Кому и что: бабушке — чай"><button class="act pri" id="gadd">＋</button></div>`);
 const draw=()=>{const G=LS.get('gift_'+T.id,[]);$('#gifts').innerHTML=`<div class="cklist">${G.map((g,i)=>`<label><input type="checkbox" data-gift="${i}" ${g.d?'checked':''}><span>${esc(g.t)}</span></label>`).join('')}</div>`};draw();
 $('#gadd').onclick=()=>{const v=$('#gin').value.trim();if(!v)return;const G=LS.get('gift_'+T.id,[]);G.push({t:v,d:0});LS.set('gift_'+T.id,G);$('#gin').value='';draw()};
 $('#gifts').onchange=e=>{const c=e.target.closest('[data-gift]');if(!c)return;const G=LS.get('gift_'+T.id,[]);G[+c.dataset.gift].d=c.checked;LS.set('gift_'+T.id,G)}};
/* ===================== Правила страны ===================== */
VIEWS.rules=function(){const R=RULES[T.dest.cc],p=PK();page('⚖️ Правила страны',`<div class="card grad"><b>${flagE(T.dest.cc)} ${esc(cName(T.dest.cc))}: что важно знать туристу</b><p style="margin:6px 0 0;font-weight:600">Незнание закона не освобождает от штрафа. Самое важное — коротко:</p></div>
 <div class="sec">⛔ Категорически запрещено и наказуемо</div>${(R||GENRULES).map(r=>`<div class="li alert"><p style="margin:0;font-weight:600">${esc(r)}</p></div>`).join('')}
 ${p?`<div class="sec">🤝 Обычаи и вежливость</div>${p.tips.map(t=>`<div class="li"><p style="margin:0">✅ ${esc(t)}</p></div>`).join('')}`:''}
 <a class="act" style="width:100%;margin-top:8px" href="https://www.google.com/search?q=${encodeURIComponent('правила для туристов '+cName(T.dest.cc)+' запрещено штрафы')}" target="_blank">🔎 Подробнее и свежие изменения</a><p class="foot">Законы меняются — перед поездкой проверьте сайт МИД своей страны.</p>`)};
/* ---------- цель поездки и бизнес-гид ---------- */
const PURP=[['tour','🏖️','Отдых и туризм','Пляжи, экскурсии, рестораны, дети'],['biz','💼','Работа и бизнес','Выставки, закупки, заводы, переговоры, госорганы'],['med','🏥','Лечение','Клиники, аптеки, переводчик для врача'],['study','🎓','Учёба','Университеты, курсы, стажировки'],['visit','👨‍👩‍👧','В гости к родным','Подарки, рынки, семейные места']];
const BIZ=[
 ['expo','🎪','Выставки, форумы, конференции','nwr["amenity"~"^(conference_centre|exhibition_centre|events_venue)$"];nwr["building"="convention_center"]','exhibition center convention center'],
 ['meet','🤝','Переговоры и встречи','nwr["amenity"="coworking_space"];nwr["office"="coworking"];nwr["building"="office"]["name"]','business center coworking'],
 ['buyer','🛍️','Закупки, байеры, оптовые рынки','nwr["shop"="wholesale"];nwr["amenity"="marketplace"];nwr["name"~"[Ww]holesale|批发"]','wholesale market'],
 ['factory','🏭','Заводы, производители, поставщики','nwr["man_made"="works"]["name"];nwr["industrial"~"factory|manufacturing"]["name"];nwr["landuse"="industrial"]["name"]','factory manufacturer'],
 ['auto','🚗','Автомобили, спецтехника, запчасти','nwr["shop"~"^(car|car_parts|truck|motorcycle|tyres)$"]','car dealer auto parts market'],
 ['gov','🏛️','Госструктуры и торгпредства','nwr["office"="government"];nwr["amenity"="townhall"];nwr["office"="diplomatic"]','government office'],
 ['bank','🏦','Банки и финансы','nwr["amenity"="bank"];nwr["amenity"="bureau_de_change"]','bank'],
 ['logist','🚚','Логистика, карго, таможня','nwr["office"~"^(logistics|courier|moving_company|customs)$"];nwr["amenity"="post_depot"];nwr["shop"="shipping"]','cargo logistics company'],
 ['build','🧱','Стройматериалы и оборудование','nwr["shop"~"^(hardware|doityourself|trade|tiles|building_materials)$"]','building materials market'],
 ['tech','💻','Электроника и IT','nwr["shop"~"^(electronics|computer|mobile_phone)$"]','electronics market'],
 ['textile','👗','Одежда, ткани, обувь','nwr["shop"~"^(fabric|clothes|shoes|textiles)$"]["wholesale"];nwr["shop"="fabric"];nwr["shop"="wholesale"]["wholesale"~"clothes|textile|shoes"]','wholesale clothing market'],
 ['furn','🛋️','Мебель и интерьер','nwr["shop"~"^(furniture|interior_decoration|lighting)$"]','furniture market'],
 ['food','🍎','Продукты и сельхоз','nwr["amenity"="marketplace"];nwr["shop"="wholesale"]["wholesale"~"food|fruit|vegetable"]','wholesale food market'],
 ['medeq','💊','Медицина и оборудование','nwr["shop"="medical_supply"];nwr["healthcare"="laboratory"]','medical equipment supplier'],
 ['energy','⚡','Энергетика, нефть и газ','nwr["office"~"^(energy_supplier|company)$"]["name"~"[Ee]nergy|[Pp]etro|[Oo]il|[Gg]as|[Pp]ower"]','energy company'],
 ['edu','🎓','Обучение и стажировки','nwr["amenity"~"^(university|college)$"]','university']];
const BIZD=Object.fromEntries(BIZ.map(x=>[x[0],x]));
const isBiz=()=>T&&T.purpose==='biz';
/* проверенные подсказки по городам */
const BIZCITY={
 guangzhou:{expo:[['Кантонская ярмарка (Canton Fair)','Крупнейшая торговая ярмарка Китая, комплекс Pazhou. Проходит дважды в год — весной (апрель–май) и осенью (октябрь–ноябрь), в три фазы по разным категориям товаров. Регистрация байера — заранее на сайте ярмарки.','https://www.cantonfair.org.cn/en-US','China Import and Export Fair Complex Pazhou Guangzhou']],
  buyer:[['Рынок одежды Баима (Baima)','Оптовая одежда среднего и выше среднего сегмента, рядом с вокзалом Гуанчжоу.',0,'Baima Garment Wholesale Market Guangzhou'],['Шисаньхан (Shisanhang)','Оптовая молодёжная одежда, очень большие объёмы, рано утром.',0,'Shisanhang Clothing Wholesale Market Guangzhou'],['Улица Идэ (Yide Road)','Игрушки, канцтовары, сувениры, праздничные товары, сухофрукты оптом.',0,'Yide Road Wholesale Guangzhou'],['Чайный рынок Фанцунь (Fangcun)','Один из крупнейших оптовых чайных рынков Китая.',0,'Fangcun Tea Market Guangzhou']],
  furn:[['Лэцун, Фошань (Lecong)','Огромный мебельный город в соседнем Фошане, ~1 час на машине от Гуанчжоу.',0,'Lecong Furniture Market Foshan']],
  tech:[['Электроника — Шэньчжэнь (Хуацянбэй)','Главный рынок электроники Китая — в Шэньчжэне, ~1,5 часа на скоростном поезде.',0,'Huaqiangbei Electronics Market Shenzhen']]},
 yiwu:{buyer:[['Yiwu International Trade City','Крупнейший в мире оптовый рынок мелких товаров: тысячи павильонов по категориям.',0,'Yiwu International Trade City']]},
 dubai:{buyer:[['Dragon Mart','Крупнейший торговый центр китайских товаров за пределами Китая — опт и розница.',0,'Dragon Mart Dubai']],expo:[['Dubai World Trade Centre','Главная выставочная площадка Дубая (GITEX, Arab Health, Gulfood и др.).',0,'Dubai World Trade Centre']]},
 istanbul:{textile:[['Лалели и Османбей','Исторические оптовые районы одежды и текстиля Стамбула.',0,'Laleli Osmanbey wholesale Istanbul']],expo:[['Istanbul Expo Center (IFM)','Главный выставочный центр, рядом с аэропортом Ататюрка.',0,'Istanbul Expo Center']]}};
const BIZTIP={CN:['💳 Без WeChat и Alipay в Китае почти не обойтись — установите и привяжите карту до поездки.','🌐 Google, WhatsApp, Instagram не работают без VPN — скачайте VPN и офлайн-карты заранее. Карты: Amap (Gaode) или Baidu.','📇 Визитки дают и берут двумя руками; хорошо, если на обороте текст по-китайски.','🔍 Проверяйте поставщика: лицензия (营业执照), реальный завод, а не посредник; заказывайте образцы и независимую инспекцию перед отгрузкой.','💰 Предоплату — через защищённые схемы (Trade Assurance на Alibaba, аккредитив), не на личные карты.','🤝 Торг уместен, особенно на оптовых рынках; цена зависит от объёма (MOQ).','🚚 Доставка в Казахстан — через Хоргос / Достык или карго-компании; уточняйте таможенное оформление и сертификаты.'],
 AE:['🕐 Рабочая неделя — пн–пт; в пятницу днём многие офисы закрыты на молитву.','🤝 Рукопожатие — правой рукой; женщине — только если она первая протянула руку.','📄 Для торговли нужна лицензия во фризоне или на материке — уточняйте у консультантов.'],
 TR:['☕ Переговоры часто начинаются с чая — не торопитесь сразу к делу.','💵 Цены на оптовых рынках — обычно в долларах или евро, торг обязателен.','🧾 Для экспорта — просите инвойс и сертификат происхождения.'],
 _:['📇 Возьмите визитки и презентацию на английском (и на местном языке, если есть).','📍 Сохраните адреса встреч в офлайн-картах и закладывайте время на пробки.','🧾 Сохраняйте все чеки — пригодятся для отчёта и возврата налогов.','🔍 Проверяйте партнёров: регистрация компании, отзывы, реальный адрес.']};
const BIZPH={CN:[['Здравствуйте','你好','нихао'],['Сколько стоит оптом?','批发价多少？','пифа цзя дуошао'],['Минимальный заказ?','最少起订量是多少？','цзуйшао ци дин лян ши дуошао'],['Можно образец?','可以要样品吗？','кэи яо янпинь ма'],['Скидка за объём?','量大能便宜吗？','лян да нэн пяньи ма'],['Сроки производства?','生产周期多久？','шэнчань чжоуци дуо цзю'],['Отправьте в WeChat','发微信给我','фа вэйсинь гэй во'],['Это фабрика?','你们是工厂吗？','нимэн ши гунчан ма']],
 _:[['Wholesale price?','Оптовая цена?'],['Minimum order quantity?','Минимальный заказ?'],['Can I get a sample?','Можно образец?'],['Discount for volume?','Скидка за объём?'],['Lead time?','Сроки производства?'],['Are you the manufacturer?','Вы производитель?'],['Please send an invoice','Пришлите счёт, пожалуйста']]};
function cityKey(){const n=((tc().enName||'')+' '+T.dest.name).toLowerCase();return /guangzhou|гуанчжоу/.test(n)?'guangzhou':/yiwu|иу\b/.test(n)?'yiwu':/dubai|дубай/.test(n)?'dubai':/istanbul|стамбул/.test(n)?'istanbul':''}
async function bizLoad(k){const c=tc();c.biz=c.biz||{};if(c.biz[k]&&c.biz[k].v===2&&Date.now()-c.biz[k].t<7*864e5)return c.biz[k].d;const d0=T.dest,b=BIZD[k];const r=k==='meet'||k==='bank'?6000:25000;const H=HB();const cx=k==='meet'||k==='bank'?H:d0;
 const q=`[out:json][timeout:30];(${b[3].split(';').map(x=>x+`(around:${r},${cx.lat},${cx.lng});`).join('')});out center 120;`;const d=await OP(q);
 const L=d.elements.map(x=>{const t=x.tags||{},lat=x.lat||(x.center&&x.center.lat),lng=x.lon||(x.center&&x.center.lon);const n=t['name:ru']||t['name:en']||t.name;if(!n||!lat)return null;return{n,local:t.name!==n?t.name:'',lat,lng,m:dist(H.lat,H.lng,lat,lng),hrs:t.opening_hours||'',tel:t.phone||t['contact:phone']||'',web:t.website||t['contact:website']||'',wp:t.wikipedia||'',ty:t.shop||t.amenity||t.office||t.industrial||t.man_made||''}}).filter(Boolean).sort((a,b)=>a.m-b.m);
 const seen=new Set();const out=L.filter(x=>{const z=x.n.toLowerCase();if(seen.has(z))return false;seen.add(z);return true}).slice(0,60);c.biz[k]={v:2,t:Date.now(),d:out};saveTrips();return out}
function bizLinks(k){const city=tc().enName||T.dest.name,cn=T.dest.cc==='CN',q=s=>encodeURIComponent(s);const H=HB();const L=[[`🗺️ ${BIZD[k][2]} — в Google Картах`,`https://www.google.com/maps/search/${q(BIZD[k][4]+' '+city)}/@${T.dest.lat},${T.dest.lng},12z`]];
 if(k==='expo')L.push(['📅 Выставки в городе на ваши даты',`https://www.google.com/search?q=${q('exhibitions trade shows '+city+' '+T.from.slice(0,7))}`],['🌐 Календарь выставок (10times)',`https://www.google.com/search?q=${q('site:10times.com '+city)}`]);
 if(k==='factory'||k==='buyer'||k==='textile'||k==='tech'||k==='furn'||k==='auto'||k==='build'){L.push(['🔎 Поставщики на Alibaba','https://www.alibaba.com/'],['🔎 Made-in-China.com','https://www.made-in-china.com/']);if(cn)L.push(['🔎 1688.com — внутренний опт Китая','https://www.1688.com/'])}
 if(k==='meet')L.push(['🏢 Коворкинги и переговорные',`https://www.google.com/maps/search/${q('coworking meeting room')}/@${H.lat},${H.lng},14z`]);
 if(k==='gov')L.push(['🏛️ Посольство и консульство вашей страны','#emb'],[`🤝 Торгпредство / бизнес-ассоциация ${CITNAME(T.cit||'KZ')}`,`https://www.google.com/search?q=${q('торговое представительство '+CITNAME(T.cit||'KZ')+' '+city)}`]);
 if(k==='logist')L.push(['📦 Карго в вашу страну',`https://www.google.com/search?q=${q('карго '+city+' '+CITNAME(T.cit||'KZ'))}`]);
 if(k==='bank')L.push(['💱 Курс валют','#money']);
 return L.map(([t,u])=>u[0]==='#'?`<button class="act" style="width:100%;margin-bottom:6px" data-v="${u.slice(1)}">${t}</button>`:`<a class="act" style="width:100%;margin-bottom:6px" href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}
function bizCats(){const s=T.biz&&T.biz.length?T.biz:['meet','gov','bank'];return [...new Set([...s,'gov','bank','logist'])]}
let BZK='';
VIEWS.biz=function(k){const cats=bizCats();BZK=k||BZK||cats[0];if(!cats.includes(BZK))BZK=cats[0];const b=BIZD[BZK],ck=cityKey(),cur=(BIZCITY[ck]||{})[BZK]||[];
 page('💼 Бизнес-гид',`<div class="chiprow">${cats.map(x=>`<button data-bz="${x}" class="${x===BZK?'on':''}">${BIZD[x][1]} ${BIZD[x][2].split(',')[0]}</button>`).join('')}</div>
 <div class="card grad"><b style="font-size:17px">${b[1]} ${b[2]}</b><small style="display:block;color:var(--mut);margin-top:4px">${esc(T.dest.name)} · считаем от ${BZK==='meet'||BZK==='bank'?'отеля':'центра города'}</small></div>
 ${cur.length?`<div class="sec">⭐ Главное в ${esc(T.dest.name)}</div>${cur.map(([n,d,u,g])=>`<div class="li"><b>${esc(n)}</b><small>${esc(d)}</small><div class="acts">${u?`<a class="act" href="${u}" target="_blank" rel="noopener">🌐 Сайт</a>`:''}<a class="act pri" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(g)}" target="_blank">🗺️ Google Карты</a><a class="act" href="https://www.google.com/maps/dir/?api=1&origin=${HB().lat},${HB().lng}&destination=${encodeURIComponent(g)}" target="_blank">🧭 Маршрут</a></div></div>`).join('')}`:''}
 <div class="sec">🔗 Быстрые ссылки</div>${bizLinks(BZK)}
 <div class="sec">📍 Найдено на карте</div><div id="bzlist"><div class="spin"></div></div><p class="foot">Данные OpenStreetMap — перед визитом уточняйте адрес и часы работы.</p>`);
 bizLoad(BZK).then(L=>{const el=$('#bzlist');if(!el)return;el.innerHTML=L.length?L.slice(0,40).map(x=>`<div class="li"><b>${esc(x.n)}</b>${x.local?`<small>${esc(x.local)}</small>`:''}<small>${dTxt(x.m)} от отеля${x.hrs?' · 🕒 '+esc(x.hrs):''}</small>${x.tel?`<small>📞 <a href="tel:${esc(x.tel.split(/[;,]/)[0].replace(/[^\d+]/g,''))}">${esc(x.tel.split(/[;,]/)[0])}</a></small>`:''}${pbtns({...x,e:b[1]})}${publicWebsite(x.web)?`<a class="act" style="margin-top:6px" href="${esc(publicWebsite(x.web))}" target="_blank" rel="noopener">🌐 Сайт</a>`:''}${BZK==='expo'?`<a class="act" style="margin-top:6px" href="https://www.google.com/maps/search/hotels/@${x.lat},${x.lng},15z" target="_blank">🏨 Отели рядом</a>`:''}</div>`).join(''):'<div class="li">На карте пока ничего не нашли — откройте поиск в Google Картах выше.</div>'}).catch(()=>{const el=$('#bzlist');if(el)el.innerHTML='<div class="li">Не удалось загрузить — нет связи. Ссылки выше работают.</div>'})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-bz]');if(b)VIEWS.biz(b.dataset.bz)});
VIEWS.biztips=function(){const t=BIZTIP[T.dest.cc]||BIZTIP._;const P=BIZPH[T.dest.cc]||BIZPH._;
 page('📇 Деловые советы',`<div class="card grad"><b>${flagE(T.dest.cc)} Бизнес в стране: ${esc(T.dest.country||'')}</b></div>${t.map(x=>`<div class="li">${esc(x)}</div>`).join('')}${T.dest.cc!=='CN'?BIZTIP._.map(x=>`<div class="li">${esc(x)}</div>`).join(''):''}
 <div class="sec">💬 Фразы для переговоров</div>${P.map(p=>`<div class="li"><b>${esc(p[1])}</b><small>${esc(p[0])}${p[2]?' · '+esc(p[2]):''}</small></div>`).join('')}
 <a class="act pri" style="width:100%;margin-top:8px" data-v="trans">🗣️ Переводчик камерой и голосом</a>`)};
VIEWS.meetings=function(){const stored=LS.get('meet_'+T.id,[]),M=Array.isArray(stored)?stored.slice():[];
 page('📋 Встречи',`<div class="card"><b>Новая встреча или событие</b><input class="inp" id="mt_n" maxlength="120" placeholder="Название · с кем / компания"><div class="row"><input class="inp" type="date" id="mt_d" value="${T.from}" min="${T.from}" max="${T.to}"><input class="inp" type="time" id="mt_t" value="10:00"></div><input class="inp" id="mt_a" maxlength="250" placeholder="Адрес или место"><label class="lab" for="mt_duration">Длительность (минуты)</label><input class="inp" type="number" id="mt_duration" min="5" max="1440" value="60"><textarea class="inp" id="mt_note" maxlength="1000" rows="2" placeholder="Заметки: что обсудить, что привезти"></textarea><button class="act pri" style="width:100%" id="mt_add">➕ Добавить</button></div>
 ${unifiedMeetings(T).map((m,i)=>`<div class="li"><b>${esc(m.d.slice(8))}.${esc(m.d.slice(5,7))} · ${esc(m.t)} — ${esc(m.n)}</b>${m.a?`<small>📍 ${esc(m.a)}</small>`:''}${m.note?`<small>📝 ${esc(m.note)}</small>`:''}<div class="acts">${m.a?`<a class="act pri" href="https://www.google.com/maps/dir/?api=1&origin=${HB().lat},${HB().lng}&destination=${encodeURIComponent(m.a+', '+T.dest.name)}" target="_blank">🧭 Маршрут</a>`:''}<button class="act" data-u-ics="${esc(String(m.id))}">В календарь (.ics)</button><button class="act" data-mdel="${esc(String(m.id))}">🗑️</button></div></div>`).join('')||'<p class="foot">Пока нет встреч. Они видны только на этом телефоне.</p>'}`,'plan');
 $('#mt_add').onclick=()=>{const n=$('#mt_n').value.trim();if(!n)return toast('Введите название');const d=$('#mt_d').value,t=$('#mt_t').value,duration=Number($('#mt_duration').value);if(!d||d<T.from||d>T.to||!/^\d{2}:\d{2}$/.test(t)||!Number.isFinite(duration)||duration<5||duration>1440)return toast('Проверьте дату, время и длительность');M.push({id:Date.now(),n,d,t,duration,a:$('#mt_a').value.trim(),note:$('#mt_note').value.trim()});try{localStorage.setItem('voy_meet_'+T.id,JSON.stringify(M));VIEWS.meetings()}catch{toast('Не удалось сохранить встречу на устройстве')}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-mdel]');if(!b)return;LS.set('meet_'+T.id,LS.get('meet_'+T.id,[]).filter(m=>m.id!=b.dataset.mdel));VIEWS.meetings()});
VIEWS.medtrip=()=>nearView('med');
VIEWS.study=function(){const city=tc().enName||T.dest.name;page('🎓 Учёба',`${['university','language school','library','coworking'].map(q=>`<a class="act" style="width:100%;margin-bottom:6px" href="https://www.google.com/maps/search/${encodeURIComponent(q+' '+city)}" target="_blank">🗺️ ${({university:'Университеты',['language school']:'Языковые школы',library:'Библиотеки',coworking:'Где позаниматься (коворкинги)'})[q]}</a>`).join('')}`)};
function purposeGroup(){const p=T.purpose||'tour';
 if(p==='biz')return ['Бизнес',[['biz','💼','Бизнес-гид','#364fc7'],...(T.biz||[]).slice(0,5).map(k=>['bz_'+k,BIZD[k][1],BIZD[k][2].split(',')[0],'#1c7ed6']),['meetings','📋','Встречи','#0b7285'],['biztips','📇','Деловые советы','#5f3dc4']]];
 if(p==='med')return ['Лечение',[['medtrip','🏥','Клиники','#c92a2a'],['trans','🗣️','Переводчик для врача','#1098ad']]];
 if(p==='study')return ['Учёба',[['study','🎓','Учёба','#364fc7']]];
 return null}
BIZ.forEach(([k])=>VIEWS['bz_'+k]=()=>VIEWS.biz(k));

/* ---------- старт ---------- */
/* SOS всегда можно отправить и без чата: готовый текст с местом для SMS, WhatsApp или другого приложения. */
function sosDialog(lat,lng){
 const text='SOS! '+(me()?.n||'')+': мне нужна помощь.'+(lat!=null?' Я здесь: '+gm(lat,lng):T.hotel?.name?' Наш отель: '+T.hotel.name:'');
 const body=encodeURIComponent(text);
 showFull(`<div class="j-phrase-dialog"><div class="big">SOS</div><p id="j-sos-state" role="status">Отправляем в чат семьи…</p>
  <a class="act pri" style="width:100%" href="sms:?&body=${body}">Отправить по SMS</a>
  <a class="act" style="width:100%;margin-top:8px" href="https://wa.me/?text=${body}" target="_blank" rel="noopener noreferrer">Отправить в WhatsApp</a>
  ${navigator.share?'<button class="act" style="width:100%;margin-top:8px" id="j-sos-share">Другое приложение</button>':''}
  <p class="foot">Выберите, кому отправить, и нажмите отправку в открывшемся приложении.</p>
  <p class="foot">Семейный SOS не заменяет обращение за экстренной помощью.</p>${emergNumbersHTML()}</div>`);
 const share=$('#j-sos-share');if(share)share.onclick=()=>navigator.share({text}).catch(()=>{});
}
document.addEventListener('click',e=>{if(e.target.closest('[data-sossend]')){if(!me())return pickMe(()=>VIEWS.sos());const trip=T,user=me(trip)?.uid;const go=(p)=>{if(T!==trip||me(trip)?.uid!==user)return;const lat=p?+p.coords.latitude.toFixed(5):null,lng=p?+p.coords.longitude.toFixed(5):null;if(p||!$('#j-sos-state'))sosDialog(lat,lng);return send({k:'sos',lat,lng}).then(ok=>{const state=$('#j-sos-state');if(state)state.textContent=ok?'SOS отправлен в чат семьи. Для надёжности отправьте ещё и SMS.':'В чат SOS не ушёл. Отправьте его сами:'})};sosDialog(null,null);navigator.geolocation?navigator.geolocation.getCurrentPosition(go,()=>go(null),{timeout:10000}):go(null)}});
/* ---------- защита от белого экрана ---------- */
let BOOTERR='';
function visibleScr(){return [...document.querySelectorAll('.scr')].some(s=>getComputedStyle(s).display!=='none'&&s.innerHTML.length>50)}
function rescue(msg){if(document.getElementById('rescue'))return;const d=document.createElement('div');d.id='rescue';d.style.cssText='position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:24px;background:rgba(255,250,244,.96);font:16px -apple-system,sans-serif;color:#14213d;text-align:center';
 d.innerHTML=`<div style="max-width:360px"><div style="font-size:52px">🧭</div><h2 style="margin:8px 0">Что-то пошло не так</h2><p style="color:#6b7486">Нажмите «Обновить». Если не поможет — «Сбросить кэш» (ваши поездки сохранятся).</p><button id="rsc1" style="width:100%;padding:14px;border:0;border-radius:16px;background:#7048e8;color:#fff;font-weight:800;font-size:16px;margin:6px 0">🔄 Обновить</button><button id="rsc2" style="width:100%;padding:14px;border:0;border-radius:16px;background:#eee;font-weight:800;font-size:16px;margin:6px 0">🧹 Сбросить кэш</button><button id="rsc3" style="width:100%;padding:12px;border:0;border-radius:16px;background:none;color:#7048e8;font-weight:700">📋 Открыть «Мои поездки»</button><small style="display:block;margin-top:12px;color:#aaa;word-break:break-word">${esc(String(msg||'').slice(0,160))}</small></div>`;
 document.body.appendChild(d);
 d.querySelector('#rsc1').onclick=()=>location.reload();
 d.querySelector('#rsc2').onclick=async()=>{try{for(const k of await caches.keys())await caches.delete(k);const r=await navigator.serviceWorker.getRegistrations();for(const x of r)await x.unregister()}catch(e){}location.reload()};
 d.querySelector('#rsc3').onclick=()=>{d.remove();try{renderLand();show('land')}catch(e){rescue(e)}}}
window.addEventListener('error',e=>{BOOTERR=(e.message||'')+' @'+(e.lineno||'');if(!visibleScr())setTimeout(()=>{if(!visibleScr())rescue(BOOTERR)},300)});
window.addEventListener('unhandledrejection',e=>{BOOTERR=String(e.reason&&e.reason.message||e.reason)});
setTimeout(()=>{if(!visibleScr()){try{if(curTrip())openGuide();else{renderLand();show('land')}}catch(e){BOOTERR=e.message}setTimeout(()=>{if(!visibleScr())rescue(BOOTERR||'Экран не открылся')},800)}},3500);
installJourneyFeatures();
installExperiences();
installDiscovery();
installOfflineDemo();
installUnified();
installTourEditor();
VIEWS.coverExplore=()=>showExplore(cityCoverState(T).recommendation?.filter||'any');
document.addEventListener('visibilitychange',refreshCityCover);
(function init(){
 const hash=location.hash, invitation=hash.startsWith('#trip=');
 if(invitation)history.replaceState(null,'',location.pathname+location.search);
 gte();
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
 try{updateSavedExamples();if(['cities','nature'].includes(new URLSearchParams(location.search).get('view'))){
  show('land');
  const landing=$('#s-land');
  landing.innerHTML=`<main class="j-shell j-gallery"><header><a href="?view=home">← JoliDay</a><h1>Города</h1><p>Центр, вечерние огни и известные места. У каждого снимка указан автор.</p></header>${cityGallery()}</main>`;
  if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
 }else if(new URLSearchParams(location.search).get('view')==='home'){const asked=location.hash.match(/^#open-(\w+)$/);if(asked){history.replaceState(null,'',location.pathname);openCityDemo(asked[1])}if(!asked){if(curTrip()&&!isDemo(curTrip())&&!isRetiredDemo(curTrip()))openGuide();else showLanding()}else if(!curTrip())showLanding()}else if(curTrip()&&!isRetiredDemo(curTrip()))openGuide();else showLanding()}catch(e){BOOTERR=e.message;console.error(e);try{renderLand();show('land')}catch(e2){rescue(e.message)}}
 let returnTo;
 try{
  returnTo=sessionStorage.getItem('joliday-language-return');
  sessionStorage.removeItem('joliday-language-return');
 }catch{}
 if(T&&returnTo==='near')VIEWS.near();
 if(invitation)showTripInvitation(hash.slice(6));
 else if(!LS.get('lang',null)&&detectLang()!=='ru')renderLang();
})();

