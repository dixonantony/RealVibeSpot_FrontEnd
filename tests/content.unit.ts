import { describe,expect,it } from 'vitest'
import { entries,list,related } from '../src/lib/content'
import { community } from '../src/content/demo'
import { entrySchema, href, score, type Section } from '../src/lib/model'
const counts:Record<Section,number>={news:30,reviews:24,products:40,compare:12,deals:40,guides:10,discover:12,categories:12,stores:8,videos:10}
describe('demonstration catalog',()=>{
 it('meets minimum counts with unique, validated public routes',()=>{
  for(const [section,count] of Object.entries(counts)) expect(list(section as Section).length).toBeGreaterThanOrEqual(count)
  expect(new Set(entries.map(href)).size).toBe(entries.length)
  for(const entry of entries){expect(entrySchema.safeParse(entry).success).toBe(true);expect(entry.demo).toBe(true)}
  expect(community).toHaveLength(20)
 })
 it('keeps sample offers free of unsupported discounts and resolves linked profiles',()=>{
  for(const e of list('deals')){expect(e.referencePrice).toBeUndefined();expect(related(e).some(x=>x.section==='products')).toBe(true)}
 })
 it('calculates sample scores the same way for every scored page',()=>{
  for(const e of entries) if(e.criteria) expect(score(e.criteria)).toBe(e.score)
 })
 it('keeps curated comparison products compatible',()=>{
  for(const e of list('compare')){const items=related(e);expect(items).toHaveLength(2);expect(items.every(x=>x.category===e.category)).toBe(true)}
 })
})
