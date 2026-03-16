# 📤 Инструкция по деплою на Vercel

## Шаг 1: Создайте репозиторий на GitHub

1. Откройте https://github.com/new
2. Введите имя репозитория: `urbanfit` (или `urbafit-mvp`)
3. Выберите **Public** или **Private**
4. **НЕ нажимайте** "Initialize this repository with a README"
5. Нажмите **Create repository**

## Шаг 2: Запушьте код на GitHub

Выполните команды в терминале (из папки `fitoutdoor`):

```bash
cd "c:\Users\user\Desktop\спорт\fitoutdoor"

# Замените YOUR_USERNAME на ваш логин GitHub
git remote add origin https://github.com/YOUR_USERNAME/urbanfit.git

# Запушьте код
git push -u origin main
```

Если используете SSH:
```bash
git remote add origin git@github.com:YOUR_USERNAME/urbanfit.git
git push -u origin main
```

## Шаг 3: Подключите Vercel

### Вариант A: Через кнопку Deploy (рекомендуется)

1. Откройте: https://vercel.com/new
2. Нажмите **Continue with GitHub**
3. Найдите репозиторий `urbanfit`
4. Нажмите **Import**
5. Оставьте настройки по умолчанию:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Нажмите **Deploy**

### Вариант B: Через Vercel CLI

```bash
# Установите Vercel CLI (если нет)
npm i -g vercel

# Войдите в Vercel
vercel login

# Задеплойте
vercel

# Продакшен деплой
vercel --prod
```

### Вариант C: Через веб-интерфейс Vercel

1. Откройте https://vercel.com/dashboard
2. Нажмите **Add New...** → **Project**
3. Выберите **Import Git Repository**
4. Найдите `urbanfit`
5. Нажмите **Import**
6. Нажмите **Deploy**

## Шаг 4: Готово! 🎉

Vercel автоматически:
- Установит зависимости (`npm install`)
- Соберёт проект (`npm run build`)
- Задеплоит на CDN

Вы получите URL вида: `https://urbanfit-xyz.vercel.app`

## 🔧 Настройки (опционально)

### Кастомный домен

1. Откройте проект в Vercel Dashboard
2. Settings → Domains
3. Добавьте ваш домен
4. Настройте DNS записи

### Переменные окружения

Если нужны API ключи:
1. Settings → Environment Variables
2. Добавьте переменные
3. Redeploy проект

### Авто-деплой

Vercel автоматически деплоит при каждом пуше в `main` ветку.

## 📱 Мобильная версия

Приложение адаптировано под мобильные устройства. Откройте на телефоне:
- https://urbanfit-xyz.vercel.app

## 🐛 Если что-то пошло не так

### Ошибка сборки

```bash
# Проверьте локально
npm run build

# Если есть ошибки — исправьте и запушьте снова
```

### Ошибка деплоя

1. Откройте Vercel Dashboard
2. Выберите проект
3. Вкладка **Deployments**
4. Нажмите на failed deployment
5. Посмотрите логи ошибок

### Перезапуск деплоя

1. Vercel Dashboard → проект
2. Вкладка **Deployments**
3. Три точки → **Redeploy**

## 📞 Поддержка

- Vercel Docs: https://vercel.com/docs
- Vercel Discord: https://vercel.com/discord

---

**UrbanFit Team** © 2026
