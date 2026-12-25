## Публикация

Приложение размещено на Vercel с использованием
Git-интеграции с репозиторием GitHub.

Для воспроизведения публикации необходимо импортировать
репозиторий в Vercel и указать параметры сборки:

| Параметр | Значение |
|---|---|
| Framework | Vite |
| Node.js | 24.x |
| Install Command | npm ci |
| Build Command | npm run build |
| Output Directory | dist |
| Production Branch | main |

Переменные окружения не требуются.