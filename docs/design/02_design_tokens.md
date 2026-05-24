# 02 — Дизайн-токены TERRA INCOGNITA

> Единый источник истины для всех визуальных значений. Все токены экспортируются в Tailwind config и CSS-переменные. Никаких магических чисел в компонентах.

---

## 1. ЦВЕТОВАЯ ПАЛИТРА

### 1.1 Базовые цвета (Primitive Tokens)

| Токен                  | HEX       | RGB                | OKLCH                  | Tailwind-имя       |
|------------------------|-----------|--------------------|------------------------|--------------------|
| `color.void.950`       | `#080A10` | rgb(8, 10, 16)     | oklch(5.8% 0.018 264)  | `void-950`         |
| `color.void.900`       | `#0D1117` | rgb(13, 17, 23)    | oklch(8.4% 0.016 264)  | `void-900`         |
| `color.void.800`       | `#161B22` | rgb(22, 27, 34)    | oklch(13% 0.014 264)   | `void-800`         |
| `color.slate.50`       | `#F4F5F7` | rgb(244, 245, 247) | oklch(96.5% 0.004 264) | `slate-50`         |
| `color.slate.100`      | `#E8EAED` | rgb(232, 234, 237) | oklch(93.2% 0.006 264) | `slate-100`        |
| `color.slate.900`      | `#111827` | rgb(17, 24, 39)    | oklch(14.7% 0.02 264)  | `slate-900`        |
| `color.white`          | `#FFFFFF` | rgb(255, 255, 255) | oklch(100% 0 0)        | `white`            |
| `color.gold.400`       | `#D4AF37` | rgb(212, 175, 55)  | oklch(74.2% 0.127 86)  | `gold-400`         |
| `color.gold.500`       | `#C5A059` | rgb(197, 160, 89)  | oklch(68.9% 0.098 80)  | `gold-500`         |
| `color.gold.600`       | `#A8852F` | rgb(168, 133, 47)  | oklch(60.1% 0.114 82)  | `gold-600`         |
| `color.gold.200`       | `#EDD97A` | rgb(237, 217, 122) | oklch(88% 0.106 90)    | `gold-200`         |

### 1.2 Региональные акценты

#### Исландия — `#7AB8D4` (Ледниковый лазурь)
| Токен                  | HEX       | RGB                | OKLCH                  | Обоснование                                      |
|------------------------|-----------|--------------------|------------------------|--------------------------------------------------|
| `color.iceland.base`   | `#7AB8D4` | rgb(122, 184, 212) | oklch(74% 0.072 213)   | Цвет ледниковых лагун (Jökulsárlón), арктического неба |
| `color.iceland.dark`   | `#3A7A9A` | rgb(58, 122, 154)  | oklch(55% 0.083 220)   | Насыщенный вариант для hover/active              |
| `color.iceland.glow`   | `#B0D8EC` | rgb(176, 216, 236) | oklch(86% 0.052 210)   | Свечение полярного сияния — только для glow-эффектов |

**Почему не зелёный (Aurora Borealis)?** Зелёный Aurora слишком ассоциируется с экологическими брендами. Ледниковый голубой уникален для Исландии и работает с тёмным фоном `#080A10` с контрастом 4.8:1.

#### Патагония — `#8B6F4E` (Красная порода)
| Токен                    | HEX       | RGB                | OKLCH                  | Обоснование                                      |
|--------------------------|-----------|--------------------|------------------------|--------------------------------------------------|
| `color.patagonia.base`   | `#8B6F4E` | rgb(139, 111, 78)  | oklch(52% 0.06 55)     | Цвет гранитных башен Torres del Paine, сухой степи |
| `color.patagonia.dark`   | `#6B4F2E` | rgb(107, 79, 46)   | oklch(41% 0.067 52)    | Насыщенный для активных состояний                |
| `color.patagonia.warm`   | `#C49A6C` | rgb(196, 154, 108) | oklch(68% 0.072 58)    | Тёплый закат над Андами                          |

**Почему терракота, не синий (Lago)?** Озёра Патагонии — синие, но этот цвет конкурировал бы с исландским. Скальная терракота уникальна для региона, создаёт ощущение физической материи, камня.

#### Намибия — `#C4622D` (Дюна Сосусвлей)
| Токен                  | HEX       | RGB                | OKLCH                  | Обоснование                                      |
|------------------------|-----------|--------------------|------------------------|--------------------------------------------------|
| `color.namibia.base`   | `#C4622D` | rgb(196, 98, 45)   | oklch(59% 0.145 42)    | Точный цвет красных дюн Sossusvlei при рассвете  |
| `color.namibia.dark`   | `#9A4520` | rgb(154, 69, 32)   | oklch(47% 0.138 40)    | Тень дюны                                        |
| `color.namibia.sand`   | `#E8B88A` | rgb(232, 184, 138) | oklch(79% 0.092 60)    | Светлый песок для светлых участков текстуры      |

**Почему оранжево-красный?** Намибия — единственный регион с горячей цветовой палитрой среди трёх. Это создаёт чёткую температурную дифференциацию: Исландия — холодная, Патагония — нейтральная, Намибия — горячая.

### 1.3 Семантические токены (Semantic Tokens)

| Токен                        | Значение (dark mode)    | Значение (light mode)   | Назначение                        |
|------------------------------|-------------------------|-------------------------|-----------------------------------|
| `color.bg.primary`           | `#080A10`               | `#F4F5F7`               | Основной фон страницы             |
| `color.bg.secondary`         | `#0D1117`               | `#E8EAED`               | Фон карточек, панелей             |
| `color.bg.glass`             | `rgba(255,255,255,0.05)`| `rgba(0,0,0,0.04)`      | Glassmorphism-поверхность         |
| `color.text.primary`         | `#FFFFFF`               | `#111827`               | Основной текст                    |
| `color.text.secondary`       | `rgba(255,255,255,0.6)` | `rgba(17,24,39,0.6)`    | Вспомогательный текст             |
| `color.text.muted`           | `rgba(255,255,255,0.35)`| `rgba(17,24,39,0.35)`   | Плейсхолдеры, неактивные метки   |
| `color.accent.primary`       | `#D4AF37`               | `#C5A059`               | Главный акцент (CTA, активные)    |
| `color.accent.hover`         | `#EDD97A`               | `#A8852F`               | Hover-состояние акцента           |
| `color.border.default`       | `rgba(255,255,255,0.08)`| `rgba(0,0,0,0.08)`      | Границы стекло-панелей            |
| `color.border.accent`        | `rgba(212,175,55,0.3)`  | `rgba(197,160,89,0.4)`  | Акцентная граница (focus и др.)   |
| `color.error`                | `#F87171`               | `#DC2626`               | Ошибки валидации                  |
| `color.success`              | `#4ADE80`               | `#16A34A`               | Успех (отправка формы)            |

### 1.4 Состояния интерактивных элементов

| Состояние    | Трансформация акцента                                           |
|--------------|-----------------------------------------------------------------|
| `default`    | `#D4AF37`, opacity 1                                            |
| `hover`      | `#EDD97A`, `box-shadow: 0 0 24px rgba(212,175,55,0.3)`         |
| `active`     | `#C5A059`, scale 0.97                                           |
| `focus`      | outline: `2px solid #D4AF37`, offset `3px`                     |
| `disabled`   | opacity 0.35, `pointer-events: none`, cursor `not-allowed`      |
| `loading`    | opacity 0.7, показывается spinner, `pointer-events: none`       |

---

## 2. ТИПОГРАФИЧЕСКАЯ ШКАЛА

### 2.1 Шрифтовые пары

**Serif (Заголовки) — Cormorant Garamond**
- Источник: Google Fonts
- Подключение: `font-display: swap`, preload для weights 300, 400, 600
- Характер: итальянский ренессанс, высокие штрихи, лирическая острота — соответствует «первооткрывательскому» духу бренда

**Sans-Serif (UI/Body) — Inter**
- Источник: Google Fonts / self-hosted `@fontsource/inter`
- Подключение: variable font `InterVariable.woff2`, preload
- Характер: технологичный нейтралитет, максимальная читабельность на экране

```css
/* Tailwind config */
fontFamily: {
  serif: ['Cormorant Garamond', 'Georgia', 'serif'],
  sans:  ['Inter', 'system-ui', 'sans-serif'],
}
```

### 2.2 Типографическая шкала с clamp()

| Уровень      | font-size (clamp)                          | font-family | weight | line-height | letter-spacing   | Применение                          |
|--------------|--------------------------------------------|-------------|--------|-------------|------------------|-------------------------------------|
| `display`    | `clamp(4rem, 10vw, 9rem)` / 64–144px       | serif       | 300    | 0.9         | `-0.04em`        | Hero заголовок, одно слово          |
| `h1`         | `clamp(3rem, 6vw, 6rem)` / 48–96px         | serif       | 400    | 0.95        | `-0.03em`        | Заголовки секций                    |
| `h2`         | `clamp(2rem, 4vw, 3.5rem)` / 32–56px       | serif       | 400    | 1.05        | `-0.02em`        | Подзаголовки, названия направлений  |
| `h3`         | `clamp(1.5rem, 2.5vw, 2.25rem)` / 24–36px  | serif       | 400    | 1.1         | `-0.01em`        | Заголовки карточек                  |
| `h4`         | `clamp(1.25rem, 2vw, 1.75rem)` / 20–28px   | serif       | 600    | 1.2         | `0`              | Заголовки Route Architect           |
| `h5`         | `clamp(1rem, 1.5vw, 1.25rem)` / 16–20px    | sans        | 600    | 1.3         | `0.01em`         | Лейблы, навигация                   |
| `h6`         | `clamp(0.875rem, 1.2vw, 1rem)` / 14–16px   | sans        | 600    | 1.4         | `0.02em`         | Мета-теги, категории                |
| `body.lg`    | `clamp(1.125rem, 1.5vw, 1.375rem)` / 18–22px | sans      | 400    | 1.65        | `0`              | Основной текст статей               |
| `body.base`  | `clamp(1rem, 1.2vw, 1.125rem)` / 16–18px   | sans        | 400    | 1.6         | `0`              | Стандартный текст интерфейса        |
| `body.sm`    | `0.875rem` / 14px (фиксированный)          | sans        | 400    | 1.55        | `0`              | Вспомогательный текст               |
| `caption`    | `0.75rem` / 12px (фиксированный)           | sans        | 400    | 1.4         | `0.03em`         | Подписи к фото, footnotes           |
| `overline`   | `0.6875rem` / 11px (фиксированный)         | sans        | 600    | 1.2         | `0.15em`         | Надписи-категории (UPPERCASE)       |
| `quote`      | `clamp(1.5rem, 3vw, 2.5rem)` / 24–40px     | serif       | 300    | 1.3         | `-0.01em`        | Pull-quotes в Storytelling          |

> **Правило overline:** всегда `text-transform: uppercase`. Никогда не применять к длинным строкам (максимум 5 слов).

---

## 3. СЕТКА И BREAKPOINTS

### 3.1 Breakpoints

| Имя    | Значение  | Описание                                          |
|--------|-----------|---------------------------------------------------|
| `xs`   | 375px     | iPhone SE, минимальная поддерживаемая ширина      |
| `sm`   | 640px     | Крупные телефоны, маленькие планшеты в portrait   |
| `md`   | 768px     | Планшеты iPad portrait                            |
| `lg`   | 1024px    | iPad landscape, маленькие ноутбуки                |
| `xl`   | 1280px    | Стандартный ноутбук (1280–1440)                   |
| `2xl`  | 1536px    | Широкие мониторы, 4K-начало                       |
| `3xl`  | 1920px    | Full HD и выше (опциональный)                     |

```js
// tailwind.config.js
screens: {
  'xs':  '375px',
  'sm':  '640px',
  'md':  '768px',
  'lg':  '1024px',
  'xl':  '1280px',
  '2xl': '1536px',
  '3xl': '1920px',
}
```

### 3.2 Колоночная сетка

| Viewport   | Колонки | Gap     | Margin (gutter) | Max-width контейнера |
|------------|---------|---------|-----------------|----------------------|
| < 640px    | 4       | 16px    | 20px            | 100%                 |
| 640–1023px | 8       | 20px    | 32px            | 100%                 |
| 1024–1279px| 12      | 24px    | 48px            | 100%                 |
| ≥ 1280px   | 12      | 24px    | auto            | 1440px               |

```css
/* CSS Grid базовый */
.container {
  display: grid;
  grid-template-columns: repeat(var(--cols, 12), 1fr);
  gap: var(--gap, 24px);
  padding-inline: var(--margin, clamp(20px, 4vw, 80px));
  max-width: 1440px;
  margin-inline: auto;
}
```

---

## 4. РАДИУСЫ СКРУГЛЕНИЯ

| Токен          | Значение  | Применение                                        |
|----------------|-----------|---------------------------------------------------|
| `radius.none`  | `0`       | Карточки Horizon (острые углы = суровость природы)|
| `radius.xs`    | `2px`     | Теги, badge, pill-текст                           |
| `radius.sm`    | `4px`     | Кнопки secondary                                 |
| `radius.md`    | `8px`     | Input-поля, glassmorphism-панели                  |
| `radius.lg`    | `16px`    | Модальные окна, мобильные карточки               |
| `radius.xl`    | `24px`    | Полноэкранное мобильное меню                      |
| `radius.full`  | `9999px`  | Pill-кнопки, теги направлений, pill-индикатор табов |

---

## 5. ТЕНИ И ГЛУБИНА

### 5.1 Стандартные тени (цвет фона #080A10)

| Токен            | Значение                                                     | Применение                     |
|------------------|--------------------------------------------------------------|--------------------------------|
| `shadow.xs`      | `0 1px 3px rgba(8,10,16,0.4)`                                | Subtle lift на инлайн-элементах|
| `shadow.sm`      | `0 4px 12px rgba(8,10,16,0.5)`                               | Кнопки, small cards            |
| `shadow.md`      | `0 8px 24px rgba(8,10,16,0.55)`                              | Карточки в дефолте             |
| `shadow.lg`      | `0 16px 40px rgba(8,10,16,0.6)`                              | Hover-состояние карточек       |
| `shadow.xl`      | `0 24px 64px rgba(8,10,16,0.65)`                             | Модальные окна                 |
| `shadow.inner`   | `inset 0 1px 0 rgba(255,255,255,0.06)`                       | Верхняя грань glassmorphism    |

### 5.2 Специальные тени

| Токен               | Значение                                                     | Применение                          |
|---------------------|--------------------------------------------------------------|-------------------------------------|
| `shadow.gold`       | `0 0 32px rgba(212,175,55,0.2), 0 0 8px rgba(212,175,55,0.1)` | Hover-свечение кнопок/акцентов     |
| `shadow.gold.focus` | `0 0 0 3px rgba(212,175,55,0.4)`                             | Focus-ring на акцентных элементах  |
| `shadow.iceland`    | `0 0 40px rgba(122,184,212,0.15)`                            | Hover на карточке Исландии          |
| `shadow.patagonia`  | `0 0 40px rgba(139,111,78,0.2)`                              | Hover на карточке Патагонии         |
| `shadow.namibia`    | `0 0 40px rgba(196,98,45,0.2)`                               | Hover на карточке Намибии           |

### 5.3 Glassmorphism (стандартный рецепт)

```css
.glass-panel {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    0 8px 32px rgba(8, 10, 16, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
```

> **Перформанс:** `backdrop-filter` дорогой. Используется максимум на 3–4 элементах одновременно. На мобильных (< 768px) заменяется на `background: rgba(8,10,16,0.85)` без blur.

---

## 6. Z-INDEX СЛОИ

| Токен              | Значение | Назначение                                              |
|--------------------|----------|---------------------------------------------------------|
| `z.base`           | 0        | Стандартные элементы контента                          |
| `z.raised`         | 10       | Карточки в hover                                        |
| `z.sticky`         | 20       | Sticky-навигация (скрытая при scroll вниз)             |
| `z.preloader-bg`   | 80       | Фон preloader                                           |
| `z.overlay`        | 90       | Оверлей поверх видео, затемнения                       |
| `z.menu`           | 100      | Fullscreen-меню                                         |
| `z.preloader`      | 110      | Контент preloader (поверх меню)                        |
| `z.cursor`         | 9999     | Кастомный курсор (всегда сверху)                       |
| `z.noise`          | 9998     | Слой шума/зернистости (pointer-events: none)           |

---

## 7. ТАЙМИНГИ И АНИМАЦИИ

### 7.1 Длительности

| Имя          | Значение | Применение                                                     |
|--------------|----------|----------------------------------------------------------------|
| `instant`    | 100ms    | Мгновенные отклики: изменение цвета кнопки при клике          |
| `fast`       | 250ms    | Стандартные hover-эффекты: изменение фона, border-color       |
| `base`       | 400ms    | Появление/исчезновение элементов, fade transitions             |
| `slow`       | 700ms    | Переходы между секциями, открытие меню                        |
| `cinematic`  | 1200ms   | Preloader-занавес, hero-zoom, scroll-driven эффекты           |
| `epic`       | 2000ms+  | Только для preloader (счётчик 0→100)                          |

### 7.2 Easing-функции (именованные)

| Имя              | cubic-bezier                    | Описание и применение                                            |
|------------------|---------------------------------|------------------------------------------------------------------|
| `ease.silk`      | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Шёлковое замедление. Hover-эффекты, fade-in элементов   |
| `ease.glass`     | `cubic-bezier(0.23, 1, 0.32, 1)`       | Стеклянная упругость. Появление glassmorphism-панелей   |
| `ease.spring`    | `cubic-bezier(0.34, 1.56, 0.64, 1)`    | Пружинный перелёт. Pill-индикатор табов, magnetic cursor|
| `ease.gravity`   | `cubic-bezier(0.55, 0, 1, 0.45)`       | Падение. Выход элементов с экрана, close-анимации       |
| `ease.cinematic` | `cubic-bezier(0.76, 0, 0.24, 1)`       | Кинематограф. Preloader, hero-переходы, занавес         |
| `ease.linear`    | `linear`                                | Прогресс-бары, счётчики, marquee                        |
| `ease.sharp`     | `cubic-bezier(0.4, 0, 0.6, 1)`         | Резкое движение. Active-состояния, клики               |

```js
// tailwind.config.js — transitionTimingFunction
transitionTimingFunction: {
  'silk':      'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  'glass':     'cubic-bezier(0.23, 1, 0.32, 1)',
  'spring':    'cubic-bezier(0.34, 1.56, 0.64, 1)',
  'gravity':   'cubic-bezier(0.55, 0, 1, 0.45)',
  'cinematic': 'cubic-bezier(0.76, 0, 0.24, 1)',
  'sharp':     'cubic-bezier(0.4, 0, 0.6, 1)',
}
```

### 7.3 GSAP defaults (устанавливать в layout)

```js
gsap.defaults({
  ease: 'power2.out', // = ease.silk приближённый
  duration: 0.4,      // base
});

// ScrollTrigger defaults
ScrollTrigger.defaults({
  toggleActions: 'play none none reverse',
});
```

### 7.4 Framer Motion spring preset (для табов)

```js
// Route Architect pill-indicator
const springPreset = {
  type: 'spring',
  stiffness: 400,
  damping: 30,
  mass: 1,
};
```

---

## 8. ШУМ-ЗЕРНИСТОСТЬ (NOISE OVERLAY)

```css
/* globals.css — поверх всего сайта */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 9998;
  pointer-events: none;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,..."); /* SVG noise filter */
  /* Альтернатива — CSS-фильтр на псевдоэлементе: */
  filter: url(#noise);
}
```

```svg
<!-- В <head> или компоненте NoiseFilter.tsx -->
<svg width="0" height="0" style="position:absolute">
  <filter id="noise">
    <feTurbulence
      type="fractalNoise"
      baseFrequency="0.65"
      numOctaves="3"
      stitchTiles="stitch"
    />
    <feColorMatrix type="saturate" values="0" />
  </filter>
</svg>
```

---

## 9. ВИНЬЕТИРОВАНИЕ

```css
/* Постоянная виньетка поверх видео/секций */
.vignette {
  background: radial-gradient(
    ellipse at center,
    transparent 40%,
    rgba(8, 10, 16, 0.5) 80%,
    rgba(8, 10, 16, 0.85) 100%
  );
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}
```

---

## 10. TAILWIND CONFIG — сводный фрагмент

```js
// tailwind.config.js (фрагмент токенов)
module.exports = {
  theme: {
    extend: {
      colors: {
        void: { 950: '#080A10', 900: '#0D1117', 800: '#161B22' },
        gold: { 200: '#EDD97A', 400: '#D4AF37', 500: '#C5A059', 600: '#A8852F' },
        iceland: { base: '#7AB8D4', dark: '#3A7A9A', glow: '#B0D8EC' },
        patagonia: { base: '#8B6F4E', dark: '#6B4F2E', warm: '#C49A6C' },
        namibia: { base: '#C4622D', dark: '#9A4520', sand: '#E8B88A' },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xs: '2px', sm: '4px', md: '8px',
        lg: '16px', xl: '24px',
      },
      transitionDuration: {
        instant: '100ms', fast: '250ms', base: '400ms',
        slow: '700ms', cinematic: '1200ms',
      },
      zIndex: {
        raised: '10', sticky: '20', overlay: '90',
        menu: '100', preloader: '110', noise: '9998', cursor: '9999',
      },
    },
  },
};
```
