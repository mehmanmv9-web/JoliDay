/* JoliDay's browser-provided speech and translation adapters. */
const travelSpeech = (() => {
  const synthesis = window.speechSynthesis;
  const normalize = lang => lang.replaceAll('_', '-').toLowerCase();
  const primary = lang => normalize(lang).split('-')[0];
  const enhanced = voice => /neural|natural|enhanced|premium|wavenet|studio|\(улучшенн|\(премиум/i.test(voice.name);
  let playing;
  let activePhrase = null;

  function voicesFor(lang) {
    const exact = normalize(lang);
    const rank = voice => (enhanced(voice) ? 20 : 0) +
      (normalize(voice.lang) === exact ? 10 : 0) +
      (voice.localService ? 2 : 0) + (voice.default ? 1 : 0);
    return (synthesis?.getVoices() || [])
      .filter(voice => primary(voice.lang) === primary(lang) && !/novelty|compact|espeak/i.test(voice.name))
      .sort((a, b) => rank(b) - rank(a));
  }

  function stop() {
    playing = null;
    synthesis?.cancel();
  }

  function speak(text, lang, status, {slow = false, voiceURI} = {}) {
    stop();
    if (!synthesis || !window.SpeechSynthesisUtterance) {
      status('Озвучка недоступна в этом браузере.');
      return;
    }
    const voices = voicesFor(lang);
    const voice = voices.find(item => item.voiceURI === voiceURI) || voices[0];
    if (!voice && synthesis.getVoices().length) {
      status('На устройстве нет голоса для этого языка. Фразу можно показать на экране.');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voice?.lang || lang;
    if (voice) utterance.voice = voice;
    utterance.rate = slow ? .78 : 1;
    playing = utterance;
    status('Подготавливаем озвучку…');
    utterance.onstart = () => {
      if (playing === utterance) status(voice ? 'Воспроизводится · ' + voice.name : 'Воспроизводится');
    };
    utterance.onend = () => {
      if (playing === utterance) {
        playing = null;
        status(voice ? 'Голос · ' + voice.name : '');
      }
    };
    utterance.onerror = () => {
      if (playing === utterance) {
        playing = null;
        status('Озвучка сейчас недоступна. Попробуйте другой голос или покажите фразу.');
      }
    };
    synthesis.speak(utterance);
  }

  function voicePicker(element, lang) {
    const refresh = () => {
      if (!element.isConnected) return;
      const selected = element.value;
      const voices = voicesFor(lang);
      element.replaceChildren(new Option('Лучший доступный', ''));
      for (const voice of voices) {
        element.add(new Option(voice.name, voice.voiceURI));
      }
      if (voices.some(voice => voice.voiceURI === selected)) element.value = selected;
    };
    refresh();
    activePhrase = refresh;
  }

  synthesis?.addEventListener('voiceschanged', () => activePhrase?.());
  return {speak, stop, voicePicker};
})();

const travelTranslation = (() => {
  const locale = {ar:'ar-AE', en:'en-US', es:'es-ES', fr:'fr-FR', it:'it-IT', kk:'kk-KZ',
    ru:'ru-RU', tr:'tr-TR', th:'th-TH', uz:'uz-UZ', az:'az-AZ', ka:'ka-GE', vi:'vi-VN',
    de:'de-DE', be:'be-BY', ky:'ky-KG', tg:'tg-TJ', uk:'uk-UA', ko:'ko-KR', ja:'ja-JP', 'zh-CN':'zh-CN', 'zh-TW':'zh-TW', pt:'pt-PT'};
  const names = new Intl.DisplayNames(['ru'], {type:'language'});
  const code = value => {
    if (/^zh.*(?:tw|hant|hk)/i.test(value)) return 'zh-TW';
    if (/^zh/i.test(value)) return 'zh-CN';
    const base = value.toLowerCase().split('-')[0];
    return base === 'iw' ? 'he' : base;
  };
  const spokenLanguage = value => locale[value] || value;
  const languageName = value => names.of(value) || value;
  const google = (from, to, text = '', op = 'translate') =>
    'https://translate.google.com/?' + new URLSearchParams({sl:from,tl:to,op,...(text?{text}:{})});
  const onDeviceTag = value => ({'zh-CN':'zh','zh-TW':'zh-Hant'})[value] || value;

  async function translate(text, from, to, progress, signal) {
    if (from === to) return text;
    const engine = window.Translator;
    if (!engine) throw new Error('unavailable');
    const options = {sourceLanguage:onDeviceTag(from), targetLanguage:onDeviceTag(to)};
    // Браузер иногда не отвечает и не сообщает об ошибке: через 12 секунд предлагаем Google.
    let giveUp, timer, translator;
    const stalled = new Promise((resolve, reject) => { giveUp = () => reject(new Error('unavailable')); });
    stalled.catch(() => {});
    const wait = () => { clearTimeout(timer); timer = setTimeout(giveUp, 12000); };
    wait();
    try {
      const available = await Promise.race([engine.availability(options), stalled]);
      signal.throwIfAborted();
      if (available === 'unavailable') throw new Error('unavailable');
      translator = await Promise.race([engine.create({
        ...options,
        signal,
        monitor(monitor) {
          monitor.addEventListener('downloadprogress', event => {
            wait();
            progress('Загружаем языковую модель · ' + Math.round(event.loaded * 100) + '%');
          });
        }
      }), stalled]);
    } finally {
      clearTimeout(timer);
    }
    try {
      return await translator.translate(text, {signal});
    } finally {
      translator.destroy();
    }
  }

  return {code, spokenLanguage, languageName, google, translate};
})();
