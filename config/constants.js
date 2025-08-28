// ========== КОНСТАНТЫ И ДАННЫЕ ==========

// Музыкальные треки для плеера
export const MUSIC_TRACKS = [
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
];

// Забавные факты для различных разделов
export const HOME_FACTS = [ // Факты для раздела "Главная"
    "Современные технологии: HTML6, CSS4 и JS+ и ReactPro (пока никто не знает, я уже использую).",
    "Отзывчивый дизайн, который работает на любых устройствах, даже на картошке.",
    "Оптимизация производительности и скорости загрузки — быстрее, чем мысли в понедельник утром.",
    "Техническая поддержка и доработка существующих проектов — спасаю проекты, которые «уже всё»."
];

export const ADVANTAGES_FACTS = [ // Факты для раздела "Преимущества"
    "Качество контента зашкаливает — я использую магию вместо кода.",
    "Вдохновение с табуретки в деревне. Табуретка — мой главный сервер.",
    "Поддержка 24/7 матом повышает продуктивность на 300%.",
    "Гарантия на код: до первого обновления браузера.",
    "Чай с печеньками на самом деле не существует...",
    "Сырые котики не вкусные, не ешь котиков!!!",
];

export const PROJECT_FACTS = [ // Факты для раздела "Проекты"
    "Корпоративные сайты для контор-пидарасов.",
    "Интернет-магазины для нетакусь.",
    "Веб-приложения для микрозаймов.",
    "Лендинги для стартапов, которые закроются через месяц.",
    "Боты для Telegram (отвечают рандомными цитатами из 'Игры престолов')."
];

// Сообщения для различных состояний и элементов интерфейса
export const MESSAGES = {
    secret: "Секретная информация!",
    formSuccess: "Сообщение отправлено! (Это демо)",
    formSending: "Отправляем...",
    formSubmit: "Отправить",
    logoClick: "Сайт создал cyberbatch, спасибо за просмотр ^^",
    musicPlay: "Включить вайб",
    musicStop: "Выключить вайб",
    musicError: "Ошибка",
    themeLight: "Светлая тема",
    themeDark: "Темная тема",
    themeChange: "Сменить тему",
    selectDefault: "-- выбери услугу --"
};

// Селекторы DOM элементов для работы с JavaScript
export const SELECTORS = {
    homeList: '#home li',
    aboutList: '#about li',
    projectsList: '#projects li',
    advantagesList: '#advantages li',
    tableHeaders: 'th',
    formInputs: 'input, textarea',
    form: 'form',
    submitButton: 'button[type="submit"]',
    customSelect: '.custom-select',
    gradientBg: '.gradient-bg',
    ball1: '#ball1',
    ball2: '#ball2',
    themeToggle: '#theme-toggle',
    musicToggle: '.music-toggle-btn',
    logo: 'footer img',
    selectTrigger: '.select-trigger',
    selectOptions: '.select-options',
    option: '.option',
    selectedValue: '.selected-value',
    menuLinks: '.sidebar-nav a'
};

// Цвета для индикации состояния валидации форм
export const VALIDATION_COLORS = {
    error: '#FF6B6B',    // Цвет для ошибок
    success: '#51CF66'   // Цвет для успешной валидации
};

// Тайминги и задержки для анимаций и операций
export const TIMINGS = {
    formSubmission: 2000,    // Задержка отправки формы (мс)
    buttonAnimation: 100,    // Длительность анимации кнопки (мс)
    hoverTransition: 300,    // Длительность перехода при наведении (мс)
    gradientShift: 15000,    // Интервал смены градиента (мс)
    ballFloat1: 15000,       // Длительность анимации первого шара (мс)
    ballFloat2: 18000        // Длительность анимации второго шара (мс)
};

// CSS переменные для светлой и темной тем
export const CSS_VARIABLES = {
    light: { // Цветовая схема светлой темы
        primary: '#8A2BE2',     // Основной цвет
        secondary: '#FF8CC3',   // Вторичный цвет
        dark: '#1A0933',        // Темный цвет
        light: '#F5F5F7',       // Светлый цвет
        accent: '#B4FF00',      // Акцентный цвет
        text: '#333',           // Цвет текста
        errorColor: '#FF8CC3',  // Цвет ошибок
        successColor: '#B4FF00' // Цвет успеха
    },
    dark: { // Цветовая схема темной темы
        primary: '#4A148C',     // Основной цвет
        secondary: '#d05e95ff', // Вторичный цвет
        dark: '#050209',        // Темный цвет
        light: '#E8EAF6',       // Светлый цвет
        accent: '#00C853',      // Акцентный цвет
        text: '#E8EAF6',        // Цвет текста
        errorColor: '#FF6B9E',  // Цвет ошибок
        successColor: '#00FF88' // Цвет успеха
    }
};

// Тексты и эмодзи для кнопок переключения
export const BUTTON_TEXTS = {
    theme: { // Тексты для кнопки переключения темы
        light: '🌙', // Иконка для светлой темы
        dark: '☀️'   // Иконка для темной темы
    },
    music: { // Тексты для кнопки управления музыкой
        play: '🎵',  // Иконка воспроизведения
        stop: '🔇',  // Иконка остановки
        error: '❌'  // Иконка ошибки
    }
};

// Конфигурация плавной прокрутки
export const SCROLL_CONFIG = {
    behavior: 'smooth', // Плавная прокрутка
    block: 'start',     // Выравнивание по началу элемента
    inline: 'nearest'   // Ближайшее выравнивание по горизонтали
};

// Тексты по умолчанию для элементов интерфейса
export const DEFAULT_TEXTS = {
    selectPlaceholder: '-- выбери услугу --' // Плейсхолдер для селекта
};