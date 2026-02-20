export const metadata = {
  title: "Про нас",
  description: "AvtoServis — автосервіс в Ужгороді. Послуги, приклади робіт, гарантія та контакти.",
};

const works = [
  {
    title: "Заміна масла та фільтрів",
    desc: "Швидка заміна, підбір масла під авто, перевірка рівнів та стану рідин.",
    time: "30–60 хв",
  },
  {
    title: "Комп’ютерна діагностика",
    desc: "Зчитування помилок, перевірка датчиків, тест систем, рекомендації по ремонту.",
    time: "20–40 хв",
  },
  {
    title: "Ремонт ходової",
    desc: "Амортизатори, сайлентблоки, шарові, підшипники, гальмівні механізми.",
    time: "1–4 год",
  },
  {
    title: "Ремонт двигуна",
    desc: "Виявлення причин, заміна прокладок, ременів/ланцюгів, налаштування та тест.",
    time: "від 1 дня",
  },
  {
    title: "Гальмівна система",
    desc: "Заміна колодок/дисків, прокачка, перевірка супортів та шлангів.",
    time: "1–2 год",
  },
  {
    title: "Підготовка до техогляду",
    desc: "Перевірка світла, підвіски, гальм, рідин та рекомендації для проходження.",
    time: "1–2 год",
  },
];

const portfolio = [
  {
    title: "Ремонт ходової",
    result: "Заміна елементів підвіски, усунення стуку та люфтів",
    img: "/hodovka.jpg",
  },
  {
    title: "Заміна масла та фільтрів",
    result: "Повна заміна масла та всіх необхідних фільтрів",
    img: "/maslafiltra.jpg",
  },
  {
    title: "Комп’ютерна діагностика",
    result: "Виявлення та усунення помилок електронних систем",
    img: "/komp.jpg",
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      {/* HERO */}
      <section className="bg-white border-b">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-5">
                Про нас — AvtoServis
              </h1>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Ми — автосервіс в <span className="font-semibold">м. Ужгород</span>.
                Робимо діагностику та ремонт, пояснюємо клієнту проблему простими словами,
                підбираємо запчастини та даємо гарантію на роботи.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-gray-100 border text-sm">
                  Гарантія на роботи
                </span>
                <span className="px-4 py-2 rounded-full bg-gray-100 border text-sm">
                  Сучасна діагностика
                </span>
                <span className="px-4 py-2 rounded-full bg-gray-100 border text-sm">
                  Чесні ціни
                </span>
              </div>

              <div className="mt-8 flex gap-4">
                <a
                  href="/#contacts"
                  className="bg-red-600 text-white px-6 py-3 rounded-xl shadow hover:bg-red-700 hover:scale-105 transition duration-300"
                >
                  Записатися на сервіс
                </a>
                <a
                  href="/"
                  className="px-6 py-3 rounded-xl border bg-white hover:bg-gray-50 transition"
                >
                  На головну
                </a>
              </div>
            </div>

            {/* INFO CARDS */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
                <div className="text-2xl font-bold">10+ років</div>
                <div className="text-gray-600">досвіду</div>
              </div>
              <div className="bg-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
                <div className="text-2xl font-bold">500+</div>
                <div className="text-gray-600">виконаних робіт</div>
              </div>
              <div className="bg-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
                <div className="text-2xl font-bold">1 день</div>
                <div className="text-gray-600">для багатьох ремонтів</div>
              </div>
              <div className="bg-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
                <div className="text-2xl font-bold">Гарантія</div>
                <div className="text-gray-600">на основні роботи</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Чому обирають нас</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">Прозорість</h3>
              <p className="text-gray-700">
                Пояснюємо, що робимо і чому. Погоджуємо роботи та бюджет до початку.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">Якість</h3>
              <p className="text-gray-700">
                Використовуємо перевірені запчастини та сучасні інструменти.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">Гарантія</h3>
              <p className="text-gray-700">
                Даємо гарантію на виконані роботи та встановлені запчастини.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WORKS LIST */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-10">
            Які роботи виконуємо
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {works.map((w) => (
              <div
                key={w.title}
                className="rounded-2xl border p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >
                <h3 className="text-xl font-semibold mb-2">{w.title}</h3>
                <p className="text-gray-700 mb-4">{w.desc}</p>
                <div className="text-sm text-gray-600">
                  ⏱ Орієнтовний час: <span className="font-semibold">{w.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="py-16 bg-gray-100">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Готові роботи</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {portfolio.map((p) => (
              <div
                key={p.title}
                className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                  <p className="text-gray-700">{p.result}</p>
                </div>
              </div>
            ))}
          </div>

    
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Гарантія та сервіс</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border p-6">
              <h3 className="text-xl font-semibold mb-3">Гарантія</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Гарантія на виконані роботи (за домовленістю по типу робіт).</li>
                <li>Контроль якості після ремонту.</li>
                <li>Повторна перевірка, якщо потрібно.</li>
              </ul>
            </div>

            <div className="rounded-2xl border p-6">
              <h3 className="text-xl font-semibold mb-3">Як ми працюємо</h3>
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                <li>Приймаємо авто та робимо первинну перевірку.</li>
                <li>Проводимо діагностику й узгоджуємо роботи та вартість.</li>
                <li>Виконуємо ремонт та тестуємо результат.</li>
                <li>Видаємо авто та даємо рекомендації.</li>
              </ol>
            </div>
          </div>

          <div className="text-center mt-10">
            <a
              href="/#contacts"
              className="inline-block bg-red-600 text-white px-8 py-3 rounded-xl shadow hover:bg-red-700 hover:scale-105 transition duration-300"
            >
              Записатися на сервіс
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER-LIKE NOTE */}
      <section className="py-10 text-center text-sm text-gray-600">
        <p>
          AvtoServis • м. Ужгород • вул. Собранецька 228 • +380 (66) 660-00-06
        </p>
      </section>
    </main>
  );
}