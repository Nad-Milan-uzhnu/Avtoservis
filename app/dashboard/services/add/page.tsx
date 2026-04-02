"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AddServicePage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    duration: "",
    description: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    console.log("Нова послуга:", formData);

    router.push("/dashboard/services");
  }

  return (
    <div className="max-w-3xl bg-white rounded-2xl shadow-md p-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">
        Додати послугу
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Назва послуги
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Введіть назву послуги"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label
            htmlFor="price"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Ціна
          </label>
          <input
            id="price"
            type="number"
            name="price"
            placeholder="Введіть ціну"
            value={formData.price}
            onChange={handleChange}
            className="w-full border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label
            htmlFor="duration"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Тривалість
          </label>
          <input
            id="duration"
            type="text"
            name="duration"
            placeholder="Наприклад: 30 хв"
            value={formData.duration}
            onChange={handleChange}
            className="w-full border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Опис
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Введіть опис послуги"
            value={formData.description}
            onChange={handleChange}
            rows={5}
            className="w-full border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          Зберегти
        </button>
      </form>
    </div>
  );
}