# 🏋️ UrbanFit — Платформа для персональных тренировок на открытых площадках

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/urbanfit)

**MVP Прототип** — интеллектуальная цифровая платформа для клиентов и тренеров уличного спорта с ИИ-подбором локаций и безопасной оплатой.

---

## 🌐 Демо

**Vercel:** [urbanfit.vercel.app](https://urbanfit.vercel.app) *(после деплоя)*

---

## 🚀 Быстрый старт

### Локальная разработка

```bash
# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр сборки
npm run preview
```

---

## 📦 Стек технологий

- **Frontend:** React 18 + Vite
- **Карты:** Leaflet + React-Leaflet
- **Иконки:** Lucide React
- **Даты:** date-fns
- **Хостинг:** Vercel

---

## ✨ Возможности

- 🤖 **ИИ-подбор** — рекомендации тренеров и локаций
- 📍 **Интерактивная карта** — 10+ площадок Москвы
- 💬 **Чат с тренером** — авто-ответы, статусы
- 📅 **Бронирование** — календарь, слоты, напоминания
- 💳 **Эскроу-оплата** — 50% предоплата, гарантии
- 🌗 **Тёмная тема** — переключатель
- 📊 **Прогресс** — дневник, статистика, цели

---

## 📱 Скриншоты

### Главная с ИИ-рекомендациями
![Home](screenshots/home.png)

### Каталог тренеров
![Trainers](screenshots/trainers.png)

### Карта площадок
![Map](screenshots/map.png)

### Чат с тренером
![Chat](screenshots/chat.png)

---

## 🗂️ Структура проекта

```
fitoutdoor/
├── src/
│   ├── components/      # Переиспользуемые компоненты
│   ├── pages/           # Страницы приложения
│   ├── context/         # Глобальное состояние
│   ├── data/            # Тестовые данные
│   ├── styles/          # CSS стили
│   └── App.jsx          # Корневой компонент
├── public/              # Статические файлы
├── index.html           # HTML шаблон
├── package.json         # Зависимости
├── vite.config.js       # Конфигурация Vite
└── vercel.json          # Конфигурация Vercel
```

---

## 🚀 Деплой на Vercel

### Вариант 1: Кнопка Deploy (рекомендуется)

1. Нажмите кнопку **Deploy with Vercel** выше
2. Авторизуйтесь в GitHub
3. Выберите репозиторий
4. Vercel автоматически настроит сборку
5. Готово! 🎉

### Вариант 2: Vercel CLI

```bash
# Установка Vercel CLI
npm i -g vercel

# Деплой
vercel

# Продакшен деплой
vercel --prod
```

### Вариант 3: Через веб-интерфейс

1. Залейте код на GitHub
2. Откройте [vercel.com](https://vercel.com)
3. Import Project → выберите репозиторий
4. Framework Preset: **Vite**
5. Deploy!

---

## 📊 Данные

Проект включает тестовые данные:
- **8 тренеров** с сертификатами и отзывами
- **10 площадок** Москвы с координатами
- **Прогресс клиента** за 2 месяца
- **Статистика тренера**

Файл: `src/data/mockData.js`

---

## 🎯 Roadmap

- [ ] Интеграция с Яндекс.Погода API
- [ ] Реальный бэкенд (FastAPI + PostgreSQL)
- [ ] SMS-аутентификация
- [ ] Платежи (ЮMoney/Сбербанк)
- [ ] Мобильное приложение (React Native)
- [ ] Push-уведомления
- [ ] 5000+ площадок в городах-миллионниках

---

## 👥 Команда

- **Product Manager**
- **UX/UI Designer**
- **Full-stack Developer**

---

## 📄 Документация

Полная документация: [ПРОЕКТНАЯ_ДОКУМЕНТАЦИЯ.md](../ПРОЕКТНАЯ_ДОКУМЕНТАЦИЯ.md)

---

## 📝 Лицензия

MIT © 2026 UrbanFit Team

---

## 🔗 Ссылки

- [Vercel](https://vercel.com)
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Leaflet](https://leafletjs.com)
