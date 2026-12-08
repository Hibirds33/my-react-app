# 🎬 Cinema — поиск фильмов

SPA для поиска фильмов с детальной информацией. React + TypeScript + React Router.

🔗 [Живое демо](https://cinemareact-alexandr322.mia0.amvera.tech/)

![страница поиска](./screanShots/скрин.png)
![карточка фильма](./screanShots/movieDatails.png)

## ✨ Функционал

- 🔍 Поиск фильмов по названию (OMDB API)
- 📄 Страница с деталями: постер, описание, актёры, режиссёр, рейтинг
- 🧭 Роутинг без перезагрузки (SPA)
- ⚠️ Обработка ошибок: «не найдено», «ошибка сети», «нет постера»

## 🛠 Стек

- **React 19** — UIs
- **TypeScript** — типизация
- **React Router v7** — роутинг
- **Vite** — сборка
- **OMDB API** — данные о фильмах

## 🚀 Запуск локально

```bash
# 1. Клонировать
git clone https://github.com/ТВОЙ_НИК/cinema.git
cd cinema

# 2. Установить зависимости
npm install

# 3. Добавить API-ключ (получить на https://www.omdbapi.com/apikey.aspx)
echo "VITE_API_KEY=твой_ключ" > .env

# 4. Запустить
npm run dev
