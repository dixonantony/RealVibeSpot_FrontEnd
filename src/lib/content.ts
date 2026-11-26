import { sample } from '../content/demo'
import production from '../content/published.json'
import { entrySchema, href, type Entry, type Section } from './model'
import { demo } from './config'

const source = demo ? sample : production
export const entries = source.map(item=>entrySchema.parse(item)).filter(item=>
 demo ? item.demo && item.status==='approved' : !item.demo && item.status==='published' && item.verification==='verified')
const byPath = new Map(entries.map(entry=>[href(entry),entry]))
if (byPath.size !== entries.length) throw new Error('Duplicate content route')
for (const entry of entries) for (const link of entry.links) if (!byPath.has(link)) throw new Error('Unknown content link: '+link)
export const list = (section: Section) => entries.filter(entry=>entry.section===section)
export const find = (section: string, slug: string) => byPath.get('/'+section+'/'+slug+'/')
export const related = (entry: Entry) => entry.links.flatMap(link=>byPath.get(link) ?? [])
export const repository = (section: Section) => ({ list: (): readonly Entry[] => list(section), get: (slug: string)=>find(section,slug) })
export const NewsRepository = repository('news')
export const ProductRepository = repository('products')
export const ReviewRepository = repository('reviews')
export const DealRepository = repository('deals')
export const ComparisonRepository = repository('compare')
export const CollectionRepository = repository('discover')
export const CategoryRepository = repository('categories')
export const MediaRepository = repository('videos')
export const searchIndex = () => entries.filter(e=>!['categories','stores','videos','compare'].includes(e.section)).map(({title,summary,category,section,slug,image,price,currency,score,brand,date})=>({title,summary,category,section,slug,image,price,currency,score,brand,date}))
