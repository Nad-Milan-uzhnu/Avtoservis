'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'

const navLinks = [
  { href: '/', label: 'Головна' },
  { href: '/about', label: 'Про нас' },
  { href: '/services', label: 'Послуги' },
]

export default function Header() {
  const pathname = usePathname()
  const { data: session, status } = useSession()

  return (
    <header className="bg-black text-white py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-xl font-bold text-red-500">
          AvtoServis
        </Link>

        <nav className="flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href)

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition ${
                  isActive
                    ? 'text-red-400'
                    : 'text-white hover:text-gray-300'
                }`}
              >
                {link.label}
              </Link>
            )
          })}

          {/* 🔐 Авторизація */}
          {status === 'loading' ? (
            <span className="text-gray-400">...</span>
          ) : session ? (
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="text-gray-300 hover:text-white"
              >
                {session.user?.name}
<span
  className={`ml-2 rounded px-2 py-0.5 text-xs ${
    (session.user as any)?.role === 'admin'
      ? 'bg-red-600 text-white'
      : 'bg-gray-700 text-white'
  }`}
>
  {(session.user as any)?.role}
</span>
              </Link>

              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="rounded bg-red-600 px-3 py-1 text-sm hover:bg-red-500"
              >
                Вийти
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded bg-red-600 px-4 py-2 hover:bg-red-500"
            >
              Увійти
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}