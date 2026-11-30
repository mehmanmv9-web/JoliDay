// Built-in wording for the main travel and offline screens. The first entry is the source text.
const joliLocaleOrder=['ru','en','kk','az','uz','ky','tg','ar','fr','de','es','it','uk','tr','be'];
const joliLocaleRows=[
['Всё готово к поездке.','Ready for your trip.','Сапарға бәрі дайын.','Səyahətə hər şey hazırdır.','Sayohatga hammasi tayyor.','Сапарга баары даяр.','Ҳама чиз барои сафар омода аст.','كل شيء جاهز للرحلة.','Tout est prêt pour le voyage.','Alles bereit für die Reise.','Todo listo para el viaje.','Tutto pronto per il viaggio.','Усе готово до подорожі.','Yolculuk için her şey hazır.','Усё гатова да паездкі.'],
['Всё готово','All set','Бәрі дайын','Hər şey hazırdır','Hammasi tayyor','Баары даяр','Ҳама чиз омода аст','كل شيء جاهز','Tout est prêt','Alles bereit','Todo listo','Tutto pronto','Усе готово','Her şey hazır','Усё гатова'],
['к поездке.','for your trip.','сапарға.','səyahətə.','sayohatga.','сапарга.','барои сафар.','للرحلة.','pour le voyage.','für die Reise.','para el viaje.','per il viaggio.','до подорожі.','yolculuk için.','да паездкі.'],
['Ваш путеводитель','Your travel guide','Саяхат нұсқаулығыңыз','Səyahət bələdçiniz','Sayohat qoʻllanmangiz','Саякат жол көрсөткүчүңүз','Роҳнамои сафари шумо','دليل سفرك','Votre guide de voyage','Ihr Reiseführer','Tu guía de viaje','La tua guida di viaggio','Ваш путівник','Seyahat rehberiniz','Ваш даведнік'],
['Даты, отель и места рядом в одном путеводителе для всей семьи.','Dates, your hotel and places nearby in one guide for the whole family.','Күндер, қонақүй және маңайдағы орындар бүкіл отбасыға арналған бір нұсқаулықта.','Tarixlər, otel və yaxınlıqdakı məkanlar bütün ailə üçün bir bələdçidə.','Sanalar, mehmonxona va yaqin joylar butun oila uchun bitta qoʻllanmada.','Күндөр, мейманкана жана жакын жерлер бүт үй-бүлө үчүн бир жол көрсөткүчтө.','Санаҳо, меҳмонхона ва ҷойҳои наздик дар як роҳнамо барои тамоми оила.','المواعيد والفندق والأماكن القريبة في دليل واحد لكل العائلة.','Les dates, votre hôtel et les lieux à proximité dans un guide pour toute la famille.','Termine, Hotel und Orte in der Nähe in einem Reiseführer für die ganze Familie.','Fechas, hotel y lugares cercanos en una guía para toda la familia.','Date, hotel e luoghi vicini in una guida per tutta la famiglia.','Дати, готель і місця поруч в одному путівнику для всієї родини.','Tarihler, otel ve yakındaki yerler tüm aile için tek rehberde.','Даты, гатэль і месцы побач у адным даведніку для ўсёй сям’і.'],
['Создать поездку','Create a trip','Сапар құру','Səyahət yarat','Sayohat yaratish','Сапар түзүү','Эҷоди сафар','إنشاء رحلة','Créer un voyage','Reise erstellen','Crear un viaje','Crea un viaggio','Створити подорож','Seyahat oluştur','Стварыць паездку'],
['Из билета и ваучера','From a ticket and voucher','Билет пен ваучерден','Bilet və vauçerdən','Chipta va vaucher orqali','Билет жана ваучерден','Аз чипта ва ваучер','من تذكرة وقسيمة','À partir d’un billet et d’un bon','Aus Ticket und Voucher','Desde un billete y un vale','Da biglietto e voucher','З квитка та ваучера','Bilet ve kupondan','З білета і ваўчара'],
['Посмотреть пример','View a sample trip','Үлгіні көру','Nümunəyə bax','Namunani koʻrish','Мисалды көрүү','Дидани намуна','عرض رحلة نموذجية','Voir un exemple','Beispiel ansehen','Ver un ejemplo','Vedi un esempio','Переглянути приклад','Örneği gör','Паглядзець прыклад'],
['Алматы','Almaty','Алматы','Almatı','Olmaota','Алматы','Алмаато','ألماتي','Almaty','Almaty','Almatý','Almaty','Алмати','Almatı','Алматы'],
['Дубай','Dubai','Дубай','Dubay','Dubay','Дубай','Дубай','دبي','Dubaï','Dubai','Dubái','Dubai','Дубай','Dubai','Дубай'],
['Перед вылетом','Before departure','Ұшар алдында','Uçuşdan əvvəl','Parvozdan oldin','Учар алдында','Пеш аз парвоз','قبل المغادرة','Avant le départ','Vor dem Abflug','Antes de salir','Prima della partenza','Перед вильотом','Uçuştan önce','Перад вылетам'],
['На месте','At your destination','Барған жерде','Yerində','Manzilda','Барган жерде','Дар ҷойи сафар','في الوجهة','Sur place','Vor Ort','En el destino','A destinazione','На місці','Varış yerinde','На месцы'],
['Без связи','Offline','Байланыссыз','Oflayn','Oflayn','Байланышсыз','Бе интернет','دون اتصال','Hors ligne','Offline','Sin conexión','Offline','Без зв’язку','Çevrimdışı','Без сувязі'],
['Мои поездки','My trips','Сапарларым','Səyahətlərim','Sayohatlarim','Сапарларым','Сафарҳои ман','رحلاتي','Mes voyages','Meine Reisen','Mis viajes','I miei viaggi','Мої подорожі','Seyahatlerim','Мае паездкі'],
['Демонстрационная поездка','Sample trip','Сапар үлгісі','Nümunəvi səyahət','Namunaviy sayohat','Үлгү сапар','Сафари намунавӣ','رحلة نموذجية','Voyage d’exemple','Beispielreise','Viaje de ejemplo','Viaggio di esempio','Демонстраційна подорож','Örnek seyahat','Дэманстрацыйная паездка'],
['Выйти из примера','Exit sample trip','Үлгіден шығу','Nümunədən çıx','Namunadan chiqish','Мисалдан чыгуу','Баромадан аз намуна','الخروج من الرحلة النموذجية','Quitter l’exemple','Beispiel verlassen','Salir del ejemplo','Esci dall’esempio','Вийти з прикладу','Örnekten çık','Выйсці з прыкладу'],
['Все инструменты','All tools','Барлық құралдар','Bütün alətlər','Barcha vositalar','Бардык куралдар','Ҳама абзорҳо','كل الأدوات','Tous les outils','Alle Werkzeuge','Todas las herramientas','Tutti gli strumenti','Усі інструменти','Tüm araçlar','Усе інструменты'],
['Офлайн-демо','Offline demo','Офлайн үлгі','Oflayn nümunə','Oflayn demo','Офлайн үлгү','Намунаи офлайн','عرض دون اتصال','Démo hors ligne','Offline-Demo','Demostración sin conexión','Demo offline','Офлайн-демо','Çevrimdışı demo','Афлайн-дэма'],
['JoliDay офлайн','JoliDay offline','JoliDay офлайн','Oflayn JoliDay','JoliDay oflayn','JoliDay офлайн','JoliDay офлайн','JoliDay دون اتصال','JoliDay hors ligne','JoliDay offline','JoliDay sin conexión','JoliDay offline','JoliDay офлайн','JoliDay çevrimdışı','JoliDay афлайн'],
['Где наши?','Where is everyone?','Жақындарым қайда?','Ailəm haradadır?','Yaqinlarim qayerda?','Жакындарым кайда?','Наздиконам куҷоянд?','أين أفراد العائلة؟','Où est la famille ?','Wo ist die Familie?','¿Dónde está la familia?','Dov’è la famiglia?','Де наші?','Ailem nerede?','Дзе нашы?'],
['Найти рядом','Find nearby','Жақыннан табу','Yaxınlıqda tap','Yaqindan topish','Жакындан табуу','Ёфтан дар наздикӣ','العثور على القريبين','Trouver à proximité','In der Nähe finden','Encontrar cerca','Trova nelle vicinanze','Знайти поруч','Yakında bul','Знайсці побач'],
['Последние отметки семьи','Latest family locations','Отбасының соңғы белгілері','Ailənin son məkanları','Oilaning soʻnggi belgilari','Үй-бүлөнүн акыркы белгилери','Ҷойҳои охирини оила','آخر مواقع العائلة','Dernières positions de la famille','Letzte Standorte der Familie','Últimas ubicaciones de la familia','Ultime posizioni della famiglia','Останні позначки родини','Ailenin son konumları','Апошнія адзнакі сям’і'],
['Точка встречи','Meeting point','Кездесу орны','Görüş nöqtəsi','Uchrashuv joyi','Жолугушуу жери','Ҷойи вохӯрӣ','نقطة الالتقاء','Point de rendez-vous','Treffpunkt','Punto de encuentro','Punto di incontro','Місце зустрічі','Buluşma noktası','Месца сустрэчы'],
['Семейный QR','Family QR','Отбасылық QR','Ailə QR kodu','Oila QR kodi','Үй-бүлөлүк QR','QR-и оилавӣ','رمز QR للعائلة','QR familial','Familien-QR','QR familiar','QR di famiglia','Сімейний QR','Aile QR kodu','Сямейны QR'],
['Скачать поездку','Download trip','Сапарды жүктеу','Səyahəti endir','Sayohatni yuklab olish','Сапарды жүктөө','Боргирии сафар','تنزيل الرحلة','Télécharger le voyage','Reise herunterladen','Descargar el viaje','Scarica il viaggio','Завантажити подорож','Seyahati indir','Спампаваць паездку'],
['Карта домой','Map back to the hotel','Қонақүйге апарар карта','Otelə qayıdış xəritəsi','Mehmonxonaga qaytish xaritasi','Мейманканага кайтуу картасы','Харитаи бозгашт ба меҳмонхона','خريطة العودة إلى الفندق','Carte de retour à l’hôtel','Karte zum Hotel','Mapa de vuelta al hotel','Mappa per tornare in hotel','Карта до готелю','Otele dönüş haritası','Карта да гатэля'],
['Разговорник','Phrasebook','Тілашар','Danışıq kitabçası','Soʻzlashgich','Сүйлөшмө','Иборанома','دليل العبارات','Guide de conversation','Sprachführer','Guía de conversación','Frasario','Розмовник','Konuşma kılavuzu','Размоўнік'],
['Места без сети','Places offline','Офлайн орындар','Oflayn məkanlar','Oflayn joylar','Офлайн жерлер','Ҷойҳо бе интернет','أماكن دون اتصال','Lieux hors ligne','Orte offline','Lugares sin conexión','Luoghi offline','Місця офлайн','Çevrimdışı yerler','Месцы афлайн'],
['Мне нужна помощь','I need help','Маған көмек керек','Köməyə ehtiyacım var','Menga yordam kerak','Мага жардам керек','Ба ман ёрӣ лозим','أحتاج إلى مساعدة','J’ai besoin d’aide','Ich brauche Hilfe','Necesito ayuda','Ho bisogno di aiuto','Мені потрібна допомога','Yardıma ihtiyacım var','Мне патрэбна дапамога'],
['Пример поиска','Search demo','Іздеу үлгісі','Axtarış nümunəsi','Qidiruv namunasi','Издөө үлгүсү','Намунаи ҷустуҷӯ','عرض البحث','Exemple de recherche','Suchdemo','Demostración de búsqueda','Demo di ricerca','Приклад пошуку','Arama örneği','Прыклад пошуку'],
['Отель','Hotel','Қонақүй','Otel','Mehmonxona','Мейманкана','Меҳмонхона','الفندق','Hôtel','Hotel','Hotel','Hotel','Готель','Otel','Гатэль'],
['Весь район','Entire area','Бүкіл аудан','Bütün ərazi','Butun hudud','Бүт аймак','Тамоми минтақа','المنطقة كاملة','Tout le quartier','Gesamtes Gebiet','Toda la zona','Intera zona','Увесь район','Tüm bölge','Увесь раён'],
['Семейный чат','Family chat','Отбасылық чат','Ailə söhbəti','Oila chati','Үй-бүлөлүк чат','Чати оилавӣ','دردشة العائلة','Chat familial','Familienchat','Chat familiar','Chat di famiglia','Сімейний чат','Aile sohbeti','Сямейны чат'],
['Паспорта','Passports','Паспорттар','Pasportlar','Pasportlar','Паспорттор','Шиносномаҳо','جوازات السفر','Passeports','Reisepässe','Pasaportes','Passaporti','Паспорти','Pasaportlar','Пашпарты'],
['Хранилище паспортов','Passport vault','Паспорт қоймасы','Pasport seyfi','Pasport seyfi','Паспорт сактагычы','Махзани шиносномаҳо','خزنة جوازات السفر','Coffre des passeports','Pass-Tresor','Caja fuerte de pasaportes','Cassaforte dei passaporti','Сховище паспортів','Pasaport kasası','Сховішча пашпартоў'],
['Сохранить','Save','Сақтау','Saxla','Saqlash','Сактоо','Захира кардан','حفظ','Enregistrer','Speichern','Guardar','Salva','Зберегти','Kaydet','Захаваць'],
['Отмена','Cancel','Бас тарту','Ləğv et','Bekor qilish','Жокко чыгаруу','Бекор кардан','إلغاء','Annuler','Abbrechen','Cancelar','Annulla','Скасувати','İptal','Скасаваць'],
['Принять приглашение','Accept invitation','Шақыруды қабылдау','Dəvəti qəbul et','Taklifni qabul qilish','Чакырууну кабыл алуу','Қабули даъват','قبول الدعوة','Accepter l’invitation','Einladung annehmen','Aceptar invitación','Accetta invito','Прийняти запрошення','Daveti kabul et','Прыняць запрашэнне'],
['Поделиться с семьёй','Share with your family','Отбасымен бөлісу','Ailə ilə paylaş','Oila bilan ulashish','Үй-бүлө менен бөлүшүү','Мубодила бо оила','المشاركة مع العائلة','Partager avec la famille','Mit der Familie teilen','Compartir con la familia','Condividi con la famiglia','Поділитися з родиною','Aileyle paylaş','Падзяліцца з сям’ёй'],
["Последние отметки и контакты","Latest locations and contacts","Соңғы белгілер мен байланыстар","Son məkanlar və əlaqələr","Soʻnggi belgilar va kontaktlar","Акыркы белгилер жана байланыштар","Ҷойҳои охирин ва тамосҳо","آخر المواقع وجهات الاتصال","Dernières positions et contacts","Letzte Standorte und Kontakte","Últimas ubicaciones y contactos","Ultime posizioni e contatti","Останні позначки й контакти","Son konumlar ve kişiler","Апошнія адзнакі і кантакты"],
["Подключить два телефона по Wi‑Fi","Connect two phones over Wi-Fi","Екі телефонды Wi-Fi арқылы қосу","İki telefonu Wi-Fi ilə qoş","Ikki telefonni Wi-Fi orqali ulang","Эки телефонду Wi-Fi аркылуу туташтыруу","Пайваст кардани ду телефон тавассути Wi-Fi","ربط هاتفين عبر Wi-Fi","Connecter deux téléphones en Wi-Fi","Zwei Telefone per WLAN verbinden","Conecta dos teléfonos por Wi-Fi","Collega due telefoni via Wi-Fi","З’єднати два телефони через Wi-Fi","İki telefonu Wi-Fi ile bağla","Злучыць два тэлефоны праз Wi-Fi"],
["Адрес, время и ориентир","Address, time and landmark","Мекенжай, уақыт және бағдар","Ünvan, vaxt və orientir","Manzil, vaqt va moʻljal","Дарек, убакыт жана багыт","Суроға, вақт ва нишона","العنوان والوقت والمعلم","Adresse, heure et repère","Adresse, Zeit und Orientierungspunkt","Dirección, hora y punto de referencia","Indirizzo, orario e punto di riferimento","Адреса, час і орієнтир","Adres, saat ve buluşma işareti","Адрас, час і арыенцір"],
["Передать карточку поездки","Share the trip card","Сапар картасын бөлісу","Səyahət kartını paylaş","Sayohat kartasini ulashish","Сапар картасын бөлүшүү","Мубодилаи корти сафар","مشاركة بطاقة الرحلة","Partager la fiche du voyage","Reisekarte teilen","Compartir la tarjeta del viaje","Condividi la scheda del viaggio","Поділитися карткою подорожі","Seyahat kartını paylaş","Падзяліцца карткай паездкі"],
["Проверить набор для авиарежима","Check what is ready for airplane mode","Ұшу режиміне арналған жинақты тексеру","Təyyarə rejimi üçün dəsti yoxla","Parvoz rejimi toʻplamini tekshirish","Учуу режими үчүн топтомду текшерүү","Санҷидани маҷмӯа барои реҷаи парвоз","تحقق مما هو جاهز لوضع الطيران","Vérifier les données disponibles en mode avion","Download für den Flugmodus prüfen","Comprueba qué está listo para el modo avión","Verifica cosa è pronto per la modalità aereo","Перевірити набір для режиму польоту","Uçak modu için indirilenleri kontrol et","Праверыць набор для рэжыму палёту"],
["Отель, встреча и сохранённый маршрут","Hotel, meeting point and saved route","Қонақүй, кездесу орны және сақталған бағыт","Otel, görüş nöqtəsi və saxlanmış marşrut","Mehmonxona, uchrashuv joyi va saqlangan yoʻnalish","Мейманкана, жолугушуу жери жана сакталган каттам","Меҳмонхона, ҷои вохӯрӣ ва масири захирашуда","الفندق ونقطة الالتقاء والمسار المحفوظ","Hôtel, rendez-vous et itinéraire enregistré","Hotel, Treffpunkt und gespeicherte Route","Hotel, encuentro y ruta guardada","Hotel, incontro e percorso salvato","Готель, зустріч і збережений маршрут","Otel, buluşma noktası ve kayıtlı rota","Гатэль, сустрэча і захаваны маршрут"],
["Фразы и доступная озвучка","Phrases and available audio","Сөз тіркестері және қолжетімді дыбыс","İfadələr və mövcud səsləndirmə","Iboralar va mavjud ovoz","Сөз айкаштары жана жеткиликтүү үн","Ибораҳо ва садои дастрас","عبارات وصوت متاح","Phrases et audio disponible","Sätze und verfügbare Audiowiedergabe","Frases y audio disponible","Frasi e audio disponibile","Фрази й доступне озвучення","İfadeler ve mevcut seslendirme","Фразы і даступнае агучванне"],
["Кафе, магазины, аптеки и дети","Cafés, shops, pharmacies and family places","Кафе, дүкендер, дәріханалар және балаларға арналған орындар","Kafelər, mağazalar, apteklər və uşaqlar üçün yerlər","Kafelar, doʻkonlar, dorixonalar va bolalar uchun joylar","Кафелер, дүкөндөр, дарыканалар жана балдарга ылайык жерлер","Қаҳвахонаҳо, мағозаҳо, дорухонаҳо ва ҷойҳо барои кӯдакон","مقاهٍ ومتاجر وصيدليات وأماكن للأطفال","Cafés, commerces, pharmacies et lieux pour enfants","Cafés, Läden, Apotheken und Kinderangebote","Cafés, tiendas, farmacias y lugares para niños","Bar, negozi, farmacie e luoghi per bambini","Кафе, магазини, аптеки й місця для дітей","Kafeler, mağazalar, eczaneler ve çocuklar için yerler","Кавярні, крамы, аптэкі і месцы для дзяцей"],
["Контакт и адрес на местном языке","Contact and address in the local language","Байланыс және жергілікті тілдегі мекенжай","Əlaqə və yerli dildə ünvan","Kontakt va mahalliy tildagi manzil","Байланыш жана жергиликтүү тилдеги дарек","Тамос ва суроға ба забони маҳаллӣ","جهة الاتصال والعنوان باللغة المحلية","Contact et adresse dans la langue locale","Kontakt und Adresse in der Landessprache","Contacto y dirección en el idioma local","Contatto e indirizzo nella lingua locale","Контакт і адреса місцевою мовою","Yerel dilde kişi ve adres","Кантакт і адрас на мясцовай мове"],
["Симуляция приближения и сигнала","Demo of getting closer and ringing","Жақындау және сигнал үлгісі","Yaxınlaşma və siqnal nümunəsi","Yaqinlashish va signal namoyishi","Жакындап баруу жана сигнал үлгүсү","Намунаи наздикшавӣ ва садо","محاكاة الاقتراب والتنبيه الصوتي","Simulation d’approche et de sonnerie","Demo für Annäherung und Tonsignal","Simulación de acercamiento y señal","Simulazione di avvicinamento e segnale","Імітація наближення й сигналу","Yaklaşma ve sesli sinyal demosu","Імітацыя набліжэння і сігналу"]
];
const joliBuiltIn=new Map(joliLocaleRows.map(row=>[row[0].toLowerCase(),row]));
joliBuiltIn.set('где наши',joliBuiltIn.get('где наши?'));
joliBuiltIn.set('чат семьи',joliBuiltIn.get('семейный чат'));
let joliLocalizer;
function startJoliLocalizer(code,labelRoot=document.getElementById('app')){
 joliLocalizer?.disconnect();
 const index=joliLocaleOrder.indexOf(code);
 if(index<1||!labelRoot)return;
 const words=value=>{
  const match=value.match(/^(\s*(?:\p{Extended_Pictographic}|\uFE0F|[↗→+📍])*\s*)([\s\S]+?)(\s*(?:[↗→+]|\p{Extended_Pictographic}|\uFE0F)*\s*)$/u);
  if(!match)return value;
  const translated=joliBuiltIn.get(match[2].toLowerCase())?.[index];
  return translated?match[1]+translated+match[3]:value;
 };
 const blocked='script,style,textarea,input,.notranslate,[translate="no"],.bub,.od-member-choice,.od-geo-pin,[data-name]';
 const seen=new WeakMap();
 const walk=()=>{
  const nodes=document.createTreeWalker(labelRoot,NodeFilter.SHOW_TEXT);
  while(nodes.nextNode()){
   const node=nodes.currentNode;
   if(seen.get(node)===node.data||node.parentElement?.closest(blocked))continue;
   const next=words(node.data);
   seen.set(node,next);
   if(next!==node.data)node.data=next;
  }
  labelRoot.querySelectorAll('[aria-label],[placeholder],[title]').forEach(item=>{
   if(item.closest(blocked)&&!item.matches('input,textarea'))return;
   for(const key of ['aria-label','placeholder','title']){
    const old=item.getAttribute(key);if(old===null)continue;
    const next=words(old);if(next!==old)item.setAttribute(key,next);
   }
  });
 };
 let queued=false;
 joliLocalizer=new MutationObserver(()=>{
  if(!queued){queued=true;queueMicrotask(()=>{queued=false;walk()})}
 });
 joliLocalizer.observe(labelRoot,{childList:true,subtree:true,characterData:true});
 walk();
}
