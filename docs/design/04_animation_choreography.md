# 04 — Хореография анимаций TERRA INCOGNITA

> Раскадровка каждой анимации: триггер, длительность, easing, поведение desktop vs mobile. Все значения в мс.

---

## СЕКЦИЯ 1 — PRELOADER

### Раскадровка полного потока

```
TIMELINE (абсолютное время от начала)
─────────────────────────────────────────────────────────
0ms       Preloader DOM готов, opacity:1
          Фон #080A10 полностью покрывает экран

0–2000ms  Счётчик: 00 → 100
          │ Прогресс:
          │   0→70    за 1000ms  (быстро — начало загрузки)
          │   70→95   за 700ms   (замедление — тяжёлые ресурсы)
          │   95→100  за 300ms   (финальный рывок)
          │
          │ GSAP:
          │ gsap.to(counter, {
          │   innerText: 100,
          │   snap: { innerText: 1 },
          │   duration: 2.0,
          │   ease: 'power1.inOut',
          │   onUpdate: () => updateDisplay(this.targets()[0])
          │ })
          │
          │ Форматирование: если < 10 → "0X", иначе "XX"
          │ Font: Cormorant Garamond 300, 96px desktop / 60px mobile

400ms     Логотип проступает:
          opacity: 0 → 0.12, duration: 800ms, ease: ease.silk
          (Едва виден — атмосфера тайны)

1700ms    Progress line: scaleX 0 → 1 за 2000ms (синхронно со счётчиком)
          2px золотая линия снизу экрана

1800ms    Счётчик уходит:
          opacity: 1 → 0, translateY: 0 → -24px
          duration: 350ms, ease: ease.gravity

2000ms    «EXPLORE» появляется:
          opacity: 0 → 1, duration: 600ms, ease: ease.cinematic
          letterSpacing: -0.05em → 0.25em, duration: 800ms, ease: ease.glass
          (буквы «расходятся» — предвкушение открытия)

2600ms    Пауза — 200ms тишины (намеренная)

2800ms    «EXPLORE» scale: 1 → 1.2, duration: 400ms, ease: ease.silk

3000ms    ЗАНАВЕС РАЗДВИГАЕТСЯ:
          curtain-left:  translateX(0) → translateX(-100%)
          curtain-right: translateX(0) → translateX(+100%)
          duration: 1200ms, ease: ease.cinematic (cubic-bezier(0.76, 0, 0.24, 1))

3000ms    Одновременно: Hero-видео начинает проявляться:
          opacity: 0 → 1, duration: 800ms, ease: ease.silk

3200ms    Hero текст начинает появляться (см. Секция 2)

4200ms    Preloader: visibility: hidden (убирается из DOM-потока)
          Lenis scroll разблокируется

─────────────────────────────────────────────────────────
```

**Desktop vs Mobile:**
- Desktop: полная последовательность
- Mobile: убираем letterSpacing-анимацию для «EXPLORE» (оставляем только fade), счётчик 56px, занавес скорость та же

**prefers-reduced-motion:**
- 0ms: Логотип с opacity 1
- 200ms: «EXPLORE» opacity 1 (мгновенно)
- 500ms: preloader opacity 0→0 за 300ms, убирается

---

## СЕКЦИЯ 2 — HERO

### 2.1 Видео-масштабирование (Cinematic Zoom Out)

```
Триггер: preloader занавес начинает раздвигаться (3000ms от старта)
Начало:  видео scale(1.2), opacity: 0
Конец:   видео scale(1.0), opacity: 1

GSAP:
gsap.fromTo(heroVideo, 
  { scale: 1.2, opacity: 0 },
  { scale: 1.0, opacity: 1, duration: 1.8, ease: 'power2.out', delay: 0.2 }
)
```

Desktop: полная анимация.  
Mobile: видео заменено на WebP-изображение. `scale: 1.1 → 1.0`, opacity 0→1, duration: 1000ms.

### 2.2 Текст Hero — появление по символам

```
Контент: "TERRA INCOGNITA" (слово или строка)
Альтернатива: крупный слоган, например "КАРТЫ ВРУТ. ЛЕС — НЕТ."

Подготовка текста:
  Разбить на <span> каждый символ (включая пробелы) через SplitType или вручную.

GSAP stagger:
gsap.from(chars, {
  opacity: 0,
  y: 60,
  rotateX: -40,   // 3D-поворот — "падение" буквы
  stagger: 0.06,  // 60ms между буквами
  duration: 0.8,
  ease: 'power3.out',
  delay: 0.8,     // после появления видео
})
```

**Детали:**
- Каждый символ: `display: inline-block; will-change: transform, opacity;`
- transformOrigin: "0% 100%" (буква вращается из нижней точки)
- На мобиле: stagger 40ms (меньше букв видно, быстрее воспринимается)

### 2.3 Скролл-индикатор

```
Структура: вертикальная линия 1px (height 60px) + точка внизу

Анимация: пульсация вверх-вниз
@keyframes scrollPulse {
  0%   { transform: translateY(0);   opacity: 1; }
  50%  { transform: translateY(20px); opacity: 0.3; }
  100% { transform: translateY(0);   opacity: 1; }
}
animation: scrollPulse 2000ms ease-silk infinite;

Триггер появления: 500ms после завершения текст-stagger
opacity: 0 → 1, translateY: 20px → 0, duration: 600ms, ease: ease.glass

Исчезновение: когда пользователь проскроллил > 100px
opacity: 1 → 0, duration: 400ms
```

Desktop: отображается. Mobile: убирается (мобиль не нуждается в подсказке — свайп очевиден).

### 2.4 Hover на Hero (только desktop)

```
При движении мыши по hero-секции:
- Видео слегка смещается в направлении курсора (subtle parallax, max ±20px)
  gsap.to(heroVideo, { x: offsetX * 0.02, y: offsetY * 0.02, duration: 1.2, ease: ease.silk })
- Курсор переходит в состояние «image»
```

---

## СЕКЦИЯ 3 — HORIZON (горизонтальная галерея)

### 3.1 ScrollTrigger Pin Logic

```js
// Горизонтальная галерея закреплена (pinned) на время прокрутки

const horizonEl    = document.querySelector('.horizon-section');
const trackEl      = document.querySelector('.horizon-track'); // горизонтальный контейнер
const cards        = document.querySelectorAll('.horizon-card');
const totalScroll  = trackEl.scrollWidth - window.innerWidth;

ScrollTrigger.create({
  trigger: horizonEl,
  start: 'top top',
  end: () => `+=${totalScroll}`,
  pin: true,
  scrub: 1.2,         // инерция: 1.2 = плавный drag-lag
  anticipatePin: 1,   // предотвращает прыжок при входе в pin

  onUpdate: (self) => {
    gsap.set(trackEl, {
      x: -totalScroll * self.progress,
    });
    updateActiveBg(self.progress); // смена фона
  }
});
```

**Почему scrub: 1.2 а не 1?** Значение > 1 создаёт лёгкую инерцию за скроллом — ощущение массы галереи, физичности движения.

### 3.2 Смена фона при переходе между направлениями

```js
const bgColors = {
  iceland:   '#0A1520',  // тёмный голубоватый
  patagonia: '#120F0A',  // тёмный коричневатый
  namibia:   '#160A05',  // тёмный оранжево-красный
};

// Триггер: когда карточка занимает центр viewport
ScrollTrigger.create({
  trigger: '.card-iceland',
  containerAnimation: mainTimeline, // ссылка на горизонтальный tween
  start: 'left center',
  end: 'right center',
  onEnter: () => gsap.to('.horizon-section', { background: bgColors.iceland, duration: 700, ease: ease.silk }),
  onLeave: () => gsap.to('.horizon-section', { background: bgColors.patagonia, duration: 700, ease: ease.silk }),
  onEnterBack: () => gsap.to('.horizon-section', { background: bgColors.iceland, duration: 700, ease: ease.silk }),
});
// Аналогично для patagonia → namibia
```

### 3.3 Tilt на картах (при горизонтальном прокруте)

```js
// Карточки чуть наклоняются в сторону движения
// rotateY = скорость прокрутки * коэффициент
let lastProgress = 0;

ScrollTrigger.getById('horizon').onUpdate = (self) => {
  const velocity = (self.progress - lastProgress) * 100;
  lastProgress = self.progress;

  gsap.to(cards, {
    rotateY: velocity * 3,    // max ~15deg при быстром скролле
    duration: 0.5,
    ease: ease.silk,
  });
};
```

### 3.4 Mobile (Swiper-карусель)

На мобиле ScrollTrigger pin не используется. Заменяем на Swiper.js:

```js
new Swiper('.horizon-swiper', {
  slidesPerView: 1.15,      // показываем край следующей карточки
  spaceBetween: 16,
  centeredSlides: true,
  grabCursor: true,
  effect: 'coverflow',
  coverflowEffect: {
    rotate: 0, stretch: 0, depth: 100, modifier: 1, slideShadows: false,
  },
  on: {
    slideChange: (swiper) => updateActiveBgMobile(swiper.activeIndex),
  },
});
```

---

## СЕКЦИЯ 4 — IMMERSIVE STORYTELLING (scroll-driven подсветка)

### 4.1 Подготовка текста

```js
// Разбивка абзацев на слова через SplitType
import SplitType from 'split-type';

const splitResult = new SplitType('.story-text', { types: 'words' });
const words = splitResult.words;
// Каждое слово обёрнуто в <span class="word">
```

### 4.2 Маппинг scroll-progress → opacity каждого слова

```js
words.forEach((word, i) => {
  const wordStart = i / words.length;
  const wordEnd   = (i + 1) / words.length;
  
  // Каждое слово подсвечивается в своём диапазоне прогресса
  // с overlap 10% — плавное перетекание
  const start = Math.max(0, wordStart - 0.05);
  const end   = Math.min(1, wordEnd + 0.05);

  ScrollTrigger.create({
    trigger: '.story-section',
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,

    onUpdate: (self) => {
      const p = self.progress;
      let opacity;
      
      if (p < start)      opacity = 0.15;        // не достигли — почти невидимо
      else if (p < end)   opacity = gsap.utils.interpolate(0.15, 1, (p - start) / (end - start));
      else                opacity = 1;            // прошли — остаётся подсвеченным
      
      gsap.set(word, { opacity });
    }
  });
});
```

**Визуальный результат:** текст «разгорается» слово за словом по мере скролла. Прочитанные слова остаются белыми. Ещё не прочитанные — почти прозрачные (opacity 0.15).

**Начальное состояние:** все слова `color: rgba(255,255,255,0.15)`.  
**Финальное состояние:** все слова `color: rgba(255,255,255,1.0)`.

### 4.3 Параллельные эффекты (GSAP scrub)

```js
// Фоновое изображение меняется параллельно тексту
ScrollTrigger.create({
  trigger: '.story-section',
  start: 'top top',
  end: 'bottom bottom',
  scrub: 2,

  onUpdate: (self) => {
    const p = self.progress;
    
    // Смена изображения в ключевых точках
    if (p > 0.33 && p < 0.66) showImage('iceland-midpoint');
    if (p > 0.66)              showImage('patagonia-reveal');
    
    // Параллакс фона
    gsap.set('.story-bg', { y: p * -80 }); // сдвиг 80px за всю секцию
  }
});
```

### 4.4 Desktop vs Mobile

**Desktop:** scrub ScrollTrigger, слово за словом.  
**Mobile:** анимация упрощается до fade-in абзацев при входе в viewport (IntersectionObserver, порог 0.3, opacity 0→1 за 600ms). Пословная анимация не используется (дорого, неестественно на тач).

---

## СЕКЦИЯ 5 — ROUTE ARCHITECT

### 5.1 Пружинная физика табов (Framer Motion)

```tsx
// layoutId позволяет Framer Motion анимировать позицию pill автоматически
const [activeTab, setActiveTab] = useState('region');

return (
  <div role="tablist">
    {tabs.map(tab => (
      <button
        key={tab.id}
        role="tab"
        aria-selected={activeTab === tab.id}
        onClick={() => setActiveTab(tab.id)}
      >
        {activeTab === tab.id && (
          <motion.div
            className="tabs-pill"
            layoutId="pill"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        {tab.label}
      </button>
    ))}
  </div>
);
```

**Stiffness 400 / Damping 30:** при клике pill «прилетает» к новой кнопке с небольшим overshoot ~5px, затем оседает — физическое ощущение «кнопка нажата». Слишком высокий stiffness (>600) убирает overshoot, слишком низкий (<200) — «желе».

### 5.2 Переход контента между табами

```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={activeTab}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
  >
    <TabContent tab={activeTab} />
  </motion.div>
</AnimatePresence>
```

**mode="wait":** контент уходит полностью перед появлением нового. Устраняет наложение.

### 5.3 Desktop vs Mobile

Desktop: горизонтальные табы, pill animation.  
Mobile: вертикальный аккордеон вместо табов (AnimatePresence height animation):
```tsx
<motion.div
  initial={{ height: 0, opacity: 0 }}
  animate={{ height: 'auto', opacity: 1 }}
  exit={{ height: 0, opacity: 0 }}
  transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
/>
```

---

## СЕКЦИЯ 6 — FOOTER

### 6.1 Reveal-эффект (pinning + clip-path)

```js
// Footer скрыт за нижним краем экрана и «поднимается» при прокрутке
// через clip-path reveal

const footerTl = gsap.timeline({
  scrollTrigger: {
    trigger: '.footer-trigger',  // элемент перед footer
    start: 'bottom bottom',
    end: 'bottom top',
    scrub: 1.5,
  }
});

footerTl
  .fromTo('.footer',
    { clipPath: 'inset(100% 0% 0% 0%)' },   // полностью скрыт снизу
    { clipPath: 'inset(0% 0% 0% 0%)',         // полностью виден
      ease: 'none' }
  )
  .from('.footer-logo',    { opacity: 0, y: 40, duration: 0.3 }, 0.3)
  .from('.footer-columns', { opacity: 0, y: 30, stagger: 0.08, duration: 0.4 }, 0.4)
  .from('.footer-bottom',  { opacity: 0, duration: 0.3 }, 0.7);
```

**Альтернативный подход (без clip-path, лучше Safari совместимость):**
```js
// Footer position: sticky; bottom: 0; z-index: -1;
// Предыдущая секция «съезжает» вверх, открывая footer
ScrollTrigger.create({
  trigger: '.last-section-before-footer',
  start: 'bottom bottom',
  end: '+=100%',
  scrub: true,
  onUpdate: (self) => {
    gsap.set('.last-section', { y: -self.progress * 40 });
  }
});
```

### 6.2 Marquee социальных сетей

```css
/* CSS Marquee (не JS) — лучше производительность */
.marquee-track {
  display: flex;
  gap: 48px;
  width: max-content;
  animation: marquee 20s linear infinite;
}

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

/* Дублируем элементы ×2 для бесшовного лупинга */
.marquee-track:hover {
  animation-play-state: paused;
}
```

**Содержимое:** `INSTAGRAM · TELEGRAM · YOUTUBE · INSTAGRAM · TELEGRAM · YOUTUBE · ...`  
Шрифт: Cormorant Garamond 300, 32px, letter-spacing 0.1em. Разделитель: `·` цвет `#D4AF37`.

### 6.3 Desktop vs Mobile

**Desktop:** полный reveal с clip-path pin.  
**Mobile:** pin отключён. Footer появляется через IntersectionObserver:
```js
observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    gsap.from('.footer-content > *', {
      opacity: 0, y: 20, stagger: 0.1, duration: 0.6, ease: ease.glass,
    });
    observer.disconnect();
  }
}, { threshold: 0.1 });
observer.observe(document.querySelector('.footer'));
```

---

## ГЛОБАЛЬНЫЕ ПРАВИЛА АНИМАЦИИ

### Performance Budget

| Тип анимации                | Max одновременно | Приоритет    |
|-----------------------------|-----------------|--------------|
| `transform + opacity`       | Неограничен     | Всегда ок    |
| `backdrop-filter` animated  | 0               | Не анимировать |
| `clip-path` animated        | 1               | Только footer|
| `filter` animated           | 0               | Не анимировать |
| `box-shadow` animated       | 4               | Только hover |
| `width/height` animated     | 1               | Только аккордеон |

**Правило:** все анимации через `transform` и `opacity` — они GPU-ускорены и не вызывают reflow.

### will-change стратегия

```css
/* Добавляем ТОЛЬКО непосредственно перед анимацией, убираем после */
/* НЕ ставить постоянно — это резервирует GPU-память */

// React:
const [isAnimating, setIsAnimating] = useState(false);
// style={{ willChange: isAnimating ? 'transform' : 'auto' }}
```

### Intersection Observer vs ScrollTrigger

- **ScrollTrigger scrub:** только для Horizon и Storytelling (требует точного маппинга прогресса)
- **IntersectionObserver:** для простых appear-анимаций (footer-mobile, карточки вне Horizon, статические секции)
- Смешивание: допускается, но ScrollTrigger и Lenis должны быть согласованы через `Lenis.on('scroll', ScrollTrigger.update)`
