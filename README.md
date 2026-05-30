# AvtoServis

Сучасний вебзастосунок для керування автосервісом. Проєкт дозволяє керувати послугами, замовленнями та користувачами через зручний інтерфейс з авторизацією та розмежуванням доступу.

> **Демо:** буде додано після деплою на Vercel

## Можливості

* 🔐 Реєстрація та авторизація через NextAuth
* 👥 Ролі користувачів (admin, user)
* 🛠 CRUD послуг автосервісу
* 📋 CRUD замовлень
* ✅ Валідація форм через React Hook Form + Zod
* 🔔 Toast-повідомлення через Sonner
* 🛡 Захист маршрутів та Security Headers
* 📈 Dashboard зі статистикою
* 🌐 SEO-ready (Metadata, OpenGraph, Sitemap, Robots)

## Технології

* Next.js 15/16 (App Router)
* React
* TypeScript
* Tailwind CSS
* MongoDB Atlas
* Mongoose
* NextAuth.js
* React Hook Form
* Zod
* Sonner

## Локальний запуск

```bash
git clone https://github.com/YOUR_USERNAME/Avtoservis.git
cd Avtoservis
npm install
cp .env.local.example .env.local
npm run dev
```

## Змінні середовища

| Змінна               | Опис                         |
| -------------------- | ---------------------------- |
| MONGODB_URI          | Підключення до MongoDB Atlas |
| NEXTAUTH_SECRET      | Секрет NextAuth              |
| NEXTAUTH_URL         | URL застосунку               |
| NEXT_PUBLIC_SITE_URL | URL сайту для SEO            |

## Автор

Павло Тушкин
