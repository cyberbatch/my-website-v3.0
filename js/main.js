// ========== ОСНОВНОЙ ФУНКЦИОНАЛ САЙТА ==========
// Главный файл инициализации всех компонентов и функциональности сайта

// Импорт всех необходимых констант и настроек из конфигурационного файла
import {
    SELECTORS,           // CSS селекторы элементов
    SCROLL_CONFIG,       // Настройки плавной прокрутки
    CSS_VARIABLES,       // CSS переменные для тем
    MESSAGES,            // Текстовые сообщения
    TIMINGS,             // Временные интервалы
    BUTTON_TEXTS,        // Тексты кнопок
    VALIDATION_COLORS,   // Цвета валидации
    HOME_FACTS,          // Факты для главной страницы
    ADVANTAGES_FACTS,    // Факты для раздела фактов
    PROJECT_FACTS,       // Факты для раздела проектов
    DEFAULT_TEXTS,       // Тексты по умолчанию
    MUSIC_TRACKS         // Музыкальные треки
} from '../config/constants.js';

// ========== КРЕДИТЫ АВТОРА ==========
// Отображение информации об авторе при клике на логотип в футере
const logoImg = document.querySelector("footer img");

if (logoImg) {
    logoImg.addEventListener("click", () => {
        alert("Сайт создал cyberbatch, спасибо за просмотр ^^");
    });
}

// ========== СИСТЕМА ПЕРЕКЛЮЧЕНИЯ ТЕМ ==========
/**
 * Инициализация переключателя темной/светлой темы
 * Сохраняет выбор пользователя в localStorage
 */
function initThemeSwitcher() {
    const themeToggle = document.getElementById('theme-toggle');
    let isDarkMode = localStorage.getItem('theme') === 'dark';

    // Применение сохраненной темы при загрузке страницы
    if (isDarkMode) {
        applyDarkTheme();
    }

    // Обработчик клика по переключателю темы
    themeToggle.addEventListener('click', () => {
        isDarkMode = !isDarkMode;

        if (isDarkMode) {
            applyDarkTheme();
            localStorage.setItem('theme', 'dark');
        } else {
            applyLightTheme();
            localStorage.setItem('theme', 'light');
        }

        animateButton(themeToggle);
    });

    /**
     * Применение темной темы
     * Устанавливает CSS переменные и обновляет текст кнопки
     */
    function applyDarkTheme() {
        Object.entries(CSS_VARIABLES.dark).forEach(([key, value]) => {
            document.documentElement.style.setProperty(`--${key}`, value);
        });
        themeToggle.innerHTML = `${BUTTON_TEXTS.theme.dark}<span class="theme-tooltip">${MESSAGES.themeLight}</span>`;
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    /**
     * Применение светлой темы
     * Устанавливает CSS переменные и обновляет текст кнопки
     */
    function applyLightTheme() {
        Object.entries(CSS_VARIABLES.light).forEach(([key, value]) => {
            document.documentElement.style.setProperty(`--${key}`, value);
        });
        themeToggle.innerHTML = `${BUTTON_TEXTS.theme.light}<span class="theme-tooltip">${MESSAGES.themeDark}</span>`;
        document.documentElement.setAttribute('data-theme', 'light');
    }

    /**
     * Анимация кнопки при клике
     * @param {HTMLElement} button - Элемент кнопки для анимации
     */
    function animateButton(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, TIMINGS.buttonAnimation);
    }
}

// ========== МУЗЫКАЛЬНЫЙ ПЛЕЙЕР ==========
/**
 * Инициализация музыкального плеера
 * Управляет воспроизведением фоновой музыки
 */
function initMusicPlayer() {
    window.currentTrackIndex = -1;
    const musicButton = document.querySelector('.music-toggle-btn');
    let audio = null;

    window.isMusicPlaying = false;
    window.musicButton = musicButton;

    // Обработчик клика для воспроизведения/паузы
    musicButton.addEventListener('click', async function () {
        try {
            if (!audio || audio.paused) {
                await playMusic();
            } else {
                stopMusic();
            }
        } catch (error) {
            handleMusicError(error);
        }
        animateButton(musicButton);
    });

    // Обработчик двойного клика для смены трека
    musicButton.addEventListener('dblclick', function (e) {
        e.preventDefault();
        if (audio && window.isMusicPlaying) {
            audio.src = getRandomTrack();
            audio.play();
            animateTrackChange(musicButton);
        }
    });

    /**
     * Запуск воспроизведения музыки
     */
    async function playMusic() {
        if (!audio) {
            audio = createAudioElement();
        }

        audio.src = getRandomTrack();
        await audio.play();

        musicButton.innerHTML = '🔇<span class="music-tooltip">Выключить вайб</span>';
        window.isMusicPlaying = true;
        musicButton.classList.add('playing');
        localStorage.setItem('musicPlaying', 'true');
        updateButtonColor(true);
    }

    /**
     * Остановка воспроизведения музыки
     */
    function stopMusic() {
        audio.pause();
        musicButton.innerHTML = '🎵<span class="music-tooltip">Включить вайб</span>';
        window.isMusicPlaying = false;
        musicButton.classList.remove('playing');
        localStorage.setItem('musicPlaying', 'false');
        updateButtonColor(false);
    }

    /**
     * Обработка ошибок воспроизведения
     * @param {Error} error - Объект ошибки
     */
    function handleMusicError(error) {
        console.error('Ошибка с аудио:', error);
        musicButton.innerHTML = '❌<span class="music-tooltip">Ошибка</span>';
        window.isMusicPlaying = false;
        musicButton.classList.remove('playing');
        if (window.audio) {
            window.audio.pause();
            window.audio = null;
        }
    }

    /**
     * Создание аудио элемента с настройками
     * @returns {HTMLAudioElement} Созданный аудио элемент
     */
    function createAudioElement() {
        const audio = new Audio();
        audio.loop = true;
        audio.volume = 0.2;
        audio.onended = function () {
            audio.src = getRandomTrack();
            audio.play();
        };
        window.audio = audio;
        return audio;
    }

    /**
     * Получение случайного трека из списка
     * @returns {string} URL случайного трека
     */
    function getRandomTrack() {
        if (MUSIC_TRACKS.length === 0) return '';
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * MUSIC_TRACKS.length);
        } while (newIndex === window.currentTrackIndex && MUSIC_TRACKS.length > 1);
        window.currentTrackIndex = newIndex;
        return MUSIC_TRACKS[window.currentTrackIndex];
    }

    /**
     * Обновление цвета кнопки в зависимости от состояния воспроизведения
     * @param {boolean} isPlaying - Флаг воспроизведения
     */
    function updateButtonColor(isPlaying) {
        if (isPlaying) {
            musicButton.classList.add('playing');
        } else {
            musicButton.classList.remove('playing');
        }
    }

    /**
     * Анимация кнопки при клике
     * @param {HTMLElement} button - Элемент кнопки
     */
    function animateButton(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    }

    /**
     * Анимация смены трека
     * @param {HTMLElement} button - Элемент кнопки
     */
    function animateTrackChange(button) {
        button.style.transform = 'rotate(15deg)';
        setTimeout(() => {
            button.style.transform = 'rotate(-15deg)';
            setTimeout(() => {
                button.style.transform = 'rotate(0deg)';
            }, 100);
        }, 100);
    }
}

// ========== ПЛАВНАЯ ПРОКРУТКА К ЯКОРЯМ ==========
/**
 * Инициализация плавной прокрутки к якорным ссылкам
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll(SELECTORS.menuLinks);

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView(SCROLL_CONFIG);
            }
        });
    });
}

// ========== ИНТЕРАКТИВНЫЕ ЭЛЕМЕНТЫ КОНТЕНТА ==========
/**
 * Инициализация интерактивных элементов контента
 * Включает hover-эффекты и сортировку таблиц
 */
function initInteractiveContent() {
    setupHoverEffects(SELECTORS.homeList, HOME_FACTS);
    setupHoverEffects(SELECTORS.advantagesList, ADVANTAGES_FACTS);
    setupHoverEffects(SELECTORS.projectsList, PROJECT_FACTS);
    setupTableSorting();

    /**
     * Настройка hover-эффектов для элементов списка
     * @param {string} selector - CSS селектор элементов
     * @param {Array} factsArray - Массив фактов для отображения
     */
    function setupHoverEffects(selector, factsArray) {
        const elements = document.querySelectorAll(selector);

        elements.forEach((element, index) => {
            element.addEventListener('mouseenter', () => {
                const originalText = element.textContent;
                element.textContent = factsArray[index] || MESSAGES.secret;

                element.addEventListener('mouseleave', () => {
                    element.textContent = originalText;
                }, { once: true });
            });
        });
    }

    /**
     * Настройка сортировки таблиц
     */
    function setupTableSorting() {
        const headers = document.querySelectorAll(SELECTORS.tableHeaders);

        headers.forEach(header => {
            header.style.cursor = 'pointer';
            header.addEventListener('click', () => {
                sortTable(header);
            });
        });
    }

    /**
     * Сортировка таблицы по колонке
     * @param {HTMLElement} header - Заголовок колонки для сортировки
     */
    function sortTable(header) {
        const columnIndex = Array.from(header.parentNode.children).indexOf(header);
        const tbody = header.closest('table').querySelector('tbody');
        const rows = Array.from(tbody.querySelectorAll('tr'));

        rows.sort((a, b) => {
            const aText = a.children[columnIndex].textContent;
            const bText = b.children[columnIndex].textContent;
            return aText.localeCompare(bText);
        });

        rows.forEach(row => tbody.appendChild(row));
    }
}

// ========== ВАЛИДАЦИЯ ФОРМ ==========
/**
 * Инициализация валидации форм
 * Проверяет корректность ввода и отображает ошибки
 */
function initFormValidation() {
    setupInputValidation();
    setupFormSubmission();
    setupFormReset();

    /**
     * Валидация email адреса
     * @param {string} email - Email для проверки
     * @returns {boolean} Результат валидации
     */
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Установка ошибки для поля ввода
     * @param {HTMLElement} input - Поле ввода
     * @param {string} message - Сообщение об ошибке
     */
    function setInputError(input, message) {
        input.style.borderColor = VALIDATION_COLORS.error;
        input.style.borderWidth = '2px';

        removeErrorTooltip(input);

        const tooltip = createErrorTooltip(message);
        input.parentNode.appendChild(tooltip);
    }

    /**
     * Установка успешного состояния для поля ввода
     * @param {HTMLElement} input - Поле ввода
     */
    function setInputSuccess(input) {
        input.style.borderColor = VALIDATION_COLORS.success;
        input.style.borderWidth = '2px';
        removeErrorTooltip(input);
    }

    /**
     * Создание тултипа с ошибкой
     * @param {string} message - Сообщение об ошибке
     * @returns {HTMLElement} Элемент тултипа
     */
    function createErrorTooltip(message) {
        const tooltip = document.createElement('div');
        tooltip.className = 'error-tooltip';
        tooltip.textContent = message;
        return tooltip;
    }

    /**
     * Удаление тултипа с ошибкой
     * @param {HTMLElement} input - Поле ввода
     */
    function removeErrorTooltip(input) {
        const existingTooltip = input.parentNode.querySelector('.error-tooltip');
        if (existingTooltip) {
            existingTooltip.remove();
        }
    }

    /**
     * Отображение общей ошибки формы
     * @param {string} message - Сообщение об ошибке
     */
    function showFormError(message) {
        let errorMessage = document.querySelector('.form-error-message');

        if (!errorMessage) {
            errorMessage = document.createElement('div');
            errorMessage.className = 'form-error-message';
            const form = document.querySelector(SELECTORS.form);
            form.insertBefore(errorMessage, form.firstChild);
        }

        errorMessage.textContent = message;

        setTimeout(() => {
            errorMessage.style.opacity = '0';
            setTimeout(() => errorMessage.remove(), 300);
        }, 5000);
    }

    /**
     * Настройка валидации полей ввода
     */
    function setupInputValidation() {
        const inputs = document.querySelectorAll(SELECTORS.formInputs);

        inputs.forEach(input => {
            input.addEventListener('blur', function () {
                validateInput(this);
            });

            input.addEventListener('input', function () {
                if (input.style.borderColor === VALIDATION_COLORS.error) {
                    removeErrorTooltip(input);
                    input.style.borderColor = '';
                    input.style.borderWidth = '';
                }
            });
        });
    }

    /**
     * Валидация отдельного поля ввода
     * @param {HTMLElement} input - Поле ввода для валидации
     */
    function validateInput(input) {
        if (input.type === 'email') {
            if (input.value.trim() === '') {
                setInputError(input, 'Email обязателен');
            } else if (!validateEmail(input.value)) {
                setInputError(input, 'Введите корректный email');
            } else {
                setInputSuccess(input);
            }
        } else if (input.value.trim() === '') {
            setInputError(input, 'Поле обязательно для заполнения');
        } else {
            setInputSuccess(input);
        }
    }

    /**
     * Настройка обработчика сброса формы
     */
    function setupFormReset() {
        const form = document.querySelector(SELECTORS.form);

        if (form) {
            form.addEventListener('reset', function () {
                setTimeout(() => {
                    resetFormStyles(this);
                }, 0);
            });
        }
    }

    /**
     * Сброс стилей формы
     * @param {HTMLFormElement} form - Форма для сброса
     */
    function resetFormStyles(form) {
        const inputs = form.querySelectorAll(SELECTORS.formInputs);

        inputs.forEach(input => {
            input.style.borderColor = '';
            input.style.borderWidth = '';
            removeErrorTooltip(input);
        });

        const errorMessage = form.querySelector('.form-error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    /**
     * Настройка обработчика отправки формы
     */
    function setupFormSubmission() {
        const form = document.querySelector(SELECTORS.form);

        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();

                const inputs = this.querySelectorAll(SELECTORS.formInputs);
                let isValid = true;
                let hasErrors = false;

                inputs.forEach(input => {
                    validateInput(input);
                    if (input.style.borderColor === VALIDATION_COLORS.error ||
                        input.value.trim() === '') {
                        isValid = false;
                        hasErrors = true;
                    }
                });

                if (isValid) {
                    simulateFormSubmission(this);
                } else if (hasErrors) {
                    showFormError('Заполните все поля правильно!');
                }
            });
        }
    }

    /**
     * Симуляция отправки формы
     * @param {HTMLFormElement} form - Форма для отправки
     */
    function simulateFormSubmission(form) {
        const submitBtn = form.querySelector(SELECTORS.submitButton);

        if (submitBtn) {
            const originalText = submitBtn.textContent;
            submitBtn.textContent = MESSAGES.formSending;
            submitBtn.disabled = true;

            setTimeout(() => {
                alert(MESSAGES.formSuccess);
                form.reset();
                resetFormStyles(form);

                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, TIMINGS.formSubmission);
        }
    }
}

// ========== КАСТОМНЫЙ SELECT ==========
/**
 * Инициализация кастомных элементов select
 * Заменяет нативные select на кастомные с улучшенным UI
 */
function initCustomSelect() {
    setupCustomSelects();
    setupFormResetHandling();

    /**
     * Настройка кастомных селектов
     */
    function setupCustomSelects() {
        const customSelects = document.querySelectorAll(SELECTORS.customSelect);

        customSelects.forEach(select => {
            const trigger = select.querySelector(SELECTORS.selectTrigger);
            const options = select.querySelector(SELECTORS.selectOptions);
            const hiddenSelect = select.querySelector('select');
            const selectedValue = select.querySelector(SELECTORS.selectedValue);

            if (trigger && options && hiddenSelect && selectedValue) {
                setupSelectEvents(trigger, options, hiddenSelect, selectedValue);

                if (!hiddenSelect.value) {
                    selectedValue.textContent = DEFAULT_TEXTS.selectPlaceholder;
                }
            }
        });
    }

    /**
     * Настройка событий для селекта
     * @param {HTMLElement} trigger - Триггер открытия
     * @param {HTMLElement} options - Контейнер опций
     * @param {HTMLSelectElement} hiddenSelect - Скрытый нативный select
     * @param {HTMLElement} selectedValue - Элемент отображения выбранного значения
     */
    function setupSelectEvents(trigger, options, hiddenSelect, selectedValue) {
        trigger.addEventListener('click', function (e) {
            e.stopPropagation();
            toggleSelect(trigger, options);
        });

        options.querySelectorAll(SELECTORS.option).forEach(option => {
            option.addEventListener('click', function () {
                selectOption(this, trigger, options, hiddenSelect, selectedValue);
            });
        });

        setupGlobalSelectClose(trigger, options);
    }

    /**
     * Переключение состояния селекта (открыт/закрыт)
     * @param {HTMLElement} trigger - Триггер открытия
     * @param {HTMLElement} options - Контейнер опций
     */
    function toggleSelect(trigger, options) {
        const isOpen = trigger.classList.contains('open');

        document.querySelectorAll(`${SELECTORS.selectTrigger}.open`).forEach(t => {
            if (t !== trigger) {
                t.classList.remove('open');
                t.nextElementSibling.classList.remove('open');
            }
        });

        trigger.classList.toggle('open', !isOpen);
        options.classList.toggle('open', !isOpen);
    }

    /**
     * Выбор опции в селекте
     * @param {HTMLElement} option - Выбранная опция
     * @param {HTMLElement} trigger - Триггер открытия
     * @param {HTMLElement} options - Контейнер опций
     * @param {HTMLSelectElement} hiddenSelect - Скрытый нативный select
     * @param {HTMLElement} selectedValue - Элемент отображения значения
     */
    function selectOption(option, trigger, options, hiddenSelect, selectedValue) {
        const value = option.getAttribute('data-value');
        const text = option.textContent;

        selectedValue.textContent = text;
        hiddenSelect.value = value;

        options.querySelectorAll(SELECTORS.option).forEach(opt => {
            opt.classList.remove('selected');
        });

        option.classList.add('selected');

        trigger.classList.remove('open');
        options.classList.remove('open');

        hiddenSelect.dispatchEvent(new Event('change'));
    }

    /**
     * Глобальное закрытие селектов
     * @param {HTMLElement} trigger - Триггер открытия
     * @param {HTMLElement} options - Контейнер опций
     */
    function setupGlobalSelectClose(trigger, options) {
        document.addEventListener('click', function (e) {
            if (!trigger.contains(e.target) && !options.contains(e.target)) {
                trigger.classList.remove('open');
                options.classList.remove('open');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && trigger.classList.contains('open')) {
                trigger.classList.remove('open');
                options.classList.remove('open');
            }
        });
    }

    /**
     * Настройка обработчиков сброса формы
     */
    function setupFormResetHandling() {
        const forms = document.querySelectorAll(SELECTORS.form);

        forms.forEach(form => {
            form.addEventListener('reset', function () {
                const customSelects = this.querySelectorAll(SELECTORS.customSelect);

                customSelects.forEach(select => {
                    resetCustomSelect(select);
                });
            });
        });
    }

    /**
     * Сброс кастомного селекта к состоянию по умолчанию
     * @param {HTMLElement} select - Элемент селекта
     */
    function resetCustomSelect(select) {
        const trigger = select.querySelector(SELECTORS.selectTrigger);
        const options = select.querySelector(SELECTORS.selectOptions);
        const hiddenSelect = select.querySelector('select');
        const selectedValue = select.querySelector(SELECTORS.selectedValue);

        if (!trigger || !options || !hiddenSelect || !selectedValue) return;

        selectedValue.textContent = DEFAULT_TEXTS.selectPlaceholder;

        options.querySelectorAll(SELECTORS.option).forEach(opt => {
            opt.classList.remove('selected');
        });

        hiddenSelect.value = '';

        trigger.classList.remove('open');
        options.classList.remove('open');
    }
}

// ========== НАВИГАЦИЯ ==========
/**
 * Инициализация навигационного меню
 * Управляет боковым меню для десктопа и мобильных устройств
 */
function initNavigation() {
    const navToggle = document.getElementById('navToggleGlobal');
    const sidebarNav = document.getElementById('sidebarNav');
    const body = document.body;

    if (!navToggle || !sidebarNav) return;

    /**
     * Инициализация состояния навигации
     */
    function initNavigationState() {
        if (window.innerWidth >= 769) {
            const isNavCollapsed = localStorage.getItem('navCollapsed') === 'true';
            body.classList.toggle('nav-collapsed', isNavCollapsed);
        } else {
            sidebarNav.classList.remove('active');
            body.classList.remove('nav-collapsed');
            document.body.style.overflow = '';
        }
    }

    /**
     * Переключение состояния навигации
     */
    function toggleNavigation() {
        if (window.innerWidth > 768) {
            const isCollapsed = body.classList.toggle('nav-collapsed');
            localStorage.setItem('navCollapsed', isCollapsed);
        } else {
            const isActive = sidebarNav.classList.toggle('active');
            document.body.style.overflow = isActive ? 'hidden' : '';
        }
    }

    initNavigationState();

    navToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleNavigation();
    });

    document.addEventListener('click', function (e) {
        if (window.innerWidth <= 768 &&
            sidebarNav.classList.contains('active') &&
            !sidebarNav.contains(e.target) &&
            e.target !== navToggle) {
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && window.innerWidth <= 768 && sidebarNav.classList.contains('active')) {
            document.body.style.overflow = '';
        }
    });

    window.addEventListener('resize', function () {
        initNavigationState();
    });

    sidebarNav.addEventListener('click', function (e) {
        e.stopPropagation();
    });
}

// ========== ИНИЦИАЛИЗАЦИЯ ВСЕХ ФУНКЦИЙ ==========
/**
 * Основная функция инициализации всех модулей
 * Вызывается после полной загрузки DOM
 */
document.addEventListener('DOMContentLoaded', function () {
    initThemeSwitcher();
    initMusicPlayer();
    initSmoothScroll();
    initInteractiveContent();
    initFormValidation();
    initCustomSelect();
    initNavigation();

    // Восстановление состояния музыки из localStorage
    const isMusicPlaying = localStorage.getItem('musicPlaying') === 'true';
    if (isMusicPlaying && window.musicButton) {
        musicButton.classList.add('playing');
    }
    console.log('Все модули успешно инициализированы!');
});

// ========== ОБРАБОТЧИКИ ОШИБОК ==========
// Глобальный обработчик ошибок JavaScript
window.addEventListener('error', function (e) {
    console.error('Произошла ошибка:', e.error);
});

// Экспорт функций для возможного использования в других модулях
export {
    initThemeSwitcher,
    initMusicPlayer,
    initSmoothScroll,
    initInteractiveContent,
    initFormValidation,
    initCustomSelect,
    initNavigation
};