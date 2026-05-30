'use client'

import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { loginSchema } from '../lib/validations/auth'
import FormField from '@/components/forms/FormField'

type LoginFormData = {
  email: string
  password: string
}

export default function LoginForm() {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  async function onSubmit(data: LoginFormData) {
    const result = await signIn('credentials', {
      email: data.email,
      password: data.password,
      redirect: false,
    })

    if (result?.error) {
      setError('password', {
        type: 'server',
        message: 'Невірний email або пароль',
      })
      toast.error('Не вдалося увійти')
      return
    }

    toast.success('Вхід виконано')
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="mx-auto mt-10 max-w-md">
      <div className="rounded-lg bg-white p-8 shadow text-black">
        <h1 className="mb-6 text-center text-2xl font-bold">Вхід</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormField label="Email" error={errors.email?.message}>
            <input
              type="email"
              placeholder="Email"
              {...register('email')}
              className="w-full rounded border px-4 py-2"
            />
          </FormField>

          <FormField label="Пароль" error={errors.password?.message}>
            <input
              type="password"
              placeholder="Пароль"
              {...register('password')}
              className="w-full rounded border px-4 py-2 text-black"
            />
          </FormField>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded bg-black py-2 text-white disabled:opacity-50"
          >
            {isSubmitting ? 'Вхід...' : 'Увійти'}
          </button>
        </form>

        <p className="mt-4 text-center">
          Немає акаунту?{' '}
          <Link href="/register" className="text-blue-600">
            Зареєструватися
          </Link>
        </p>
      </div>
    </div>
  )
}