# Деплой на Render

Проект сконфигурирован как **статический экспорт** (`output: "export"` в
`next.config.ts`) — никакого Node-сервера в проде не требуется. Билд
кладёт всё в `/out`, оттуда Render Static Site раздаёт через CDN.

## Первый деплой

### 1. Запушить код на GitHub

```powershell
git remote add origin https://github.com/<your-username>/terra-incognita.git
git branch -M main
git push -u origin main
```

(Если репозитория ещё нет — создайте на github.com или через `gh repo create terra-incognita --private --source=. --push`.)

### 2. Подключить к Render

**Через render.yaml (рекомендуется):**

1. https://dashboard.render.com → **New +** → **Blueprint**
2. Подключите GitHub-репо `terra-incognita`
3. Render прочитает `render.yaml` и предложит создать сервис `terra-incognita`
4. **Apply** → готово, через ~2 минуты будет URL вида `terra-incognita.onrender.com`

**Вручную (если без Blueprint):**

1. **New +** → **Static Site** → подключить репо
2. Build Command: `npm ci && npm run build`
3. Publish Directory: `out`
4. Branch: `main`
5. Environment Variables: `NODE_VERSION = 20.18.0`
6. **Create Static Site**

### 3. Кастомный домен (опционально)

В настройках сервиса на Render → **Custom Domains** → добавить домен.
Render выдаст DNS-запись (CNAME) — добавьте её у регистратора.
HTTPS-сертификат от Let's Encrypt выписывается автоматически.

## Что попадает в прод

- `/out/` — весь статический сайт после `npm run build`
- `/public/media/` — фото и видео (всё < 8 МБ суммарно после компрессии)
- Шрифты `next/font` зашиваются в билд (никакого Google Fonts на проде)

## Auto-deploy

`render.yaml` включает PR-preview и автодеплой при push в `main` — это
поведение Render по умолчанию для Blueprint-сервисов. Каждый PR будет
получать свой временный URL для ревью.

## Локальная проверка перед пушем

```powershell
# 1. Собрать статику
npm run build

# 2. Прогнать локально через любой статический сервер
npx serve out
# → http://localhost:3000
```

Если `out/index.html` открывается и всё работает — деплой пройдёт так же.

## Лимиты бесплатного плана Render Static

- **Bandwidth:** 100 ГБ/мес (≈12 700 загрузок hero при 7.9 МБ payload).
- **Build minutes:** 500/мес (одна сборка ≈ 1–2 минуты).
- **Custom domains:** включены.
- **HTTPS:** включён.
- **PR previews:** включены.

## Если что-то сломалось при билде на Render

| Ошибка | Причина | Лечение |
|---|---|---|
| `Module not found: ffmpeg-static` | Остались импорты из скрипта компрессии | Грепнуть проект на `ffmpeg-static` / `sharp` |
| `Image Optimization using the default loader is not compatible with --output: export` | Где-то остался `<Image />` без `unoptimized` | В `next.config.ts` уже `images.unoptimized: true` — проверьте, что не переопределяется |
| `next/font` build fail | Сеть на Render-build упала в момент скачивания шрифтов | Retry — обычно временное |
