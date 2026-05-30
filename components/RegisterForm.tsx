'use client'

import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import { registerFormSchema } from '@/lib/validations/auth'
import FormField from '@/components/forms/FormField'

type RegisterFormData = {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export default function RegisterForm() {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  async function onSubmit(data: RegisterFormData) {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
        }),
      })

      const body = await res.json().catch(() => ({}))

      if (res.status === 409) {
        setError('email', {
          type: 'server',
          message: body.error || 'Email вже існує',
        })
        toast.error('Email вже зайнятий')
        return
      }

      if (!res.ok) {
        toast.error(body.error || 'Помилка реєстрації')
        return
      }

      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        toast.warning('Реєстрація успішна, але не вдалося увійти')
        router.push('/login')
        return
      }

      toast.success('Реєстрація успішна!')
      router.push('/dashboard')
      router.refresh()
    } catch {
      toast.error('Щось пішло не так')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-black">
          Реєстрація
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormField label="Ім’я" error={errors.name?.message}>
            <input
              type="text"
              placeholder="Ім’я"
              {...register('name')}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black placeholder-gray-500 outline-none focus:border-black"
            />
          </FormField>

          <FormField label="Email" error={errors.email?.message}>
            <input
              type="email"
              placeholder="Email"
              {...register('email')}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black placeholder-gray-500 outline-none focus:border-black"
            />
          </FormField>

          <FormField label="Пароль" error={errors.password?.message}>
            <input
              type="password"
              placeholder="Пароль"
              {...register('password')}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black placeholder-gray-500 outline-none focus:border-black"
            />
          </FormField>

          <FormField
            label="Підтвердження пароля"
            error={errors.confirmPassword?.message}
          >
            <input
              type="password"
              placeholder="Підтвердження пароля"
              {...register('confirmPassword')}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black placeholder-gray-500 outline-none focus:border-black"
            />
          </FormField>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-black py-3 font-medium text-white hover:bg-gray-800 disabled:opacity-50"
          >
            {isSubmitting ? 'Реєстрація...' : 'Зареєструватися'}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-700">
          Вже маєте акаунт?{' '}
          <Link
            href="/login"
            className="font-medium text-blue-600 hover:underline"
          >
            Увійти
          </Link>
        </p>
      </div>
    </div>
  )
}