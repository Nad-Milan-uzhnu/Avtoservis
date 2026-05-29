"use client";

import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Огляд" },
  { href: "/dashboard/services", label: "Послуги" },
  { href: "/dashboard/appointments", label: "Записи" },
  { href: '/dashboard/users', label: 'Користувачі' },
];

export default function DashboardNav() {
  return (
    <nav>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block rounded px-3 py-2 text-white hover:bg-gray-800 transition"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}