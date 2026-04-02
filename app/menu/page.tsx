import MenuFilter from "../../components/MenuFilter";

export default function MenuPage() {
  return (
    <div>
      <section className="bg-gradient-to-r from-red-800 to-red-600 text-white py-12">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Наші послуги</h1>
          <p className="text-lg opacity-90">
            Знайдіть потрібну послугу для вашого авто
          </p>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <MenuFilter />
        </div>
      </section>
    </div>
  );
}