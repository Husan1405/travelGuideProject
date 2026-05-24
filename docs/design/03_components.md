# 03 — Спецификация компонентов TERRA INCOGNITA

> Каждый компонент описан через: структуру, состояния, размеры, поведение. Tailwind-классы приведены как ориентир, не как финальная реализация.

---

## 1. КНОПКИ

### 1.1 Button Primary

**Назначение:** главный CTA — «Начать маршрут», «Исследовать».

**Размеры:**
| Размер | height | padding-x | font-size  | min-width |
|--------|--------|-----------|------------|-----------|
| `sm`   | 40px   | 20px      | 13px / 0.8125rem | 120px |
| `md`   | 48px   | 28px      | 14px / 0.875rem  | 148px |
| `lg`   | 56px   | 36px      | 15px / 0.9375rem | 180px |

**Структура (HTML):**
```html
<button class="btn-primary">
  <span class="btn-label">Начать маршрут</span>
  <span class="btn-arrow" aria-hidden="true">→</span>
</button>
```

**CSS-состояния:**
```css
.btn-primary {
  background: #D4AF37;
  color: #080A10;
  border-radius: 2px; /* radius.xs — острые углы = решительность */
  font-family: Inter;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-size: 0.875rem;
  transition: background 250ms ease-silk, box-shadow 250ms ease-silk, transform 100ms ease-sharp;
}

.btn-primary:hover {
  background: #EDD97A;
  box-shadow: 0 0 32px rgba(212,175,55,0.3), 0 0 8px rgba(212,175,55,0.15);
  transform: translateY(-1px);
}

.btn-primary:active {
  background: #C5A059;
  transform: scale(0.97);
  box-shadow: none;
}

.btn-primary:focus-visible {
  outline: 2px solid #D4AF37;
  outline-offset: 3px;
}

.btn-primary:disabled {
  opacity: 0.35;
  pointer-events: none;
}
```

**Стрелка `.btn-arrow`:** при hover движется вправо на 4px (`transform: translateX(4px)`, transition 250ms ease-silk).

---

### 1.2 Button Secondary

**Назначение:** второстепенные действия — «Подробнее», «Все маршруты».

```css
.btn-secondary {
  background: transparent;
  border: 1px solid rgba(212,175,55,0.4);
  color: #D4AF37;
  border-radius: 2px;
  /* Остальные размеры аналогичны Primary */
}

.btn-secondary:hover {
  background: rgba(212,175,55,0.08);
  border-color: rgba(212,175,55,0.7);
}
```

---

### 1.3 Button Ghost

**Назначение:** навигационные ссылки, менее приоритетные действия.

```css
.btn-ghost {
  background: transparent;
  border: none;
  color: rgba(255,255,255,0.7);
  padding: 0;
  /* Только нижнее подчёркивание — */
  border-bottom: 1px solid transparent;
}

.btn-ghost:hover {
  color: #FFFFFF;
  border-bottom-color: rgba(212,175,55,0.6);
}
```

---

### 1.4 Button Magnetic (только desktop)

**Концепция:** кнопка притягивается к курсору в радиусе 80px, создавая эффект магнита.

**Реализация (React + GSAP):**
```tsx
const MagneticButton = ({ children }) => {
  const buttonRef = useRef(null);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const deltaX = (e.clientX - centerX) * 0.3; // сила притяжения 30%
    const deltaY = (e.clientY - centerY) * 0.3;

    gsap.to(buttonRef.current, {
      x: deltaX, y: deltaY,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' });
  };

  return (
    <div className="magnetic-wrapper" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <button ref={buttonRef} className="btn-primary">{children}</button>
    </div>
  );
};
```

**Magnetic wrapper** имеет padding 40px вокруг кнопки — зона захвата курсора. На mobile компонент рендерит обычную кнопку (проверка `window.matchMedia('(hover: hover)')`).

---

## 2. КАРТОЧКИ НАПРАВЛЕНИЙ (HORIZON)

### 2.1 Структура слоёв (z-index внутри карточки)

```
[Card Container] — position: relative, overflow: hidden
  ├── [Image Layer]      z:0  — position: absolute, inset: 0, object-fit: cover
  ├── [Overlay Gradient] z:1  — linear-gradient bottom→top rgba(8,10,16,0.8)→transparent
  ├── [Vignette]         z:2  — radial-gradient
  ├── [Content Layer]    z:3  — position: absolute, bottom: 0, width: 100%
  │     ├── [Overline]   — цвет региона (iceland/patagonia/namibia)
  │     ├── [Title H2]   — Cormorant Garamond 400
  │     ├── [Meta]       — inter 400, rgba(white, 0.6)
  │     └── [CTA]        — btn-ghost
  └── [Tilt Overlay]     z:4  — pointer-events: none, highlight при tilt
```

**Размеры карточки:**
| Viewport  | Width         | Height       | aspect-ratio |
|-----------|---------------|--------------|--------------|
| Desktop   | 420px         | 560px        | 3/4          |
| Tablet    | 340px         | 453px        | 3/4          |
| Mobile    | 85vw (max 360px) | auto      | 2/3          |

**Padding контента:** `clamp(24px, 3vw, 40px)`.

### 2.2 Hover Tilt Effect

```tsx
// Vanilla-tilt через GSAP (не библиотека)
const handleCardMove = (e: MouseEvent) => {
  const { left, top, width, height } = card.getBoundingClientRect();
  const x = (e.clientX - left) / width  - 0.5; // -0.5 → 0.5
  const y = (e.clientY - top)  / height - 0.5;

  gsap.to(card, {
    rotateY: x * 8,   // max 8deg по X
    rotateX: -y * 8,  // max 8deg по Y
    transformPerspective: 1000,
    duration: 0.4,
    ease: 'power2.out',
  });

  // Highlight движется за курсором
  gsap.to(highlight, {
    x: x * 60, y: y * 60, opacity: 0.15,
    duration: 0.3,
  });
};

const handleCardLeave = () => {
  gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' });
  gsap.to(highlight, { opacity: 0, duration: 0.4 });
};
```

**На mobile:** `rotateX/Y` не применяется. Только `scale(0.97)` при tap через `touchstart/touchend`.

### 2.3 Мобильная карточка

- `border-radius: 0` (острые края сохранены, соответствует принципу 3)
- Высота `auto` с `aspect-ratio: 2/3`
- Content layer: `padding: 20px`
- Нет hover-tilt (touch-среда)
- CTA-кнопка всегда видима (не на hover) — `opacity: 1` по умолчанию

---

## 3. НАВИГАЦИЯ

### 3.1 Desktop Navigation

**Структура:**
```html
<nav class="nav-desktop" role="navigation" aria-label="Основная навигация">
  <a class="nav-logo" href="/">TERRA <span class="accent">INCOGNITA</span></a>
  <ul class="nav-links" role="list">
    <li><a href="#iceland">Исландия</a></li>
    <li><a href="#patagonia">Патагония</a></li>
    <li><a href="#namibia">Намибия</a></li>
    <li><a href="#routes">Маршруты</a></li>
  </ul>
  <button class="nav-cta btn-primary btn-sm">Начать</button>
</nav>
```

**Поведение при scroll:**
- По умолчанию: `position: fixed`, `top: 0`, прозрачный фон
- Scroll вниз > 80px: `transform: translateY(-100%)`, transition 400ms ease-cinematic
- Scroll вверх: `transform: translateY(0)`, появляется с `background: rgba(8,10,16,0.85) backdrop-filter: blur(20px)`
- Реализация: IntersectionObserver или Lenis scroll-event listener

**Высота nav:** 72px desktop, 64px tablet.

**Логотип:**
- `TERRA` — Cormorant Garamond 300, 18px, letter-spacing 0.15em
- `INCOGNITA` — Cormorant Garamond 600, 18px, letter-spacing 0.15em, color: `#D4AF37`
- Декоративная линия под логотипом: 1px, width 100%, цвет `#D4AF37`, opacity 0.4

**Навигационные ссылки:**
- Inter 400, 13px, letter-spacing 0.08em, UPPERCASE
- `color: rgba(255,255,255,0.65)`
- hover: `color: #FFFFFF`, нижняя линия `#D4AF37` шириной по тексту (через pseudo-element scaleX 0→1, ease-silk 250ms)

### 3.2 Мобильная навигация

**Burger-кнопка:**
- Размер: **56×56px** (touch-target минимум 48×48)
- Позиция: `position: fixed`, `bottom: 24px`, `right: 20px`
- Вид: круглый glassmorphism (`border-radius: 50%`, стандартный рецепт glass)
- Иконка: три линии → крест (анимация через CSS transform, 400ms ease-glass)
- z-index: `z.menu` (100)
- Safe area: `bottom: calc(24px + env(safe-area-inset-bottom))`

**Состояния иконки бургера:**
```css
/* Три линии */
.burger-line { width: 22px; height: 1.5px; background: white; }
.burger-line:nth-child(1) { transform: translateY(-6px); }
.burger-line:nth-child(3) { transform: translateY(6px); }

/* Крест (is-open) */
.burger-line:nth-child(1) { transform: rotate(45deg); }
.burger-line:nth-child(2) { opacity: 0; transform: scaleX(0); }
.burger-line:nth-child(3) { transform: rotate(-45deg); }
```

---

## 4. FULLSCREEN МЕНЮ

**Структура:**
```html
<div class="fullscreen-menu" role="dialog" aria-modal="true" aria-label="Навигационное меню">
  <div class="menu-bg" />  <!-- Анимированный фон -->
  <nav class="menu-content">
    <ul class="menu-nav-list">
      <li data-index="01">Исландия</li>
      <li data-index="02">Патагония</li>
      <li data-index="03">Намибия</li>
      <li data-index="04">Маршруты</li>
      <li data-index="05">О проекте</li>
    </ul>
    <div class="menu-footer">
      <!-- соцсети, email -->
    </div>
  </nav>
  <div class="menu-visual" /> <!-- Фоновое изображение активного пункта -->
</div>
```

**Тайминги stagger открытия (GSAP timeline):**
```js
const openTimeline = gsap.timeline();

openTimeline
  .to('.menu-bg',      { scaleY: 1, duration: 0.5, ease: 'power3.inOut' }, 0)
  .to('.menu-visual',  { opacity: 1, duration: 0.4 }, 0.3)
  .to('.menu-nav-list li', {
    opacity: 1,
    y: 0,             // начало: y: 40px
    duration: 0.5,
    stagger: 0.07,    // 70ms между пунктами
    ease: 'power2.out',
  }, 0.25)
  .to('.menu-footer',  { opacity: 1, y: 0, duration: 0.4 }, 0.6);
```

**Тайминги закрытия (reverse или обратный tl):**
```js
const closeTimeline = gsap.timeline();
closeTimeline
  .to('.menu-nav-list li', { opacity: 0, y: -20, stagger: 0.04, duration: 0.3 }, 0)
  .to('.menu-footer', { opacity: 0, duration: 0.2 }, 0)
  .to('.menu-bg', { scaleY: 0, duration: 0.4, ease: 'power3.inOut' }, 0.2);
```

**Фоновое изображение:** при hover на пункт меню справа (на desktop) или снизу (на tablet) появляется полноэкранный preview направления (`opacity: 0→0.25`, blur `12px→0`, transition 400ms ease-silk).

**Типографика пунктов:**
- Cormorant Garamond 300, `clamp(3rem, 8vw, 7rem)`, line-height 1.0
- data-index: Inter 400, 11px, opacity 0.4, positioned absolute left `-40px`
- hover: color `#D4AF37`, transition 250ms

---

## 5. ФОРМЫ (EMAIL-ПОДПИСКА)

**Структура:**
```html
<form class="subscribe-form" novalidate>
  <div class="field-wrapper" data-state="default">
    <input
      type="email"
      id="subscribe-email"
      name="email"
      placeholder="ваш@email.com"
      autocomplete="email"
      aria-label="Email для подписки"
      aria-describedby="subscribe-error"
    />
    <label for="subscribe-email" class="sr-only">Email</label>
    <button type="submit" class="btn-primary">Подписаться</button>
  </div>
  <p id="subscribe-error" class="field-error" role="alert" aria-live="polite"></p>
</form>
```

**Состояния поля:**

| Состояние  | border-color                          | Текст ошибки / подтверждения                          |
|------------|---------------------------------------|-------------------------------------------------------|
| `default`  | `rgba(255,255,255,0.15)`              | —                                                     |
| `focus`    | `rgba(212,175,55,0.6)`               | —                                                     |
| `error`    | `rgba(248,113,113,0.7)`              | «Адрес не распознан — попробуем ещё раз?»             |
| `loading`  | `rgba(255,255,255,0.15)`              | Кнопка заменяется spinner (opacity 0.7)               |
| `success`  | `rgba(74,222,128,0.5)`               | «Добро пожаловать в экспедицию.»                      |

**CSS инпута:**
```css
.subscribe-form input[type="email"] {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 2px;
  padding: 0 20px;
  height: 48px;
  color: #FFFFFF;
  font-family: Inter;
  font-size: 14px;
  transition: border-color 250ms ease-silk, box-shadow 250ms ease-silk;
}

input:focus-visible {
  outline: none;
  border-color: rgba(212,175,55,0.6);
  box-shadow: 0 0 0 3px rgba(212,175,55,0.15);
}
```

**Анимация смены состояний:**
- Ошибка: поле слегка трясётся (`@keyframes shake: translateX(-4px, 4px, -4px)`, 400ms)
- Успех: input исчезает (fadeOut 300ms), появляется сообщение (fadeIn 400ms, задержка 150ms)

---

## 6. ТАБЫ ROUTE ARCHITECT

**Структура:**
```html
<div class="tabs-container" role="tablist" aria-label="Параметры маршрута">
  <div class="tabs-track">
    <div class="tabs-pill" /> <!-- Animated pill indicator -->
    <button role="tab" aria-selected="true"  data-tab="region">Регион</button>
    <button role="tab" aria-selected="false" data-tab="duration">Длительность</button>
    <button role="tab" aria-selected="false" data-tab="style">Стиль</button>
    <button role="tab" aria-selected="false" data-tab="budget">Бюджет</button>
  </div>
  <div class="tabs-content">
    <!-- Панели контента -->
  </div>
</div>
```

**Pill indicator (Framer Motion):**
```tsx
<motion.div
  className="tabs-pill"
  layoutId="tabs-pill"             // Magic: Framer автоматически анимирует позицию
  transition={{
    type: 'spring',
    stiffness: 400,
    damping: 30,
    mass: 1,
  }}
/>
```

**Стили pill:**
```css
.tabs-pill {
  position: absolute;
  height: 100%;
  background: rgba(212,175,55,0.15);
  border: 1px solid rgba(212,175,55,0.35);
  border-radius: 9999px;
  pointer-events: none;
}

.tabs-track {
  position: relative;
  display: inline-flex;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 9999px;
  padding: 4px;
  gap: 2px;
}

[role="tab"] {
  padding: 8px 20px;
  border-radius: 9999px;
  font: 600 13px/1 Inter;
  letter-spacing: 0.04em;
  color: rgba(255,255,255,0.5);
  transition: color 250ms ease-silk;
  position: relative; z-index: 1;
}

[role="tab"][aria-selected="true"] {
  color: #D4AF37;
}
```

**Переход контента между табами:**
- `AnimatePresence mode="wait"` в Framer Motion
- Выход: `opacity: 0, y: 8px`, 200ms
- Вход: `opacity: 1, y: 0`, 300ms ease-glass, задержка 50ms

---

## 7. КАСТОМНЫЙ КУРСОР (только desktop)

**Условие рендера:** только если `window.matchMedia('(hover: hover) and (pointer: fine)').matches`.

**Структура:**
```html
<div id="cursor" aria-hidden="true">
  <div class="cursor-dot" />      <!-- 6px, быстрый, точный -->
  <div class="cursor-ring" />     <!-- 32px, медленный, следует с задержкой -->
  <div class="cursor-label" />    <!-- Текст состояния (скрыт по умолчанию) -->
</div>
```

**GSAP реализация:**
```js
const dot  = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');

window.addEventListener('mousemove', (e) => {
  gsap.to(dot,  { x: e.clientX, y: e.clientY, duration: 0.05 });
  gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.4, ease: 'power2.out' });
});
```

**Состояния курсора:**

| Состояние   | Триггер                              | dot-size | ring-size | Поведение ring                                      |
|-------------|--------------------------------------|----------|-----------|-----------------------------------------------------|
| `default`   | Общий фон                            | 6px      | 32px      | Граница 1px gold rgba(0.4), прозрачный фон          |
| `link`      | `a, button` (hover)                  | 4px      | 48px      | Фон rgba(212,175,55,0.1), текст «Открыть» в center |
| `image`     | `.card-image, video` (hover)         | 0px      | 64px      | Текст «Смотреть» в center, `mix-blend-mode: difference` |
| `click`     | `mousedown`                          | 3px      | 24px      | scale(0.8), 100ms sharp                             |
| `drag`      | Horizon horizontal scroll            | 0px      | 72px      | Текст «Тянуть» + стрелки ←→                        |

```css
.cursor-dot {
  width: 6px; height: 6px;
  background: #D4AF37;
  border-radius: 50%;
  position: fixed;
  top: -3px; left: -3px;
  pointer-events: none;
  z-index: 9999;
  will-change: transform;
}

.cursor-ring {
  width: 32px; height: 32px;
  border: 1px solid rgba(212,175,55,0.4);
  border-radius: 50%;
  position: fixed;
  top: -16px; left: -16px;
  pointer-events: none;
  z-index: 9999;
  will-change: transform;
  transition: width 250ms ease-silk, height 250ms ease-silk,
              background 250ms ease-silk, border-color 250ms ease-silk;
}
```

---

## 8. PRELOADER — РАСКАДРОВКА

### 8.1 Структура

```html
<div id="preloader" role="status" aria-label="Загрузка сайта">
  <div class="preloader-bg" />         <!-- Тёмный фон #080A10 -->
  <div class="preloader-counter">
    <span class="counter-value">00</span>
  </div>
  <div class="preloader-logo">
    TERRA<br/>INCOGNITA
  </div>
  <div class="preloader-cta" aria-hidden="true">
    EXPLORE
  </div>
  <!-- Два занавеса для раздвижного перехода -->
  <div class="curtain curtain-left" />
  <div class="curtain-right" />
</div>
```

### 8.2 Раскадровка (GSAP timeline, мс)

```
0ms      — Preloader появляется мгновенно (opacity: 1)
0–50ms   — Счётчик начинает: 00 → 100
           (gsap.to counter, {duration: 2.0, ease: 'linear'})

0–2000ms — Counter идёт от 00 до 100
           - Промежутки не равномерны: 0→70% за 1000ms, 70→95% за 700ms, 95→100% за 300ms
             (имитация реальной загрузки ресурсов)
           - Font: Cormorant Garamond 300, 120px, color #FFFFFF, opacity 0.4

800ms    — Логотип fade-in: opacity 0→0.15 за 600ms ease-silk
           (едва виден — «проступает из тьмы»)

1800ms   — Counter исчезает: opacity 1→0, translateY: 0→-20px, 300ms ease-gravity

2000ms   — «EXPLORE» появляется:
           opacity 0→1, letterSpacing -0.1em→0.3em, 600ms ease-cinematic
           (раздвижение букв — предвкушение)

2800ms   — «EXPLORE» начинает масштабироваться: scale 1→1.15, 400ms ease-silk

3000ms   — ЗАНАВЕС РАЗДВИГАЕТСЯ:
           curtain-left:  translateX(0) → translateX(-100%), 1200ms ease-cinematic
           curtain-right: translateX(0) → translateX(+100%), 1200ms ease-cinematic
           (обе панели одновременно)

3200ms   — Hero-контент начинает появляться:
           (видео уже загружено, начинает zoom 1.2→1.0)

4200ms   — Preloader полностью скрыт: display: none
           (убираем из DOM через visibility: hidden)
```

### 8.3 Curtain CSS

```css
.curtain-left, .curtain-right {
  position: absolute;
  top: 0; bottom: 0;
  width: 50%;
  background: #080A10;
}
.curtain-left  { left: 0; transform-origin: left; }
.curtain-right { right: 0; transform-origin: right; }
```

**Прогресс-индикатор:** опционально — тонкая горизонтальная линия `2px` снизу экрана, цвет `#D4AF37`, scaleX 0→1 синхронно со счётчиком.

### 8.4 prefers-reduced-motion

При `prefers-reduced-motion: reduce` preloader показывает логотип 500ms, затем мгновенно скрывается (без занавеса, без счётчика).
