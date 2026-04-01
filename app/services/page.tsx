"use client";

import { useState } from "react";
import ServiceCard from "../../components/ServiceCard";

const services = [
  {
    title: "Комп’ютерна діагностика",
    description: "Перевірка електронних систем автомобіля.",
    category: "Діагностика",
  },
  {
    title: "Ремонт двигуна",
    description: "Капітальний та поточний ремонт двигуна.",
    category: "Ремонт",
  },
  {
    title: "Заміна масла",
    description: "Швидка заміна масла та технічних рідин.",
    category: "Обслуговування",
  },
  {
    title: "Ремонт ходової",
    description: "Підвіска, амортизатори, сайлентблоки.",
    category: "Ремонт",
  },
  {
    title: "Заміна фільтрів",
    description: "Повітряний, салонний, паливний фільтри.",
    category: "Обслуговування",
  },
  {
    title: "Діагностика гальмівної системи",
    description: "Перевірка гальм та їх елементів.",
    category: "Діагностика",
  },
];

export default function ServicesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Усі");

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "Усі" || service.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="bg-gray-100 text-gray-900 min-h-screen py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-4xl font-bold mb-8 text-center">Наші послуги</h1>

        <div className="bg-white p-6 rounded-2xl shadow mb-10 grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Пошук послуги..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <option>Усі</option>
            <option>Діагностика</option>
            <option>Ремонт</option>
            <option>Обслуговування</option>
          </select>
        </div>

        <p className="mb-4 text-gray-600">
          Знайдено:{" "}
          <span className="font-semibold">{filteredServices.length}</span>
        </p>

        {filteredServices.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        ) : (
          <div className="text-center mt-10">
            <p className="text-2xl font-semibold text-gray-700">
              😕 Нічого не знайдено
            </p>
            <p className="text-gray-500 mt-2">
              Спробуйте інший запит або змініть фільтр
            </p>
          </div>
        )}
      </div>
    </main>
  );
}