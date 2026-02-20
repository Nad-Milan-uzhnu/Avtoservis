
"use client";

import { useState } from "react";
import Image from "next/image";   // ← ОЦЕ ДОДАЙ ТУТ

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      {/* HEADER */}
      <header className="bg-white shadow">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="font-bold text-xl">AvtoServis</div>
          <nav className="flex gap-6 text-sm">
  <a className="hover:text-red-600" href="/about">Про нас</a>
  <a className="hover:text-red-600" href="#services">Послуги</a>
  <a className="hover:text-red-600" href="#advantages">Переваги</a>
  <a className="hover:text-red-600" href="#price">Прайс</a>
  <a className="hover:text-red-600" href="#faq">FAQ</a>
  <a className="hover:text-red-600" href="#contacts">Контакти</a>
</nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative h-[600px] flex items-center justify-center text-white">

  <Image
    src="/logo.jpg"
    alt="Car"
    fill
    className="object-cover"
    priority
  />

  {/* затемнення */}
  <div className="absolute inset-0 bg-black/60"></div>

  <div className="relative z-10 text-center">
    <h1 className="text-5xl font-bold mb-6">
      "AvtoServis"
    </h1>
    <p className="text-xl mb-8">
      Професійний ремонт та обслуговування автомобілів
    </p>
    <a
      href="#contacts"
      className="inline-block bg-red-600 px-6 py-3 rounded-lg text-lg hover:bg-red-700 transition"
    >
      Записатися на сервіс
    </a>
  </div>

</section>

      {/* SERVICES */}
      <section id="services" className="py-16 text-center">
        <h2 className="text-3xl font-bold mb-12">Наші послуги</h2>
        <div className="mx-auto max-w-6xl grid md:grid-cols-3 gap-8 px-4">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Діагностика</h3>
            <p>Комп'ютерна перевірка автомобіля та виявлення несправностей.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Ремонт двигуна</h3>
            <p>Капітальний та поточний ремонт двигунів будь-якої складності.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Заміна масла</h3>
            <p>Швидка заміна масла і технічних рідин.</p>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section id="advantages" className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Чому обирають нас</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl border">
              <h3 className="text-xl font-semibold mb-3">Досвід</h3>
              <p>Майстри з практикою та сучасним обладнанням.</p>
            </div>
            <div className="p-6 rounded-xl border">
              <h3 className="text-xl font-semibold mb-3">Гарантія</h3>
              <p>Даємо гарантію на виконані роботи та запчастини.</p>
            </div>
            <div className="p-6 rounded-xl border">
              <h3 className="text-xl font-semibold mb-3">Швидкість</h3>
              <p>Працюємо оперативно — без зайвих затримок.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* PRICE */}
<section className="py-16 bg-white" id="price">
  <div className="mx-auto max-w-6xl px-4">
    <h2 className="text-3xl font-bold text-center mb-10">Прайс</h2>

    <div className="grid md:grid-cols-3 gap-6">
      <div className="rounded-2xl border p-6 shadow-sm hover:shadow-lg transition">
        <h3 className="text-xl font-semibold mb-2">Діагностика</h3>
        <p className="text-gray-600 mb-6">Комп’ютерна перевірка систем авто</p>
        <div className="text-3xl font-bold">від 500 ₴</div>
      </div>

      <div className="rounded-2xl border p-6 shadow-sm hover:shadow-lg transition">
        <h3 className="text-xl font-semibold mb-2">Заміна масла</h3>
        <p className="text-gray-600 mb-6">Швидко, акуратно, з фільтрами</p>
        <div className="text-3xl font-bold">від 550 ₴</div>
      </div>

      <div className="rounded-2xl border p-6 shadow-sm hover:shadow-lg transition">
        <h3 className="text-xl font-semibold mb-2">Ремонт ходової</h3>
        <p className="text-gray-600 mb-6">Амортизатори, сайлентблоки, підвіска</p>
        <div className="text-3xl font-bold">від 900 ₴</div>
      </div>
    </div>
  </div>
</section>

      {/* CONTACTS */}
      <section id="contacts" className="py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold mb-6">Контакти</h2>
          <p className="mb-8">
            Телефон: <span className="font-semibold">+380 (66) 660-00-06</span> •
            Адреса: <span className="font-semibold">м. Ужгород, вул. Собранецька 228</span>
          </p>

          <div className="bg-white p-6 rounded-xl shadow-lg text-left">
            <h3 className="text-xl font-semibold mb-4">Швидкий запис</h3>
            <form className="grid gap-4">
              <input
                className="border rounded-lg px-4 py-3"
                placeholder="Ваше ім'я"
              />
              <input
                className="border rounded-lg px-4 py-3"
                placeholder="Телефон"
              />
              <textarea
                className="border rounded-lg px-4 py-3"
                placeholder="Що потрібно зробити?"
                rows={4}
              />
            <button
  type="submit"
  className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
>
  Надіслати
</button>
              <p className="text-xs text-gray-500">
                Перетелефонуємо в найближчий час
              </p>
            </form>
          </div>
        </div>
      </section>

{/* SCHEDULE */}
<section className="py-16 bg-white" id="schedule">
  <div className="mx-auto max-w-4xl px-4 text-center">
    <h2 className="text-3xl font-bold mb-8">Графік роботи</h2>

    <div className="bg-gray-100 rounded-2xl p-6 shadow space-y-2">

      <div className="flex justify-between py-2 border-b">
        <span>Понеділок</span>
        <span className="font-semibold">09:00 – 19:00</span>
      </div>

      <div className="flex justify-between py-2 border-b">
        <span>Вівторок</span>
        <span className="font-semibold">09:00 – 19:00</span>
      </div>

      <div className="flex justify-between py-2 border-b">
        <span>Середа</span>
        <span className="font-semibold">09:00 – 19:00</span>
      </div>

      <div className="flex justify-between py-2 border-b">
        <span>Четвер</span>
        <span className="font-semibold">09:00 – 19:00</span>
      </div>

      <div className="flex justify-between py-2 border-b">
        <span>П’ятниця</span>
        <span className="font-semibold">09:00 – 19:00</span>
      </div>

      <div className="flex justify-between py-2 border-b">
        <span>Субота</span>
        <span className="font-semibold text-green-700">10:00 – 17:00</span>
      </div>

      <div className="flex justify-between py-2">
        <span>Неділя</span>
        <span className="font-semibold text-red-600">Вихідний</span>
      </div>

    </div>
  </div>
</section>

      {/* REVIEWS */}
<section className="py-16 bg-gray-200 text-center" id="reviews">
  <h2 className="text-3xl font-bold mb-12">Відгуки клієнтів</h2>

  <div className="mx-auto max-w-6xl grid md:grid-cols-3 gap-8 px-4">
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
      <p className="mb-4 text-gray-700">"Дуже швидко і якісно!"</p>
      <span className="font-semibold">Олег</span>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
      <p className="mb-4 text-gray-700">"Кращий сервіс, рекомендую."</p>
      <span className="font-semibold">Ірина</span>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
      <p className="mb-4 text-gray-700">"Все пояснили, ціни адекватні."</p>
      <span className="font-semibold">Андрій</span>
    </div>
  </div>
</section>

{/* FAQ */}
<section className="py-16 bg-gray-100" id="faq">
  <div className="mx-auto max-w-4xl px-4">
    <h2 className="text-3xl font-bold text-center mb-10">FAQ</h2>

    <div className="space-y-4">
      <details className="bg-white rounded-2xl p-5 shadow-sm">
        <summary className="cursor-pointer font-semibold">
          Скільки часу займає діагностика?
        </summary>
        <p className="mt-3 text-gray-600">Зазвичай 20–40 хвилин, залежно від авто.</p>
      </details>

      <details className="bg-white rounded-2xl p-5 shadow-sm">
        <summary className="cursor-pointer font-semibold">
          Чи даєте гарантію на роботи?
        </summary>
        <p className="mt-3 text-gray-600">Так, на основні роботи та встановлені запчастини.</p>
      </details>

      <details className="bg-white rounded-2xl p-5 shadow-sm">
        <summary className="cursor-pointer font-semibold">
          Можна записатися онлайн?
        </summary>
        <p className="mt-3 text-gray-600">Так, через форму “Швидкий запис” на сайті.</p>
      </details>
    </div>
  </div>
</section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-6 text-center">
        <p>© {new Date().getFullYear()} AvtoServis. Твоя машина в професійних руках.</p>
      </footer>
    </main>
  );
}