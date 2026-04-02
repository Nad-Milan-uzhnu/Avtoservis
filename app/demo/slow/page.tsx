type Post = {
  id: number
  title: string
  body: string
}

const posts: Post[] = [
  {
    id: 1,
    title: 'Діагностика двигуна',
    body: 'Комплексна перевірка роботи двигуна та пошук несправностей.',
  },
  {
    id: 2,
    title: 'Заміна мастила',
    body: 'Швидка заміна мастила та фільтрів з перевіркою рівнів рідин.',
  },
  {
    id: 3,
    title: 'Ремонт ходової',
    body: 'Огляд і ремонт підвіски, амортизаторів та рульового керування.',
  },
  {
    id: 4,
    title: 'Комп’ютерна діагностика',
    body: 'Зчитування помилок і перевірка електронних систем автомобіля.',
  },
  {
    id: 5,
    title: 'Обслуговування гальм',
    body: 'Перевірка колодок, дисків і гальмівної рідини.',
  },
  {
    id: 6,
    title: 'Підготовка до сезону',
    body: 'Перевірка авто перед зимою або літом для безпечної експлуатації.',
  },
]

export default async function SlowPage() {
  await new Promise((resolve) => setTimeout(resolve, 3000))

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-4xl font-bold">Повільна сторінка (3 сек)</h1>

      <div className="mb-6 rounded bg-yellow-50 p-4">
        <p className="text-yellow-800">
          Ця сторінка завантажується 3 секунди
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <article key={post.id} className="rounded-lg bg-white p-6 shadow">
            <h2 className="mb-2 text-xl font-bold">{post.title}</h2>
            <p className="text-gray-600">{post.body}</p>
          </article>
        ))}
      </div>
    </div>
  )
}