import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-4 flex justify-between items-center">
        <Link
          href="/"
          className="text-xl font-bold text-red-600 hover:text-red-700 transition"
        >
          AvtoServis
        </Link>

        <nav>
          <ul className="flex gap-6 text-sm font-medium">
            <li>
              <Link href="/" className="hover:text-red-600 transition">
                Головна
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-red-600 transition">
                Про нас
              </Link>
            </li>
            <li>
              <Link href="/#services" className="hover:text-red-600 transition">
                Послуги
              </Link>
            </li>
            <li>
              <Link href="/#contacts" className="hover:text-red-600 transition">
                Контакти
              </Link>
            </li>
            <li>
            <Link href="/services" className="hover:text-red-600 transition">
                Послуги
                </Link>
            </li>
            <li>
                <Link href="/menu" className="hover:text-red-600 transition">
    Меню
                    </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}