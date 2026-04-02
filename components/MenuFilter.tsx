"use client";

import { useState } from "react";
import MenuCard from "./MenuCard";

const menuItems = [
  {
    id: 1,
    name: "Комп’ютерна діагностика",
    description: "Перевірка електронних систем автомобіля.",
    price: 500,
    emoji: "💻",
    category: "Діагностика",
    available: true,
  },
  {
    id: 2,
    name: "Ремонт двигуна",
    description: "Капітальний ремонт двигуна.",
    price: 3500,
    emoji: "🔧",
    category: "Ремонт",
    available: true,
  },
  {
    id: 3,
    name: "Заміна масла",
    description: "Швидка заміна масла.",
    price: 550,
    emoji: "🛢️",
    category: "Обслуговування",
    available: true,
  },
  {
    id: 4,
    name: "Ремонт ходової",
    description: "Підвіска і амортизатори.",
    price: 2200,
    emoji: "🚗",
    category: "Ремонт",
    available: false,
  },
];

const categories = ["Всі", ...new Set(menuItems.map((item) => item.category))];

export default function MenuFilter() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Всі");
  const [availableOnly, setAvailableOnly] = useState(false);

  const filteredItems = menuItems.filter((item) => {
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "Всі" || item.category === category;

    const matchAvailable =
      !availableOnly || item.available;

    return matchSearch && matchCategory && matchAvailable;
  });

  return (
    <div>
      {/* 🔍 Пошук */}
      <input
        type="text"
        placeholder="Пошук послуги..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-3 border rounded-lg mb-6"
      />

      {/* 📂 Категорії */}
      <div className="flex gap-2 flex-wrap mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded ${
              category === cat
                ? "bg-red-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ✅ Чекбокс */}
      <label className="flex items-center gap-2 mb-4">
        <input
          type="checkbox"
          checked={availableOnly}
          onChange={(e) => setAvailableOnly(e.target.checked)}
        />
        Тільки в наявності
      </label>

      {/* 📊 Лічильник */}
      <p className="mb-4 text-gray-500">
        Знайдено: {filteredItems.length}
      </p>

      {/* 📦 Картки */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredItems.map((item) => (
          <MenuCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}