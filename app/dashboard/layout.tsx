"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Огляд" },
  { href: "/dashboard/services", label: "Послуги" },
  { href: "/dashboard/appointments", label: "Записи" },
  { href: "/dashboard/users", label: "Користувачі" },
];
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex min-h-[calc(100vh-120px)]">
      <aside
        className={`bg-gray-900 text-white transition-all duration-300 ${
          open ? "w-64 p-6" : "w-16 p-2"
        }`}
      >
        <button
          onClick={() => setOpen(!open)}
          className="w-full text-center text-gray-300 hover:text-white transition mb-4 cursor-pointer"
          title={open ? "Згорнути меню" : "Розгорнути меню"}
        >
          {open ? "◀ Згорнути" : "▶ Меню"}
        </button>

        {open && (
          <>
            <h2 className="text-xl font-bold mb-6">Dashboard</h2>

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
          </>
        )}
      </aside>

      <main className="flex-1 bg-gray-100 p-8">{children}</main>
    </div>
  );
}