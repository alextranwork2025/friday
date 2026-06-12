export type BlogPost = {
  title: string
  slug: string
  excerpt: string
  coverImage?: string
  category: string
  tags: string[]
  publishedAt: string
  featured: boolean
  readingTime: string
  seoTitle: string
  seoDescription: string
}
