import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Огляд" },
  { href: "/dashboard/services", label: "Послуги" },
  { href: "/dashboard/appointments", label: "Записи" },
];

export default function DashboardNav() {
  return (
    <nav className="bg-gray-900 p-4">
      <ul className="flex gap-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-white hover:text-yellow-400 transition"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}