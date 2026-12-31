/* IceUmbra shared scripts
 * IMPORTANT FOR ANY ASSISTANT: Before/after ANY design or UI change,
 * read & update the DESIGN SYSTEM PASSPORT at the top of assets/style.css,
 * verify 100% uniformity across ALL pages (desktop & mobile), and bump ?v=.
 */
(function() {
  "use strict";

  // Keep live URLs clean (strip trailing /index.html without reload)
  if (location.protocol.indexOf("http") === 0 && /\/index\.html$/i.test(location.pathname)) {
    try {
      history.replaceState(null, "", location.pathname.replace(/index\.html$/i, "") + location.search + location.hash);
    } catch (_) {}
  }

  const EMAIL = "infiniti.enterprise@outlook.com";
  const FEEDBACK_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxXK7FU07biKhA6PDUYBbEriFQzHvPf9gCGML4Yl4fDDReonNh2W-vswte-ymLFQKbF/exec";
  const TABS = ["home", "contact", "apps", "info", "donate", "about", "privacy"];

  const IU_SEARCH_INDEX = {
    "ru": [
      {
        "tab": "home",
        "title": "Главная - IceUmbra",
        "desc": "Более 15 лет опыта в создании и тестировании ПО, open-source и macOS.",
        "kw": "iceumbra главная опыт open-source swift swiftui appkit electron вес"
      },
      {
        "tab": "contact",
        "title": "Контакты и обратная связь",
        "desc": "Почта infiniti.enterprise@outlook.com, YouTube, GitHub Issues и форма.",
        "kw": "контакты почта email youtube github issues написать сообщение поддержка ошибка"
      },
      {
        "tab": "apps",
        "url": "harmony/",
        "title": "Гармония (Harmony) - аудиоплеер для macOS",
        "desc": "MP3, FLAC, ALAC, WAV, AIFF, M4A, M3U8. 10 FFT-анализаторов, 3 темы, 1.04 МБ.",
        "kw": "гармония harmony плеер музыка аудио mp3 flac alac wav m3u8 fft анализатор темы скачать dmg 1.04"
      },
      {
        "tab": "apps",
        "url": "dashboard/",
        "title": "Приборная панель (Dashboard) - аналог Conky для macOS",
        "desc": "Системный монитор и виджет: CPU, температура, RAM, диск, сеть, батарея, 0.75 МБ.",
        "kw": "приборная панель dashboard conky системный монитор виджет cpu температура вентилятор ram swap диск сеть батарея uptime"
      },
      {
        "tab": "apps",
        "url": "catcleaner/",
        "title": "CatCleaner - альтернатива AppCleaner для macOS",
        "desc": "Полное и безопасное удаление программ, кэша, контейнеров и хвостов. 2 режима, 1.98 МБ.",
        "kw": "catcleaner appcleaner freemacsoft альтернатива аналог замена деинсталлятор удалить программу кэш хвосты контейнеры котик"
      },
      {
        "tab": "apps",
        "url": "holiday-forest/",
        "title": "Праздничный лес (Holiday Forest) - живые обои и заставка",
        "desc": "Новогодний мультик-сказка с сюжетом и пасхалками для всей семьи. GNU AGPLv3, 1.83 МБ.",
        "kw": "праздничный лес holiday forest живые обои новогодние рождество заставка ёлка снег дед мороз нло пасхалки мультик сказка open source agplv3"
      },
      {
        "tab": "info",
        "url": "info/install-macos/",
        "title": "Как установить и запустить приложения на macOS",
        "desc": "Пошаговая инструкция: .dmg, Программы, Всё равно открыть, проверка SHA-256.",
        "kw": "инструкция установка первый запуск gatekeeper не открывается всё равно открыть безопасность applications dmg sha-256 shasum мини-блог"
      },
      {
        "tab": "info",
        "url": "info/uninstall-apps-mac/",
        "title": "Удаление программ на Mac: сравнение с AppCleaner и CatCleaner",
        "desc": "Полное удаление программ, кэша, контейнеров и хвостов на macOS 13+. Почему CatCleaner лучше AppCleaner.",
        "kw": "удаление программ mac macos appcleaner аналог альтернатива замена хвосты кэш контейнеры деинсталлятор catcleaner удалить приложение"
      },
      {
        "tab": "info",
        "url": "info/macbook-temperature-overheating/",
        "title": "Температура и перегрев MacBook: аналог Conky (Dashboard)",
        "desc": "Нормальные температуры MacBook, опасности перегрева и контроль датчиков в бесплатном Dashboard (0.75 МБ).",
        "kw": "температура macbook перегрев опасность троттлинг процессор вентилятор батарея conky linux аналог системный монитор виджет dashboard приборная панель"
      },
      {
        "tab": "info",
        "url": "info/best-flac-audio-player-mac/",
        "title": "Лучший бесплатный аудиоплеер для macOS с FLAC и ALAC",
        "desc": "Чем открыть FLAC и ALAC на MacBook бесплатно: сравнение с VOX, IINA и Music.app, обзор Гармонии (1.04 МБ).",
        "kw": "flac плеер mac macos alac аудиоплеер бесплатный музыкальный плеер эквалайзер fft визуализатор m3u8 гармония harmony"
      },
      {
        "tab": "info",
        "url": "info/how-to-play-flac-alac-mac/",
        "title": "Как слушать FLAC и ALAC на MacBook без потерь качества",
        "desc": "Почему встроенная Музыка не открывает FLAC, чем отличаются форматы lossless и как слушать их в Гармонии.",
        "kw": "как открыть flac mac alac lossless музыка без потерь wav aiff macbook конвертация гармония harmony"
      },
      {
        "tab": "info",
        "url": "info/live-christmas-wallpaper-macos/",
        "title": "Живые новогодние обои и заставка для macOS (open-source)",
        "desc": "Анимированный зимний лес со снегом, ёлкой и пасхалками для рабочего стола Mac. Бесплатный Праздничный лес (1.83 МБ).",
        "kw": "живые обои mac macos новогодние обои рождественские анимированная заставка снег ёлка праздничный лес holiday forest open source agplv3"
      },
      {
        "tab": "info",
        "url": "info/clean-mac-cache-system-data/",
        "title": "Почему заканчивается место на MacBook и как очистить кэш",
        "desc": "Что прячется в «Системных данных» macOS, как безопасно убрать кэш и хвосты программ с CatCleaner.",
        "kw": "очистить кэш mac macbook системные данные занимают много места освободить диск хвосты программ catcleaner"
      },
      {
        "tab": "info",
        "url": "info/macbook-desktop-system-monitor/",
        "title": "Температура CPU, RAM и сеть на рабочем столе macOS",
        "desc": "Как вывести живые датчики на рабочий стол MacBook как в Conky с бесплатным виджетом Dashboard (0.75 МБ).",
        "kw": "температура cpu экране macbook мониторинг рабочего стола mac ram сеть диск виджет conky dashboard приборная панель"
      },
      {
        "tab": "donate",
        "title": "Поддержать проект финансово (PayPal)",
        "desc": "Копирование адреса PayPal infiniti.enterprise@outlook.com в один клик.",
        "kw": "поддержать финансово донат paypal спасибо помощь"
      },
      {
        "tab": "about",
        "title": "Информация о проекте IceUmbra",
        "desc": "История с Windows (25+ лет), Linux и macOS (15+ лет), Freeware и GNU AGPLv3.",
        "kw": "информация о проекте история windows linux macos лицензия agplv3 freeware закрытый открытый код"
      },
      {
        "tab": "privacy",
        "title": "Политика конфиденциальности",
        "desc": "Форма обратной связи, cookie и Google Analytics 4 с согласия, отсутствие рекламы.",
        "kw": "конфиденциальность политика персональные данные cookie localstorage google analytics согласие"
      }
    ],
    "uk": [
      {
        "tab": "home",
        "title": "Головна - IceUmbra",
        "desc": "Понад 15 років досвіду у створенні й тестуванні ПЗ, open-source та macOS.",
        "kw": "iceumbra головна досвід open-source swift swiftui appkit electron вага"
      },
      {
        "tab": "contact",
        "title": "Контакти та зворотний зв'язок",
        "desc": "Пошта infiniti.enterprise@outlook.com, YouTube, GitHub Issues та форма.",
        "kw": "контакти пошта email youtube github issues написати повідомлення підтримка помилка"
      },
      {
        "tab": "apps",
        "url": "harmony/",
        "title": "Гармонія (Harmony) - аудіоплеєр для macOS",
        "desc": "MP3, FLAC, ALAC, WAV, AIFF, M4A, M3U8. 10 FFT-аналізаторів, 3 теми, 1.04 МБ.",
        "kw": "гармонія harmony плеєр музика аудіо mp3 flac alac wav m3u8 fft аналізатор теми завантажити dmg 1.04"
      },
      {
        "tab": "apps",
        "url": "dashboard/",
        "title": "Приладова панель (Dashboard) - аналог Conky для macOS",
        "desc": "Системний монітор і віджет: CPU, температура, RAM, диск, мережа, батарея, 0.75 МБ.",
        "kw": "приладова панель dashboard conky системний монітор віджет cpu температура вентилятор ram swap диск мережа батарея uptime"
      },
      {
        "tab": "apps",
        "url": "catcleaner/",
        "title": "CatCleaner - альтернатива AppCleaner для macOS",
        "desc": "Повне та безпечне видалення програм, кешу, контейнерів і залишків. 2 режими, 1.98 МБ.",
        "kw": "catcleaner appcleaner freemacsoft альтернатива аналог заміна деінсталятор видалити програму кеш залишки контейнери котик"
      },
      {
        "tab": "apps",
        "url": "holiday-forest/",
        "title": "Святковий ліс (Holiday Forest) - живі шпалери й заставка",
        "desc": "Новорічний мультик-казка із сюжетом і пасхалками для всієї родини. GNU AGPLv3, 1.83 МБ.",
        "kw": "святковий ліс holiday forest живі шпалери новорічні різдво заставка ялинка сніг дід мороз нло пасхалки мультик казка open source agplv3"
      },
      {
        "tab": "info",
        "url": "info/install-macos/",
        "title": "Як встановити й запустити додатки на macOS",
        "desc": "Покрокова інструкція: .dmg, Програми, Все одно відкрити, перевірка SHA-256.",
        "kw": "інструкція встановлення перший запуск gatekeeper не відкривається все одно відкрити безпека applications dmg sha-256 shasum міні-блог"
      },
      {
        "tab": "info",
        "url": "info/uninstall-apps-mac/",
        "title": "Видалення програм на Mac: порівняння з AppCleaner і CatCleaner",
        "desc": "Повне видалення програм, кешу, контейнерів і залишків на macOS 13+. Чому CatCleaner кращий за AppCleaner.",
        "kw": "видалення програм mac macos appcleaner аналог альтернатива заміна залишки кеш контейнери деінсталятор catcleaner видалити додаток"
      },
      {
        "tab": "info",
        "url": "info/macbook-temperature-overheating/",
        "title": "Температура й перегрів MacBook: аналог Conky (Dashboard)",
        "desc": "Нормальні температури MacBook, небезпеки перегріву й контроль датчиків у безкоштовному Dashboard (0.75 МБ).",
        "kw": "температура macbook перегрів небезпека тротлінг процесор вентилятор батарея conky linux аналог системний монітор віджет dashboard приладова панель"
      },
      {
        "tab": "info",
        "url": "info/best-flac-audio-player-mac/",
        "title": "Найкращий безкоштовний аудіоплеєр для macOS з FLAC і ALAC",
        "desc": "Чим відкрити FLAC та ALAC на MacBook безкоштовно: порівняння з VOX, IINA та Music.app, огляд Гармонії (1.04 МБ).",
        "kw": "flac плеєр mac macos alac аудіоплеєр безкоштовний музичний плеєр еквалайзер fft візуалізатор m3u8 гармонія harmony"
      },
      {
        "tab": "info",
        "url": "info/how-to-play-flac-alac-mac/",
        "title": "Як слухати FLAC та ALAC на MacBook без втрати якості",
        "desc": "Чому вбудована Музика не відкриває FLAC, чим відрізняються формати lossless і як слухати їх у Гармонії.",
        "kw": "як відкрити flac mac alac lossless музика без втрат wav aiff macbook конвертація гармонія harmony"
      },
      {
        "tab": "info",
        "url": "info/live-christmas-wallpaper-macos/",
        "title": "Живі новорічні шпалери й заставка для macOS (open-source)",
        "desc": "Анімований зимовий ліс зі снігом, ялинкою та пасхалками для робочого столу Mac. Безкоштовний Святковий ліс (1.83 МБ).",
        "kw": "живі шпалери mac macos новорічні шпалери різдвяні анімована заставка сніг ялинка святковий ліс holiday forest open source agplv3"
      },
      {
        "tab": "info",
        "url": "info/clean-mac-cache-system-data/",
        "title": "Чому закінчується місце на MacBook і як очистити кеш",
        "desc": "Що ховається в «Системних даних» macOS, як безпечно прибрати кеш і залишки програм з CatCleaner.",
        "kw": "очистити кеш mac macbook системні дані займають багато місця звільнити диск залишки програм catcleaner"
      },
      {
        "tab": "info",
        "url": "info/macbook-desktop-system-monitor/",
        "title": "Температура CPU, RAM і мережа на робочому столі macOS",
        "desc": "Як вивести живі датчики на робочий стіл MacBook як у Conky з безкоштовним віджетом Dashboard (0.75 МБ).",
        "kw": "температура cpu екрані macbook моніторинг робочого столу mac ram мережа диск віджет conky dashboard приладова панель"
      },
      {
        "tab": "donate",
        "title": "Підтримати проєкт фінансово (PayPal)",
        "desc": "Копіювання адреси PayPal infiniti.enterprise@outlook.com в один клік.",
        "kw": "підтримати фінансово донат paypal дякую допомога"
      },
      {
        "tab": "about",
        "title": "Інформація про проєкт IceUmbra",
        "desc": "Історія з Windows (25+ років), Linux і macOS (15+ років), Freeware та GNU AGPLv3.",
        "kw": "інформація про проєкт історія windows linux macos ліцензія agplv3 freeware закритий відкритий код"
      },
      {
        "tab": "privacy",
        "title": "Політика конфіденційності",
        "desc": "Форма зворотного зв'язку, cookie та Google Analytics 4 за згодою, відсутність реклами.",
        "kw": "конфіденційність політика персональні дані cookie localstorage google analytics згода"
      }
    ],
    "en": [
      {
        "tab": "home",
        "title": "Home - IceUmbra",
        "desc": "Over 15 years creating & testing software, open-source & native macOS apps.",
        "kw": "iceumbra home experience open-source swift swiftui appkit electron weight"
      },
      {
        "tab": "contact",
        "title": "Contact & Feedback",
        "desc": "Email infiniti.enterprise@outlook.com, YouTube, GitHub Issues, and form.",
        "kw": "contact email youtube github issues message support bug feedback"
      },
      {
        "tab": "apps",
        "url": "harmony/",
        "title": "Harmony - Native Audio Player for macOS",
        "desc": "MP3, FLAC, ALAC, WAV, AIFF, M4A, M3U8. 10 FFT visualizers, 3 themes, 1.04 MB.",
        "kw": "harmony audio music player mp3 flac alac wav m3u8 fft visualizer themes download dmg 1.04"
      },
      {
        "tab": "apps",
        "url": "dashboard/",
        "title": "Dashboard - Conky Alternative for macOS",
        "desc": "System monitor widget: CPU, temperature, RAM, disk, network, battery, 0.75 MB.",
        "kw": "dashboard conky alternative system monitor widget cpu temperature fan ram swap disk network battery uptime"
      },
      {
        "tab": "apps",
        "url": "catcleaner/",
        "title": "CatCleaner - AppCleaner Alternative for macOS",
        "desc": "Completely and safely uninstall apps, caches, containers, and leftover files. 1.98 MB.",
        "kw": "catcleaner appcleaner freemacsoft alternative uninstaller remove apps cache leftovers containers cat"
      },
      {
        "tab": "apps",
        "url": "holiday-forest/",
        "title": "Holiday Forest - Animated Christmas Wallpaper & Screensaver",
        "desc": "Winter fairy-tale cartoon with storyline & easter eggs for the whole family. GNU AGPLv3, 1.83 MB.",
        "kw": "holiday forest live wallpaper christmas animated cartoon screensaver tree snow santa ufo easter eggs open source agplv3"
      },
      {
        "tab": "info",
        "url": "info/install-macos/",
        "title": "How to Install & Launch IceUmbra Apps on macOS",
        "desc": "Step-by-step guide: .dmg, Applications, Open Anyway, SHA-256 verification.",
        "kw": "guide install first launch gatekeeper open anyway security applications dmg sha-256 shasum mini-blog"
      },
      {
        "tab": "info",
        "url": "info/uninstall-apps-mac/",
        "title": "Uninstall Apps on Mac: AppCleaner vs CatCleaner",
        "desc": "Completely remove apps, caches, containers, and leftover files on macOS 13+. Why CatCleaner stands out.",
        "kw": "uninstall apps mac macos appcleaner alternative replacement uninstaller delete cache containers leftovers catcleaner"
      },
      {
        "tab": "info",
        "url": "info/macbook-temperature-overheating/",
        "title": "MacBook Temperature & Overheating: Conky Alternative (Dashboard)",
        "desc": "Normal MacBook temps, overheating risks, and live sensor tracking with free Dashboard (0.75 MB).",
        "kw": "macbook temperature overheating danger throttling cpu fan battery conky linux alternative system monitor widget dashboard"
      },
      {
        "tab": "info",
        "url": "info/best-flac-audio-player-mac/",
        "title": "Best Free macOS Audio Player for FLAC & ALAC",
        "desc": "How to play FLAC and ALAC on MacBook for free: comparison with VOX, IINA, and Music.app, plus Harmony (1.04 MB).",
        "kw": "flac player mac macos alac audio player free music player equalizer fft visualizer m3u8 harmony"
      },
      {
        "tab": "info",
        "url": "info/how-to-play-flac-alac-mac/",
        "title": "How to Play Lossless FLAC & ALAC Music on MacBook",
        "desc": "Why Apple Music skips FLAC, how lossless formats compare, and how to enjoy them natively in Harmony.",
        "kw": "how to open flac mac alac lossless music wav aiff macbook conversion harmony"
      },
      {
        "tab": "info",
        "url": "info/live-christmas-wallpaper-macos/",
        "title": "Free Animated Christmas Wallpaper & Screensaver for macOS",
        "desc": "Winter fairy-tale forest with falling snow, tree, and easter eggs for Mac desktop. Open-source Holiday Forest (1.83 MB).",
        "kw": "live wallpaper mac macos christmas wallpaper animated screensaver snow tree holiday forest open source agplv3"
      },
      {
        "tab": "info",
        "url": "info/clean-mac-cache-system-data/",
        "title": "Why MacBook Storage Is Full & How to Clean Cache Safely",
        "desc": "What hides inside macOS System Data and how to safely clear app leftovers and cache using CatCleaner.",
        "kw": "clean cache mac macbook system data huge storage free up disk space leftovers catcleaner"
      },
      {
        "tab": "info",
        "url": "info/macbook-desktop-system-monitor/",
        "title": "Show CPU Temp, RAM & Network Speed on macOS Desktop",
        "desc": "How to display live hardware sensors on your Mac desktop like Conky with the free Dashboard widget (0.75 MB).",
        "kw": "cpu temperature macbook desktop system monitor widget ram network disk conky dashboard"
      },
      {
        "tab": "donate",
        "title": "Support Financially (PayPal)",
        "desc": "One-click copy for PayPal address infiniti.enterprise@outlook.com.",
        "kw": "donate support financially paypal help thanks"
      },
      {
        "tab": "about",
        "title": "About the IceUmbra Project",
        "desc": "25+ years since Windows, Linux & macOS (15+ years), Freeware & GNU AGPLv3.",
        "kw": "about project history windows linux macos license agplv3 freeware closed open source"
      },
      {
        "tab": "privacy",
        "title": "Privacy Policy",
        "desc": "Feedback form, cookies & opt-in Google Analytics 4, no advertising.",
        "kw": "privacy policy personal data cookie localstorage google analytics consent"
      }
    ]
  };

  const IU_UI = {
    ru: {
      menu: "Меню",
      search: "Поиск",
      close: "Закрыть",
      empty: "Ничего не найдено. Попробуйте другой запрос.",
      fb_title: "Обратная связь",
      fb_sending: "Отправка...",
      fb_ok: "Ваше сообщение отправлено! Администрация сайта свяжется с вами в ближайшее время.",
      fb_err: "Ошибка отправки. Попробуйте ещё раз или напишите на почту.",
      ck_aria: "Уведомление о cookie",
      copied: "Скопировано в буфер!",
      tabs: { home: "Главная", contact: "Контакты", apps: "Приложения", info: "Мини-блог", donate: "Поддержать проект финансово", about: "Информация о проекте", privacy: "Конфиденциальность" }
    },
    uk: {
      menu: "Меню",
      search: "Пошук",
      close: "Закрити",
      empty: "Нічого не знайдено. Спробуйте інший запит.",
      fb_title: "Зворотний зв'язок",
      fb_sending: "Надсилання...",
      fb_ok: "Ваше повідомлення надіслано! Адміністрація сайту зв'яжеться з вами найближчим часом.",
      fb_err: "Помилка надсилання. Спробуйте ще раз або напишіть на пошту.",
      ck_aria: "Сповіщення про cookie",
      copied: "Скопійовано в буфер!",
      tabs: { home: "Головна", contact: "Контакти", apps: "Додатки", info: "Міні-блог", donate: "Підтримати проєкт фінансово", about: "Інформація про проєкт", privacy: "Конфіденційність" }
    },
    en: {
      menu: "Menu",
      search: "Search",
      close: "Close",
      empty: "No results found. Try a different query.",
      fb_title: "Feedback & Support",
      fb_sending: "Sending...",
      fb_ok: "Your message has been sent! The site administration will contact you shortly.",
      fb_err: "Failed to send. Please try again or send an email.",
      ck_aria: "Cookie notice",
      copied: "Copied to clipboard!",
      tabs: { home: "Home", contact: "Contact", apps: "Apps", info: "Mini-blog", donate: "Support the project financially", about: "About the Project", privacy: "Privacy Policy" }
    }
  };

  function getLang() {
    const l = (document.documentElement.lang || "ru").toLowerCase().slice(0, 2);
    return IU_UI[l] ? l : "ru";
  }

  function getRoot() {
    return (document.body && document.body.dataset.root) ? document.body.dataset.root : "";
  }

  function isHomePage() {
    return Boolean(document.body && document.body.dataset.home === "1");
  }

  function iuSwitchLang(e, url) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return true;
    location.href = url + (location.hash || "");
    return false;
  }

  function normalizeTab(raw) {
    const h = (raw || "").replace("#", "").toLowerCase();
    return TABS.includes(h) ? h : "home";
  }

  function switchTab(tab, updateHash) {
    if (!isHomePage()) return;
    if (updateHash === undefined) updateHash = true;
    document.documentElement.removeAttribute("data-init-tab");
    tab = normalizeTab(tab);
    document.querySelectorAll(".tab-btn").forEach(function(b) {
      const on = b.dataset.tab === tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-current", on ? "page" : "false");
    });
    document.querySelectorAll(".mob-nav-btn").forEach(function(b) {
      const on = b.dataset.tab === tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-current", on ? "page" : "false");
    });
    document.querySelectorAll(".panel").forEach(function(p) {
      p.classList.toggle("active", p.id === "panel-" + tab);
      p.setAttribute("role", "tabpanel");
    });
    if (updateHash) {
      try {
        if (tab === "home") {
          var cleanPath = location.protocol.indexOf("http") === 0
            ? location.pathname.replace(/index\.html$/i, "")
            : location.pathname;
          history.replaceState(null, "", cleanPath + location.search);
        } else {
          history.replaceState(null, "", "#" + tab);
        }
      } catch (_) {}
    }
    if (tab === "info" || tab === "about" || tab === "privacy") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (typeof iuUpdatePageViews === "function") {
      if (IU_VIEWS_HIDDEN_TABS[tab]) {
        iuHidePageViews();
      } else {
        iuUpdatePageViews("tab-" + tab);
      }
    }
  }

  function mobSelectTab(tab) {
    switchTab(tab);
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applySearchUiLang() {
    const ui = IU_UI[getLang()];
    const st = document.getElementById("search-toggle-btn");
    if (st) { st.setAttribute("aria-label", ui.search); st.setAttribute("title", ui.search); }
    const ms = document.getElementById("mob-search-btn");
    if (ms) { ms.setAttribute("aria-label", ui.search); ms.setAttribute("title", ui.search); }
    const si = document.getElementById("site-search-input");
    if (si) { si.setAttribute("placeholder", ui.search); si.setAttribute("aria-label", ui.search); }
    const sc = document.getElementById("search-clear-btn");
    if (sc) sc.setAttribute("aria-label", ui.close);
    const mb = document.getElementById("mob-menu-btn");
    if (mb) mb.setAttribute("aria-label", ui.menu);
    const dr = document.getElementById("mob-drawer");
    if (dr) dr.setAttribute("aria-label", ui.menu);
    const cb = document.getElementById("mob-close-btn");
    if (cb) cb.setAttribute("aria-label", ui.close);
    const fab = document.getElementById("support-fab");
    if (fab) { fab.setAttribute("aria-label", ui.fb_title); fab.setAttribute("title", ui.fb_title); }
    const spc = document.querySelector(".sp-close");
    if (spc) spc.setAttribute("aria-label", ui.close);
    const ck = document.getElementById("cookie-banner");
    if (ck) ck.setAttribute("aria-label", ui.ck_aria);
    renderSearchResults();
  }

  function toggleSearchBar() {
    const wrap = document.getElementById("search-bar-wrap");
    const inp = document.getElementById("site-search-input");
    if (!wrap) return;
    const open = !wrap.classList.contains("is-open");
    if (open) closeMobileMenu();
    wrap.classList.toggle("is-open", open);
    const dBtn = document.getElementById("search-toggle-btn");
    const mBtn = document.getElementById("mob-search-btn");
    if (dBtn) { dBtn.classList.toggle("active", open); dBtn.setAttribute("aria-expanded", String(open)); }
    if (mBtn) { mBtn.classList.toggle("active", open); mBtn.setAttribute("aria-expanded", String(open)); }
    if (open && inp) {
      setTimeout(function() { inp.focus(); }, 60);
      renderSearchResults();
    }
  }

  function clearAndCloseSearch() {
    const wrap = document.getElementById("search-bar-wrap");
    const inp = document.getElementById("site-search-input");
    const res = document.getElementById("search-results");
    if (inp) inp.value = "";
    if (res) { res.innerHTML = ""; res.style.display = "none"; }
    if (wrap) wrap.classList.remove("is-open");
    const dBtn = document.getElementById("search-toggle-btn");
    const mBtn = document.getElementById("mob-search-btn");
    if (dBtn) { dBtn.classList.remove("active"); dBtn.setAttribute("aria-expanded", "false"); }
    if (mBtn) { mBtn.classList.remove("active"); mBtn.setAttribute("aria-expanded", "false"); }
  }

  function renderSearchResults() {
    const inp = document.getElementById("site-search-input");
    const box = document.getElementById("search-results");
    if (!inp || !box) return;
    const q = inp.value.trim().toLowerCase();
    if (!q) { box.innerHTML = ""; box.style.display = "none"; return; }
    const l = getLang();
    const ui = IU_UI[l];
    const root = getRoot();
    const homeMode = isHomePage();
    const list = IU_SEARCH_INDEX[l] || IU_SEARCH_INDEX.ru;
    const hits = list.filter(function(it) {
      return (it.title + " " + it.desc + " " + it.kw).toLowerCase().includes(q);
    });
    if (!hits.length) {
      box.innerHTML = '<div class="search-empty">' + ui.empty + '</div>';
    } else {
      box.innerHTML = hits.map(function(it) {
        var action;
        if (it.url) {
          action = "location.href='" + root + it.url + "'";
        } else if (homeMode) {
          action = "switchTab('" + it.tab + "'); clearAndCloseSearch();";
        } else {
          var dest = root + (it.tab === "home" ? (root ? "" : "./") : "#" + it.tab);
          action = "location.href='" + dest + "'";
        }
        return '<button type="button" class="search-res-item" onclick="' + action + '">' +
          '<span><div class="sr-title">' + it.title + '</div><div class="sr-desc">' + it.desc + '</div></span>' +
          '<span class="sr-badge">' + (ui.tabs[it.tab] || "") + '</span>' +
        '</button>';
      }).join("");
    }
    box.style.display = "block";
  }

  function copyEmail(btn) {
    const ui = IU_UI[getLang()];
    const done = function() {
      const lbl = btn.querySelector(".copy-label");
      btn.classList.add("copied");
      if (lbl) lbl.textContent = ui.copied;
      setTimeout(function() {
        btn.classList.remove("copied");
        if (lbl) lbl.textContent = EMAIL;
      }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(done).catch(function() { fallbackCopy(done); });
    } else {
      fallbackCopy(done);
    }
  }

  function fallbackCopy(cb) {
    const ta = document.createElement("textarea");
    ta.value = EMAIL;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    cb();
  }

  function openSupportWidget() {
    const popup = document.getElementById("support-popup");
    const fab = document.getElementById("support-fab");
    if (!popup || !fab) return;
    popup.classList.add("is-open");
    fab.classList.add("is-hidden");
    setTimeout(function() {
      const nameEl = document.getElementById("fb-name");
      if (nameEl) nameEl.focus();
    }, 160);
  }

  function closeSupportWidget() {
    const popup = document.getElementById("support-popup");
    const fab = document.getElementById("support-fab");
    if (!popup || !fab) return;
    popup.classList.remove("is-open");
    fab.classList.remove("is-hidden");
  }

  function openMobileMenu() {
    clearAndCloseSearch();
    closeSupportWidget();
    document.documentElement.classList.add("mob-menu-open");
    document.body.classList.add("mob-menu-open");
    const dr = document.getElementById("mob-drawer");
    const ov = document.getElementById("mob-overlay");
    const mb = document.getElementById("mob-menu-btn");
    if (dr) dr.setAttribute("aria-hidden", "false");
    if (ov) ov.setAttribute("aria-hidden", "false");
    if (mb) mb.setAttribute("aria-expanded", "true");
  }

  function closeMobileMenu() {
    document.documentElement.classList.remove("mob-menu-open");
    document.body.classList.remove("mob-menu-open");
    const dr = document.getElementById("mob-drawer");
    const ov = document.getElementById("mob-overlay");
    const mb = document.getElementById("mob-menu-btn");
    if (dr) dr.setAttribute("aria-hidden", "true");
    if (ov) ov.setAttribute("aria-hidden", "true");
    if (mb) mb.setAttribute("aria-expanded", "false");
  }

  function updateCookieOffset() {
    const banner = document.getElementById("cookie-banner");
    if (!banner || !banner.classList.contains("is-visible")) return;
    const h = Math.ceil(banner.getBoundingClientRect().height);
    if (h > 0) document.documentElement.style.setProperty("--cookie-h", h + "px");
  }

  function syncMobFloating() {
    const cb = document.getElementById("cookie-banner");
    const fab = document.getElementById("support-fab");
    if (!cb) return;
    const visible = cb.classList.contains("is-visible") && document.body.classList.contains("cookie-open");
    const isMob = window.innerWidth <= 780;
    if (visible) {
      const h = Math.ceil(cb.offsetHeight);
      if (h > 0) {
        document.documentElement.style.setProperty("--cookie-h", h + "px");
        if (fab && isMob) {
          fab.style.bottom = (16 + h + 16) + "px";
        } else if (fab) {
          fab.style.bottom = "";
        }
      }
    } else if (fab) {
      fab.style.bottom = "";
    }
  }

  function openCookieBanner() {
    const banner = document.getElementById("cookie-banner");
    if (!banner) return;
    banner.classList.add("is-visible");
    document.body.classList.add("cookie-open");
    updateCookieOffset();
    requestAnimationFrame(function() {
      banner.classList.add("is-open");
      updateCookieOffset();
      syncMobFloating();
    });
  }

  function closeCookieBanner() {
    const banner = document.getElementById("cookie-banner");
    if (!banner) return;
    banner.classList.remove("is-open");
    document.body.classList.remove("cookie-open");
    syncMobFloating();
    setTimeout(function() {
      if (!banner.classList.contains("is-open")) banner.classList.remove("is-visible");
      syncMobFloating();
    }, 240);
  }

  function setCookieConsent(choice) {
    const val = choice === "accepted" ? "accepted" : "declined";
    try { localStorage.setItem("iceumbra_cookie_consent", val); } catch (_) {}
    if (typeof gtag === "function") {
      gtag("consent", "update", {
        analytics_storage: val === "accepted" ? "granted" : "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
    }
    closeCookieBanner();
  }

  function acceptCookie() {
    setCookieConsent("accepted");
  }

  function initDomPagination(listId, navId, perPage) {
    const box = document.getElementById(listId);
    const nav = document.getElementById(navId);
    if (!box || !nav) return;
    const cards = Array.from(box.querySelectorAll("article"));
    const total = Math.max(1, Math.ceil(cards.length / perPage));
    if (total <= 1) {
      nav.innerHTML = "";
      nav.style.display = "none";
      return;
    }
    let page = 1;
    function render(p) {
      page = Math.min(Math.max(1, p), total);
      const start = (page - 1) * perPage;
      cards.forEach(function(c, i) {
        c.style.display = (i >= start && i < start + perPage) ? "" : "none";
      });
      nav.style.display = "flex";
      nav.innerHTML = "";
      for (let i = 1; i <= total; i++) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pg-btn" + (i === page ? " active" : "");
        if (i === page) b.setAttribute("aria-current", "page");
        b.textContent = String(i);
        b.onclick = function() { render(i); window.scrollTo({ top: 0, behavior: "smooth" }); };
        nav.appendChild(b);
      }
    }
    render(1);
  }

  function initFeedbackForm() {
    const form = document.getElementById("iu-feedback-form");
    const statusDiv = document.getElementById("fb-status");
    const submitBtn = document.getElementById("fb-submit-btn");
    if (!form || !statusDiv || !submitBtn) return;

    form.addEventListener("submit", function(e) {
      e.preventDefault();
      const t = IU_UI[getLang()];
      submitBtn.disabled = true;
      statusDiv.className = "sp-status sending";
      statusDiv.textContent = t.fb_sending;

      const formData = new URLSearchParams();
      formData.append("name", document.getElementById("fb-name").value.trim());
      formData.append("contact", document.getElementById("fb-contact").value.trim());
      formData.append("message", document.getElementById("fb-message").value.trim());
      formData.append("website", document.getElementById("fb-website").value);
      formData.append("site", "IceUmbra");

      fetch(FEEDBACK_SCRIPT_URL, {
        method: "POST",
        body: formData,
        headers: { "Content-Type": "application/x-www-form-urlencoded" }
      })
      .then(function(r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function(data) {
        if (data.status === "success") {
          statusDiv.className = "sp-status success";
          statusDiv.textContent = t.fb_ok;
          form.reset();
          setTimeout(function() { statusDiv.className = "sp-status"; }, 8000);
        } else {
          throw new Error(data.message || "Error");
        }
      })
      .catch(function() {
        statusDiv.className = "sp-status error";
        statusDiv.textContent = t.fb_err;
      })
      .finally(function() {
        submitBtn.disabled = false;
      });
    });
  }

  // Expose handlers used by inline HTML attributes
  window.iuSwitchLang = iuSwitchLang;
  window.switchTab = switchTab;
  window.mobSelectTab = mobSelectTab;
  window.toggleSearchBar = toggleSearchBar;
  window.clearAndCloseSearch = clearAndCloseSearch;
  window.renderSearchResults = renderSearchResults;
  window.applySearchUiLang = applySearchUiLang;
  window.copyEmail = copyEmail;
  window.openSupportWidget = openSupportWidget;
  window.closeSupportWidget = closeSupportWidget;
  window.openMobileMenu = openMobileMenu;
  window.closeMobileMenu = closeMobileMenu;
  window.setCookieConsent = setCookieConsent;
  window.acceptCookie = acceptCookie;
  window.syncMobFloating = syncMobFloating;

  document.addEventListener("click", function(e) {
    const wrap = document.getElementById("search-bar-wrap");
    const dBtn = document.getElementById("search-toggle-btn");
    const mBtn = document.getElementById("mob-search-btn");
    const inp = document.getElementById("site-search-input");
    if (!wrap || !wrap.classList.contains("is-open")) return;
    if (!wrap.contains(e.target) && (!dBtn || !dBtn.contains(e.target)) && (!mBtn || !mBtn.contains(e.target)) && (!inp || !inp.value.trim())) {
      clearAndCloseSearch();
    }
  });

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
      closeSupportWidget();
      clearAndCloseSearch();
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", function() {
    updateCookieOffset();
    syncMobFloating();
    if (window.innerWidth > 780 && document.body.classList.contains("mob-menu-open")) {
      closeMobileMenu();
    }
  });

  window.addEventListener("load", syncMobFloating);

  // Init page
  const cy = document.getElementById("copy-year");
  if (cy) cy.textContent = String(new Date().getFullYear());

  if (!document.body.dataset["404"]) {
    try { localStorage.setItem("iceumbra_lang", getLang()); } catch (_) {}
  }

  // Page view counter (Firebase RTDB branch: iceumbra/pages/views/<slug>)
  var IU_VIEWS_DB = "https://my-sites-555-default-rtdb.europe-west1.firebasedatabase.app/iceumbra/pages/views/";
  var iuViewsSeq = 0;
  var iuViewsInFlight = {};
  var IU_VIEWS_HIDDEN_TABS = { home: true, apps: true, info: true };

  if (isHomePage()) {
    switchTab(normalizeTab(location.hash), false);
    window.addEventListener("hashchange", function() {
      switchTab(normalizeTab(location.hash), false);
    });
    initDomPagination("apps-list", "apps-pagination", 5);
    initDomPagination("posts-list", "posts-pagination", 5);
    try {
      const qs = new URLSearchParams(location.search);
      if (qs.get("search") === "1") {
        setTimeout(function() {
          const w = document.getElementById("search-bar-wrap");
          if (w && !w.classList.contains("is-open")) toggleSearchBar();
        }, 120);
      }
    } catch (_) {}
  }




  function iuViewsLabel() {
    var lg = getLang();
    if (lg === "uk") return "Перегляди";
    if (lg === "en") return "Views";
    return "Просмотры";
  }

  function iuFormatViews(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function iuPageViewKey() {
    var p = (location.pathname || "/").replace(/\\/g, "/");
    p = p.replace(/^\/(uk|en)(?=\/|$)/i, "");
    p = p.replace(/\/index\.html$/i, "");
    p = p.replace(/^\/+|\/+$/g, "");
    if (!p) return "tab-home";
    return p.replace(/\//g, "__").replace(/[^a-zA-Z0-9_-]/g, "");
  }

  function iuEnsureViewsBadge() {
    var existing = document.getElementById("iu-page-views");
    if (existing) return existing;
    var badge = document.createElement("span");
    badge.id = "iu-page-views";
    badge.className = "iu-page-views";
    badge.setAttribute("aria-label", iuViewsLabel());
    badge.setAttribute("title", iuViewsLabel());
    badge.innerHTML = '<span class="iu-views-num"></span>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>' +
      '<circle cx="12" cy="12" r="3"/>' +
      '</svg>';
    var subNav = document.querySelector(".sub-nav");
    if (subNav) {
      subNav.appendChild(badge);
      return badge;
    }
    var mainEl = document.querySelector("main");
    if (mainEl && !document.body.dataset["404"]) {
      var bar = document.createElement("div");
      bar.className = "iu-views-bar";
      bar.appendChild(badge);
      mainEl.insertBefore(bar, mainEl.firstChild);
      return badge;
    }
    return null;
  }

  function iuHidePageViews() {
    iuViewsSeq++;
    var bar = document.querySelector(".iu-views-bar");
    if (bar) bar.classList.add("is-hidden");
    var badge = document.getElementById("iu-page-views");
    if (badge) badge.classList.remove("is-ready");
  }

  function iuUpdatePageViews(key) {
    if (document.body.dataset["404"]) return;
    if (location.protocol !== "https:" && location.protocol !== "http:") return;
    if (!key) key = iuPageViewKey();
    var badge = iuEnsureViewsBadge();
    if (!badge) return;
    var bar = badge.parentNode;
    if (bar && bar.classList && bar.classList.contains("iu-views-bar")) {
      bar.classList.remove("is-hidden");
    }
    badge.classList.remove("is-ready");
    var numEl = badge.querySelector(".iu-views-num");
    if (!numEl) return;

    var mySeq = ++iuViewsSeq;
    var url = IU_VIEWS_DB + encodeURIComponent(key) + ".json";
    if (iuViewsInFlight[key]) return;
    iuViewsInFlight[key] = true;
    var opts = {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ".sv": { "increment": 1 } })
    };

    fetch(url, opts)
      .then(function(res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function(val) {
        if (mySeq !== iuViewsSeq) return;
        var count = (typeof val === "number" && isFinite(val) && val >= 0) ? Math.floor(val) : 0;
        numEl.textContent = iuFormatViews(count);
        badge.setAttribute("aria-label", iuViewsLabel() + ": " + count);
        badge.setAttribute("title", iuViewsLabel() + ": " + count);
        badge.classList.add("is-ready");
      })
      .catch(function() {
        // Silently stay hidden on network failure or offline view
      })
      .finally(function() {
        delete iuViewsInFlight[key];
      });
  }

  applySearchUiLang();
  initFeedbackForm();
  if (!isHomePage()) { iuUpdatePageViews(); }

  const cb = document.getElementById("cookie-banner");
  if (cb) {
    let saved = null;
    try { saved = localStorage.getItem("iceumbra_cookie_consent"); } catch (_) {}
    if (saved !== "accepted" && saved !== "declined") {
      openCookieBanner();
    }
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(function() { syncMobFloating(); });
      ro.observe(cb);
    }
    setTimeout(syncMobFloating, 80);
    setTimeout(syncMobFloating, 300);
  }
})();
