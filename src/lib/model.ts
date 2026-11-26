import { z } from 'zod'

export const sections = {
  news: 'News', reviews: 'Reviews', deals: 'Deals', compare: 'Compare',
  discover: 'Discover', guides: 'Buying guides', products: 'Products',
  categories: 'Categories', stores: 'Stores', videos: 'Videos',
} as const
export type Section = keyof typeof sections
export const sourceSchema = z.object({ title: z.string(), url: z.url({ protocol: /^https$/ }) })
export type SourceReference = z.infer<typeof sourceSchema>
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
export const mediaSchema = z.enum(['chip','fold','audio','laptop','watch','desk'])
export const entrySchema = z.object({
  id: z.string(), section: z.enum(Object.keys(sections) as [Section, ...Section[]]), slug,
  title: z.string().min(3), summary: z.string().min(10), category: z.string(), tags: z.array(z.string()),
  image: mediaSchema.optional(), language: z.enum(['en','hi','ml']), author: z.string(),
  date: z.iso.date(), updated: z.iso.date(), demo: z.boolean(), aiAssisted: z.boolean(),
  status: z.enum(['draft','validation','editorial-review','approved','published','archived']),
  verification: z.enum(['illustrative','verified','unverified']), license: z.string(),
  body: z.array(z.tuple([z.string(), z.string()])).default([]), sources: z.array(sourceSchema).default([]),
  links: z.array(z.string()).default([]), brand: z.string().optional(), price: z.number().nonnegative().optional(),
  referencePrice: z.number().positive().optional(), currency: z.enum(['INR','USD','EUR']).default('INR'),
  score: z.number().min(0).max(100).optional(), specifications: z.record(z.string(),z.string()).optional(),
  criteria: z.array(z.object({ name: z.string(), weight: z.number().positive(), score: z.number().min(0).max(100) })).optional(),
  store: z.string().optional(), seo: z.object({ title: z.string(), description: z.string() }).optional(),
})
export type Entry = z.infer<typeof entrySchema>
export type Media = z.infer<typeof mediaSchema>
export type Article = Entry
export type Product = Entry
export type ProductReview = Entry
export type Deal = Entry
export type ProductComparison = Entry
export type Collection = Entry
export type Category = Entry
export type Store = Entry
export type BuyingGuide = Entry
export type Video = Entry
export type Author = { name: string; bio?: string }
export type ProductSpecification = { name: string; value: string | null }
export type ReviewScore = NonNullable<Entry['criteria']>[number]
export type ReviewMethodology = { category: string; criteria: Pick<ReviewScore,'name'|'weight'>[] }
export type PriceHistory = { observedOn: string; price: number; currency: Entry['currency']; source: SourceReference }
export type MediaAsset = { id: Media; path: string; alt: string; creator: string; license: string; aiGenerated: boolean }
export type CommunityReview = { id: string; product: string; demo: true; rating: number; text: string }
export type AffiliateLink = { destination: string; disclosure: string; partner: string }
export type ContentDisclosure = { type: 'ai'|'affiliate'|'sponsored'|'demo'; text: string }
export type ContentCorrection = { date: string; explanation: string }
export const href = (entry: Pick<Entry,'section'|'slug'>) => '/' + entry.section + '/' + entry.slug + '/'
export const money = (price: number, currency: Entry['currency'] = 'INR') => new Intl.NumberFormat('en-IN',{ style:'currency',currency,maximumFractionDigits:0 }).format(price)
export const score = (criteria: ReviewScore[]) => Math.round(criteria.reduce((total, item) => total + item.score * item.weight, 0) / criteria.reduce((total, item) => total + item.weight, 0))
