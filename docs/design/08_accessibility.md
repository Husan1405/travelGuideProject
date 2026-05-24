# 08 — Доступность (a11y) TERRA INCOGNITA

> Доступность — не checklist в конце. Это архитектурное решение, принятое на старте. Документ содержит конкретные требования, не пожелания.

---

## 1. КОНТРАСТЫ WCAG AA/AAA

### Метод расчёта
Контраст = (L1 + 0.05) / (L2 + 0.05), где L — relative luminance.  
- **WCAG AA:** текст ≥ 4.5:1 (нормальный), ≥ 3:1 (крупный ≥ 18px или bold ≥ 14px)
- **WCAG AAA:** текст ≥ 7:1 (нормальный), ≥ 4.5:1 (крупный)

### Таблица пар цветов (основные)

| Передний план        | Фон                | Контраст | AA нормал | AA крупный | AAA    | Применение                    |
|----------------------|--------------------|----------|-----------|------------|--------|-------------------------------|
| `#FFFFFF`            | `#080A10`          | **18.1:1** | PASS    | PASS       | PASS   | Основной текст на тёмном фоне |
| `#D4AF37` (gold)     | `#080A10`          | **8.2:1**  | PASS    | PASS       | PASS   | Акцентный текст, кнопки       |
| `#D4AF37` (gold)     | `#0D1117`          | **7.6:1**  | PASS    | PASS       | PASS   | Золото на secondary bg        |
| `rgba(255,255,255,0.6)` | `#080A10`       | **6.3:1**  | PASS    | PASS       | FAIL   | Secondary text — только крупный |
| `rgba(255,255,255,0.35)` | `#080A10`      | **2.8:1**  | FAIL    | FAIL       | FAIL   | ТОЛЬКО плейсхолдеры (не основной текст) |
| `#111827` (slate-900)| `#F4F5F7`          | **16.2:1** | PASS    | PASS       | PASS   | Текст на светлом фоне         |
| `#D4AF37` (gold)     | `#F4F5F7`          | **2.7:1**  | FAIL    | FAIL       | FAIL   | НЕЛЬЗЯ использовать — заменить на `#A8852F` |
| `#A8852F` (gold-600) | `#F4F5F7`          | **4.6:1**  | PASS    | PASS       | FAIL   | Gold на светлом фоне (light mode) |
| `#F87171` (error)    | `#080A10`          | **5.8:1**  | PASS    | PASS       | FAIL   | Ошибки валидации              |
| `#4ADE80` (success)  | `#080A10`          | **9.1:1**  | PASS    | PASS       | PASS   | Успех отправки                |

### Региональные акценты на тёмном фоне

| Цвет                 | Фон       | Контраст | Статус     | Применение                               |
|----------------------|-----------|----------|------------|------------------------------------------|
| `#7AB8D4` (iceland)  | `#080A10` | **6.9:1** | AA PASS   | Overline Исландии, badge                 |
| `#C49A6C` (patagonia.warm) | `#080A10` | **5.4:1** | AA PASS | Overline Патагонии               |
| `#C4622D` (namibia)  | `#080A10` | **4.8:1** | AA PASS   | Overline Намибии, badge                  |
| `#8B6F4E` (patagonia.base) | `#080A10` | **3.1:1** | FAIL (нормал) | Только крупный текст / декорации |

> **Замечание по Патагонии:** `patagonia.base` (#8B6F4E) не проходит AA для нормального текста. Для текста использовать `patagonia.warm` (#C49A6C). `.base` — только для декоративных элементов (линии, иконки ≥ 3px).

### Focus-visible на gold-фоне (кнопка Primary)

Кнопка Primary имеет золотой фон `#D4AF37`. Focus-ring не должен быть gold (сливается).

```css
/* Для элементов с gold-фоном */
.btn-primary:focus-visible {
  outline: 2px solid #080A10;  /* тёмный outline — контраст ~8:1 на gold */
  outline-offset: 3px;
  box-shadow: 0 0 0 5px rgba(212,175,55,0.4); /* gold glow снаружи */
}
```

---

## 2. PREFERS-REDUCED-MOTION

### Что отключаем

```css
@media (prefers-reduced-motion: reduce) {
  /* ——— ПОЛНОСТЬЮ УБИРАЕМ ——— */
  
  /* Preloader занавес — мгновенное исчезновение */
  .curtain-left, .curtain-right {
    transition: none;
    transform: translateX(-100%) / translateX(100%) !important;
  }

  /* Счётчик Preloader — пропускаем, показываем логотип сразу */
  .preloader-counter { display: none; }
  
  /* Параллакс Hero */
  .hero-video-parallax { transform: none !important; }
  
  /* Tilt-карточки Horizon */
  .horizon-card { transform: none !important; transition: none !important; }
  
  /* Scroll-driven opacity слов */
  .story-word { opacity: 1 !important; transition: none !important; }
  
  /* Marquee-строка */
  .marquee-track { animation: none !important; }
  
  /* Magnetic buttons */
  .magnetic-wrapper { transform: none !important; }
  
  /* Кастомный курсор */
  #cursor { display: none !important; }
  
  /* Hero zoom */
  .hero-video { transform: none !important; }
  
  /* Stagger-анимации меню */
  .menu-nav-list li { opacity: 1 !important; transform: none !important; }
}
```

```css
@media (prefers-reduced-motion: reduce) {
  /* ——— ЗАМЕНЯЕМ НА INSTANT ——— */
  
  /* Все transition */
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### JavaScript проверка (Preloader)

```js
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  // Пропускаем preloader полностью
  document.getElementById('preloader').style.display = 'none';
  document.body.style.overflow = 'auto';
  initMainContent(); // сразу запускаем
} else {
  initPreloader(); // полная последовательность
}
```

### Что ОСТАВЛЯЕМ при reduced-motion

- Hover background/border-color (мгновенно, без transition) — нужно для обратной связи
- Focus-visible стили — критичны для доступности
- Fade-in контента при загрузке (500ms, opacity only — без transform) — минимально навязчиво
- Форматирование текста и layout

---

## 3. СЕМАНТИКА И LANDMARKS

### Структура landmarks (ARIA roles)

```html
<body>
  <!-- Preloader -->
  <div id="preloader" role="status" aria-label="Загрузка сайта" aria-live="polite">
    <span class="sr-only">Сайт загружается, пожалуйста, подождите.</span>
  </div>

  <!-- Skip link (первый элемент в body) -->
  <a href="#main-content" class="skip-link">Перейти к содержимому</a>

  <!-- Navigation -->
  <header role="banner">
    <nav role="navigation" aria-label="Основная навигация">
      <!-- ссылки -->
    </nav>
  </header>

  <!-- Main content -->
  <main id="main-content" role="main" tabindex="-1">

    <!-- Hero -->
    <section aria-label="Обложка — Terra Incognita">
      <h1>Карты врут. Лес — нет.</h1>
    </section>

    <!-- Horizon -->
    <section aria-label="Направления для путешествий">
      <h2>Выберите путь</h2>
      <!-- карточки как list -->
      <ul role="list" aria-label="Список направлений">
        <li><article aria-label="Направление: Исландия">...</article></li>
      </ul>
    </section>

    <!-- Storytelling -->
    <section aria-label="Философия Terra Incognita">
      <blockquote>Это не путешествие...</blockquote>
      <p>Исландия не встречает...</p>
    </section>

    <!-- Route Architect -->
    <section aria-label="Планировщик маршрута">
      <h2>Ваш маршрут</h2>
      <div role="tablist" aria-label="Параметры маршрута">
        <!-- табы -->
      </div>
    </section>

  </main>

  <!-- Footer -->
  <footer role="contentinfo">
    <!-- подвал -->
  </footer>

  <!-- Fullscreen menu -->
  <div role="dialog" aria-modal="true" aria-label="Навигационное меню" id="fullscreen-menu">
    <!-- меню -->
  </div>
</body>
```

### Heading hierarchy (строгая)

```
h1 — "Карты врут. Лес — нет." (один на странице, Hero)
  h2 — "Выберите путь" (Horizon)
    h3 — "Исландия", "Патагония", "Намибия" (названия карточек)
  h2 — "Ваш маршрут" (Route Architect)
    h3 — названия табов/аккордеонов (Регион, Длительность...)
  h2 — "Terra Incognita" (Footer logo — только если в footer как section heading)
```

**Запрещено:** пропускать уровни (h1 → h3), использовать heading для стилизации (если нужен визуальный размер без semantics — `<p class="display-text">`).

---

## 4. FOCUS MANAGEMENT

### Skip Link

```css
/* Невидим, появляется только при Tab */
.skip-link {
  position: absolute;
  top: -100%;
  left: 16px;
  z-index: 10000;
  background: #D4AF37;
  color: #080A10;
  padding: 12px 20px;
  font-weight: 600;
  text-decoration: none;
  border-radius: 2px;
  transition: top 0.2ms;
}

.skip-link:focus {
  top: 16px;
}
```

### Focus Trap в полноэкранном меню

```tsx
// При открытии меню — focus переходит в меню
// При закрытии — возвращается к кнопке-бургеру
// Tab не выходит за пределы меню (focus trap)

import { useFocusTrap } from '@headlessui/react'; // или кастомный

const FullscreenMenu = ({ isOpen, onClose }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Фокус на первый пункт меню
      menuRef.current?.querySelector('a, button')?.focus();
    }
  }, [isOpen]);

  // Закрытие по Escape
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);
  // ...
};
```

### Focus-visible стили (глобальные)

```css
/* Убираем системный outline только когда задаём свой */
:focus { outline: none; }

:focus-visible {
  outline: 2px solid #D4AF37;
  outline-offset: 3px;
}

/* На тёмном фоне — gold outline достаточно */
/* На золотом фоне (btn-primary) — тёмный outline */
.btn-primary:focus-visible {
  outline-color: #080A10;
  box-shadow: 0 0 0 5px rgba(212,175,55,0.35);
}

/* На светлом фоне (light sections) */
@media (prefers-color-scheme: light) {
  :focus-visible { outline-color: #A8852F; }
}
```

---

## 5. ALT-ТЕКСТЫ: ДЕКОРАТИВНЫЕ VS СМЫСЛОВЫЕ

### Правило разделения

**Декоративные изображения** — визуальное оформление, не несут информации, которую нельзя получить из текста рядом.
- Фоновые видео и изображения Hero → `alt=""` (или role="presentation")
- Виньетка, шум, текстуры → CSS, не `<img>`
- Декоративные разделители → CSS `::before/::after`

**Смысловые изображения** — содержат информацию, которая потеряется без текста.
- Фотографии конкретных мест в карточках → описательный alt
- Карта маршрута → alt с описанием маршрута
- Иконки с функцией (без подписи) → alt = функция

### Примеры alt-текстов

```html
<!-- ДЕКОРАТИВНЫЕ — alt="" -->
<video
  role="img"
  aria-label="Видео-фон — ландшафт Патагонии"
  <!-- aria-label только если видео несёт смысловую нагрузку,
       иначе aria-hidden="true" -->
/>

<img src="/vignette.png" alt="" role="presentation" />

<!-- СМЫСЛОВЫЕ — описательный alt -->
<img
  src="/iceland-geysir.webp"
  alt="Гейзир Строккур в момент извержения: столб воды высотой 15 метров, голубое небо"
/>

<img
  src="/patagonia-torres.webp"
  alt="Три гранитных башни Torres del Paine на закате, облака вокруг вершин"
/>

<img
  src="/namibia-dunes.webp"
  alt="Красные дюны Сосусвлей на рассвете, тени создают контраст с освещёнными склонами"
/>

<!-- ИКОНКИ без текстовой подписи -->
<button aria-label="Открыть меню">
  <svg aria-hidden="true" focusable="false"><!-- burger icon --></svg>
</button>

<button aria-label="Следующая карточка">
  <svg aria-hidden="true" focusable="false"><!-- arrow --></svg>
</button>

<!-- КАРТОЧКИ НАПРАВЛЕНИЙ — article с aria-label -->
<article aria-label="Направление Исландия — 14 дней">
  <img src="/iceland-card.webp" alt="Лагуна Йёкюлсарлоун: айсберги в воде синего оттенка" />
  <h3>Исландия</h3>
  <!-- ... -->
</article>
```

---

## 6. КЛАВИАТУРНАЯ НАВИГАЦИЯ

### Tab order (desktop)

1. Skip link (появляется при первом Tab)
2. Логотип (ссылка на главную)
3. Навигационные ссылки (Исландия, Патагония, Намибия, Маршруты)
4. CTA кнопка в nav
5. Hero CTA "Начать маршрут"
6. Hero CTA "Смотреть"
7. Карточки Horizon (по порядку)
8. Табы Route Architect
9. Контент активного таба
10. Кнопка "Составить маршрут"
11. Email input
12. Кнопка "Подписаться"
13. Footer ссылки

### Клавиши для компонентов

**Табы (Route Architect):**
- `Tab` — переход к tablist, затем к активному tabpanel
- `←/→` (ArrowLeft/ArrowRight) — переключение между табами
- `Enter/Space` — активация таба (если фокус на tablist)

```tsx
const handleKeyDown = (e, currentIndex) => {
  if (e.key === 'ArrowRight') setActiveTab(tabs[(currentIndex + 1) % tabs.length].id);
  if (e.key === 'ArrowLeft')  setActiveTab(tabs[(currentIndex - 1 + tabs.length) % tabs.length].id);
};
```

**Swiper (Horizon mobile):**
- `←/→` — переключение слайдов
- Swiper.js поддерживает keyboard: `{ enabled: true }` — включить

**Fullscreen menu:**
- `Escape` — закрытие
- `Tab/Shift+Tab` — навигация внутри (focus trap)
- `Enter` — переход по ссылке

---

## 7. LIVE REGIONS

```html
<!-- Для динамических изменений состояния -->

<!-- Ошибки форм — assertive, важно сразу -->
<p role="alert" aria-live="assertive" id="email-error">
  <!-- сюда JS вставляет текст ошибки -->
</p>

<!-- Успех — polite, не перебивает -->
<p aria-live="polite" id="form-success">
  <!-- сюда JS вставляет "Добро пожаловать в экспедицию." -->
</p>

<!-- Preloader — статус загрузки -->
<div role="status" aria-live="polite" aria-label="Загрузка сайта">
  <span class="sr-only">Страница загружается.</span>
</div>
```

---

## 8. ЦВЕТОВАЯ ЗАВИСИМОСТЬ

**Правило:** информация не должна передаваться только через цвет.

| Элемент              | Только цвет? | Дополнительный маркер                              |
|----------------------|-------------|-----------------------------------------------------|
| Ошибка поля формы    | НЕТ         | Иконка ✕ + текст ошибки + aria-invalid="true"      |
| Успех формы          | НЕТ         | Иконка ✓ + текст подтверждения                     |
| Активный таб         | НЕТ         | aria-selected="true" + визуальный pill indicator   |
| Активная карточка    | НЕТ         | Рамка + scale + aria-current (если применимо)      |
| Региональный акцент  | НЕТ         | Текстовая метка рядом                              |

```html
<!-- Правильно: ошибка не только через цвет -->
<div class="field-wrapper" data-state="error">
  <input aria-invalid="true" aria-describedby="email-error" />
  <svg aria-hidden="true" class="error-icon"><!-- ✕ --></svg>
  <p id="email-error" class="field-error">Адрес не распознан — попробуем ещё раз?</p>
</div>
```

---

## 9. ВИДЕО И МЕДИА

```html
<!-- Autoplay видео в Hero: muted + нет captions для декоративного видео -->
<video
  autoplay
  muted
  loop
  playsinline
  aria-hidden="true"        <!-- Декоративное видео скрыто от screen reader -->
  tabindex="-1"             <!-- Не попадает в tab order -->
>
  <source src="/hero.av1.mp4" type="video/mp4; codecs=av01" />
  <source src="/hero.mp4" type="video/mp4" />
</video>
```

Если видео несёт смысловую нагрузку (не только декорация) — обязательны субтитры `<track kind="captions">`.

---

## 10. ЧЕКЛИСТ ПЕРЕД ДЕПЛОЕМ

```
WCAG 2.1 AA МИНИМУМ:
[ ] Все контрасты текста ≥ 4.5:1 (нормальный) / 3:1 (крупный)
[ ] Все изображения имеют alt (пустой или описательный — в зависимости от типа)
[ ] Keyboard navigation работает на всех компонентах
[ ] Focus-visible видим на всех интерактивных элементах
[ ] Skip link работает
[ ] Fullscreen menu имеет focus trap
[ ] Escape закрывает меню
[ ] Табы работают с ArrowLeft/ArrowRight
[ ] Swiper работает с клавиатурой
[ ] aria-live regions для ошибок и успеха форм
[ ] Preloader убирается из DOM после завершения
[ ] prefers-reduced-motion — все тяжёлые анимации отключены
[ ] Нет передачи информации только через цвет
[ ] Видео-фон aria-hidden="true" + muted

ИНСТРУМЕНТЫ ПРОВЕРКИ:
[ ] axe DevTools (браузерный плагин) — 0 критических ошибок
[ ] Lighthouse → Accessibility score ≥ 90
[ ] NVDA + Firefox / VoiceOver + Safari — ручное тестирование навигации
[ ] WebAIM Contrast Checker для нестандартных пар
[ ] Keyboard-only navigation — пройти весь сайт без мыши
```
