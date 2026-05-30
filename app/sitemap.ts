import dbConnect from '@/lib/db'
import Service from '@/lib/models/Service'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export default async function sitemap() {
  const staticRoutes = [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${siteUrl}/login`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: `${siteUrl}/register`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
  ]

  let dynamicRoutes: {
    url: string
    lastModified: Date
    changeFrequency: 'weekly'
    priority: number
  }[] = []

  try {
    await dbConnect()

    const services = await Service.find({ available: true })
      .select('_id updatedAt')
      .lean()

    dynamicRoutes = services.map((service: any) => ({
      url: `${siteUrl}/services/${service._id}`,
      lastModified: service.updatedAt || new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    }))
  } catch {
    dynamicRoutes = []
  }

  return [...staticRoutes, ...dynamicRoutes]
}