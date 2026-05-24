# 05 — Мобильная UX-спецификация TERRA INCOGNITA

> Мобиль — отдельный нарратив, не деградация desktop. Всё, описанное ниже — намеренные решения, а не компромиссы.

---

## 1. ЧТО ОТКЛЮЧАЕТСЯ НА MOBILE (< 768px)

### 1.1 Lenis Smooth Scroll

**Отключить полностью на touch-устройствах.**

```tsx
// layout.tsx или _app.tsx
useEffect(() => {
  const isTouchDevice = window.matchMedia('(hover: none)').matches;
  if (isTouchDevice) return; // Lenis не инициализируется

  const lenis = new Lenis({
    lerp: 0.08,
    wheelMultiplier: 0.9,
    touchMultiplier: 0,   // на touch-экранах даже если Lenis инициализирован
  });

  // RAF loop...
}, []);
```

**Почему:** iOS и Android имеют встроенный momentum scroll (rubber-band эффект). Lenis конкурирует с ним и создаёт двойное сглаживание — ощущение «медленного липкого» скролла. Нативный скролл быстрее и привычнее.

### 1.2 Кастомный курсор

Полностью не рендерится:
```tsx
const CustomCursor = () => {
  const isPointerFine = window.matchMedia('(pointer: fine)').matches;
  if (!isPointerFine) return null;
  // render cursor...
};
```

### 1.3 ScrollTrigger Pinning (тяжёлый)

**Horizon pin** — полностью отключён. Заменяется Swiper (см. раздел 2.1).  
**Footer reveal pin** — отключён. Заменяется IntersectionObserver.  
**Storytelling scrub** — упрощён до появления абзацев по IntersectionObserver.

```js
// Инициализация с проверкой viewport
const initScrollAnimations = () => {
  const isMobile = window.innerWidth < 768;

  if (isMobile) {
    initMobileAnimations(); // IntersectionObserver-based
  } else {
    initDesktopAnimations(); // ScrollTrigger-based
  }
};

// Пересчёт при resize (с debounce 300ms)
window.addEventListener('resize', debounce(initScrollAnimations, 300));
```

### 1.4 Параллакс-эффекты

Все `parallax` и `scrub`-анимации на мобиле отключены. Параллакс вызывает укачивание (motion sickness) на малых экранах при быстром скролле.

### 1.5 Hover-зависимые анимации

На touch-устройствах нет `hover`. CSS-правило:
```css
@media (hover: none) {
  .card:hover { transform: none; }
  .btn:hover  { box-shadow: none; transform: none; }
  /* Hover-состояния явно сбрасываются */
}
```

### 1.6 Magnetic Button эффект

Не применяется: нет курсора → нет магнетизма. Компонент рендерит обычную кнопку.

---

## 2. ТРАНСФОРМАЦИЯ СЕКЦИЙ

### 2.1 Horizon → Swiper-карусель

**Desktop:** горизонтальная галерея с ScrollTrigger pin, 3 карточки видны частично.  
**Mobile (< 768px):** вертикально расположенный Swiper с центрированием.

```tsx
// Условный рендер
const HorizonSection = () => {
  const isMobile = useMediaQuery('(max-width: 767px)');
  
  return isMobile ? <HorizonSwiper /> : <HorizonScrollGallery />;
};
```

**Swiper конфигурация:**
```js
{
  slidesPerView: 1.12,       // показываем 12% следующей карточки
  spaceBetween: 16,
  centeredSlides: true,
  grabCursor: false,          // нет смысла на touch
  pagination: { clickable: true, el: '.swiper-pagination' },
  keyboard: { enabled: true },
  a11y: { enabled: true },
  on: {
    slideChange: (swiper) => {
      // Обновляем фон секции при смене слайда
      const regions = ['iceland', 'patagonia', 'namibia'];
      updateSectionBg(regions[swiper.activeIndex]);
    }
  }
}
```

**Pagination dots:**
- 3 точки под карусельsью
- Активная точка: `#D4AF37`, 8px
- Неактивные: `rgba(255,255,255,0.25)`, 6px
- Переход между точками: 250ms ease-silk

**Высота карточки на mobile:** `min(480px, 65vh)` — чтобы карточка помещалась в экран с margin для следующей.

### 2.2 Storytelling → Fade-in абзацев

**Desktop:** слово за словом, scroll-driven opacity.  
**Mobile:** абзацы появляются целиком при входе в viewport.

```js
// IntersectionObserver для мобиля
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target); // одноразовое срабатывание
    }
  });
}, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });

document.querySelectorAll('.story-paragraph').forEach(p => {
  p.style.opacity = '0';
  p.style.transform = 'translateY(20px)';
  p.style.transition = 'opacity 600ms ease, transform 600ms ease';
  observer.observe(p);
});
```

### 2.3 Route Architect → Вертикальный аккордеон

**Desktop:** горизонтальные табы с pill-индикатором.  
**Mobile:** аккордеон (accordion) — каждый раздел раскрывается по нажатию.

```tsx
const AccordionItem = ({ tab, isOpen, onToggle }) => (
  <div className="accordion-item">
    <button
      onClick={onToggle}
      aria-expanded={isOpen}
      className="accordion-header"
    >
      <span>{tab.label}</span>
      <motion.span animate={{ rotate: isOpen ? 45 : 0 }}>+</motion.span>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          className="accordion-content"
        >
          <TabContent tab={tab.id} />
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);
```

### 2.4 Навигация → Плавающий бургер

**Desktop:** fixed top navigation bar.  
**Mobile:** логотип в левом верхнем углу (`position: fixed, top: 16px, left: 20px`) + плавающий бургер правый нижний (`position: fixed, bottom: calc(24px + env(safe-area-inset-bottom)), right: 20px`).

### 2.5 Footer → Упрощённая вёрстка

**Desktop:** 4-колоночная сетка + reveal clip-path.  
**Mobile:** 1-колонка, простой стэк, без reveal-анимации. Marquee-строка остаётся (CSS-анимация, не JS).

---

## 3. TAP TARGETS И SAFE AREAS

### 3.1 Минимальный tap target 48×48px

**Правило (WCAG 2.5.5):** каждый интерактивный элемент должен иметь физический размер tap-зоны не менее 48×48px. Визуальный размер может быть меньше — увеличивается через padding или `::after`.

```css
/* Пример: маленькая иконка 24px с увеличенной зоной */
.icon-btn {
  width: 24px;
  height: 24px;
  position: relative;
}

.icon-btn::after {
  content: '';
  position: absolute;
  inset: -12px;  /* (+12px со всех сторон = 48×48 total) */
}
```

**Проверочная таблица компонентов:**

| Компонент              | Визуальный размер | Tap-зона    | Метод                     |
|------------------------|-------------------|-------------|---------------------------|
| Burger button          | 56×56px           | 56×56px     | Прямой (уже достаточно)   |
| Nav links              | auto × 44px       | auto × 48px | `min-height: 48px`        |
| Swiper pagination dot  | 8px               | 32×32px     | Padding + ::after         |
| Tab button (аккордеон) | auto × 44px       | auto × 56px | `padding: 16px 20px`      |
| Close menu button      | 44×44px           | 56×56px     | Padding                   |
| Form submit            | 100% × 48px       | 100% × 48px | Height 48px               |
| Карточка (swiper)      | весь слайд        | весь слайд  | Прямой                    |

### 3.2 iOS Safe Area (Notch / Dynamic Island / Home Indicator)

```css
/* globals.css — обязательные safe-area отступы */

/* Нижний bar / Home indicator */
.nav-floating-burger {
  bottom: calc(24px + env(safe-area-inset-bottom));
}

.fullscreen-menu {
  padding-bottom: env(safe-area-inset-bottom);
}

/* Верхний notch / Dynamic Island */
.nav-logo-mobile {
  top: calc(16px + env(safe-area-inset-top));
}

/* Footer */
.footer-bottom {
  padding-bottom: max(24px, env(safe-area-inset-bottom));
}
```

```html
<!-- <head> — обязательно для safe-area работы -->
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

### 3.3 Thumb Zone (удобство большого пальца)

По исследованиям Steven Hoober, при однорукой работе с телефоном:
- **Зелёная зона** (естественный охват): нижние 2/3 экрана
- **Жёлтая зона** (тянуться): верхняя треть
- **Красная зона** (сложно): верхние углы

**Решения:**
- Бургер: `bottom: 24px + safe-area, right: 20px` — зелёная зона
- Основные CTA карточек: нижняя треть карточки — зелёная зона
- Логотип (not interactive primary): верхний левый — ок, нет action
- Не размещать критических CTA в верхних углах

---

## 4. ПРОИЗВОДИТЕЛЬНОСТЬ

### 4.1 Что НЕ загружаем на mobile

| Ресурс                   | Desktop              | Mobile (< 768px)                     | Экономия    |
|--------------------------|----------------------|--------------------------------------|-------------|
| Hero background video    | .mp4, autoplay muted | WebP 1080px, srcset                  | ~95% трафика|
| Lenis.js                 | Загружается          | Не загружается (conditional import)  | ~8KB gzip   |
| GSAP ScrollTrigger       | Загружается          | Загружается (нужен для базовых анимаций, но без pin) | — |
| SplitType (слово-анимации)| Загружается         | Не загружается                       | ~5KB gzip   |
| Custom cursor component  | Рендерится           | null return, не рендерится           | ~2KB bundle |
| Swiper.js                | Не загружается       | Загружается (dynamic import)         | +~30KB только mobile |

### 4.2 Видео → WebP на mobile

```tsx
// Hero секция
const HeroBackground = () => {
  const isMobile = useMediaQuery('(max-width: 767px)');

  return isMobile ? (
    <Image
      src="/hero-bg.webp"
      alt=""               // декоративное изображение
      fill
      priority             // fetchpriority: high
      sizes="100vw"
      quality={85}
      style={{ objectFit: 'cover' }}
    />
  ) : (
    <video
      autoPlay muted loop playsInline
      preload="metadata"   // не загружаем всё сразу
    >
      <source src="/hero.av1.mp4" type="video/mp4; codecs=av01" />
      <source src="/hero.mp4" type="video/mp4" />
    </video>
  );
};
```

**Форматы видео:** AV1 (60% меньше h264) для поддерживающих браузеров, h264 как fallback.

### 4.3 Lazy Loading и Fetchpriority

```html
<!-- Hero WebP: ВЫСОКИЙ приоритет (LCP) -->
<img src="/hero-bg.webp" fetchpriority="high" loading="eager" />

<!-- Изображения карточек Horizon: LOW приоритет до Swiper инициализации -->
<img src="/iceland-card.webp" loading="lazy" decoding="async" />

<!-- Изображения секции Storytelling: LAZY -->
<img src="/story-img.webp" loading="lazy" decoding="async" />
```

**Next.js Image component:**
```tsx
// Карточки Horizon (Swiper) - только первая карточка priority
<Image src={src} priority={index === 0} loading={index === 0 ? 'eager' : 'lazy'} />
```

### 4.4 Critical CSS на mobile

Инлайн в `<head>` (Next.js автоматически, но контролировать):
- Базовые layout стили (flexbox, grid)
- Цвета фона `#080A10`
- Preloader стили (должны быть готовы к первому рендеру)
- Шрифты: preload только Cormorant Garamond 300 + Inter 400

```html
<link rel="preload" as="font" href="/fonts/CormorantGaramond-Light.woff2" crossorigin>
<link rel="preload" as="font" href="/fonts/Inter-Regular.woff2" crossorigin>
```

### 4.5 Bundle Splitting (Next.js)

```tsx
// Динамический импорт тяжёлых компонентов
const HorizonScrollGallery = dynamic(
  () => import('@/components/HorizonScrollGallery'),
  { ssr: false }
);

const RouteArchitect = dynamic(
  () => import('@/components/RouteArchitect'),
  { loading: () => <RouteArchitectSkeleton /> }
);
```

---

## 5. ЖЕСТЫ И ИНТЕРАКТИВНОСТЬ

### 5.1 Swipe Gestures (Horizon Swiper)

| Жест                 | Действие                                              |
|----------------------|-------------------------------------------------------|
| Swipe left/right     | Переключение карточек направлений                     |
| Tap на карточку      | Переход к полной странице направления                 |
| Long press           | Нет специального действия (не использовать для primary) |
| Pinch-to-zoom        | Запрещён на level страницы, разрешён в lightbox-фото  |

```js
// В Next.js: <meta name="viewport"> без user-scalable=no
// Пользователь должен иметь возможность зумировать страницу (a11y)
// Только конкретные элементы (карта маршрута) могут управлять zoom
```

### 5.2 Pull-to-Refresh

Нативный pull-to-refresh iOS/Android: **не трогать, не переопределять**.  
Если используется Lenis — он должен быть отключён на mobile, иначе конфликтует с overscroll-behavior.

```css
/* Предотвращает overscroll-glow на Android при горизонтальном Swiper */
.horizon-swiper {
  overscroll-behavior-x: contain;
}

/* Не запрещать вертикальный overscroll — нативный pull-to-refresh */
body {
  overscroll-behavior-y: auto;
}
```

### 5.3 Fullscreen Menu Gesture

На mobile меню закрывается:
1. Tap на кнопку закрытия (56×56px, верхний правый)
2. Swipe вправо от левого края (ширина зоны 30px) — `touch-action: pan-y`
3. Нажатие Escape (клавиатура bluetooth)

```tsx
// Gesture для закрытия через swipe
const handleTouchStart = (e) => setStartX(e.touches[0].clientX);
const handleTouchEnd = (e) => {
  const deltaX = e.changedTouches[0].clientX - startX;
  if (deltaX > 60) closeMenu(); // swipe right 60px+
};
```

### 5.4 Scroll Snap в Horizon Swiper

```css
/* CSS Scroll Snap как fallback без Swiper */
.horizon-track-mobile {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}

.horizon-card-mobile {
  scroll-snap-align: center;
  flex-shrink: 0;
  width: 85vw;
}
```

---

## 6. ОТЛАДКА И ТЕСТИРОВАНИЕ

### 6.1 Минимальные поддерживаемые устройства

| Устройство               | OS             | Browser   | Viewport   |
|--------------------------|----------------|-----------|------------|
| iPhone SE (2020)         | iOS 16+        | Safari    | 375×667    |
| iPhone 15 Pro Max        | iOS 17+        | Safari    | 430×932    |
| Samsung Galaxy S21       | Android 12+    | Chrome    | 384×854    |
| iPad Air (5th gen)       | iPadOS 16+     | Safari    | 820×1180   |

### 6.2 Что тестировать вручную

- [ ] Preloader на медленном соединении (DevTools → Network throttle 3G)
- [ ] Swiper свайп на реальном устройстве (не эмулятор — различия в momentum)
- [ ] Safe area на iPhone с Dynamic Island
- [ ] Fullscreen menu при portrait → landscape ротации
- [ ] Форма подписки: клавиатура iOS не перекрывает кнопку Submit
- [ ] Tap target проверка через DevTools → Accessibility → Tap targets

### 6.3 Performance метрики (цели)

| Метрика              | Цель (mobile)  | Инструмент проверки     |
|----------------------|----------------|-------------------------|
| LCP                  | < 2.5s         | Lighthouse, WebPageTest |
| CLS                  | < 0.1          | Lighthouse              |
| FID / INP            | < 200ms        | Chrome UX Report        |
| Total JS (mobile)    | < 200KB gzip   | Bundle Analyzer         |
| Hero image size      | < 150KB WebP   | ImageOptim / Squoosh    |
| Font загрузка        | < 50KB total   | Network tab             |
