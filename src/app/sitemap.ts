export const dynamic='force-static'
import type { MetadataRoute } from 'next'
import { demo, siteOrigin } from '../lib/config'
import { entries } from '../lib/content'
import { href } from '../lib/model'
import { indiaPhones } from '../content/india-phones'
export default function sitemap():MetadataRoute.Sitemap {
 if(demo||!siteOrigin)return []
 return [...new Set(['/', '/mobile/', '/automobiles/', '/movies/', ...entries.map(e=>'/'+e.section+'/')])].map(path=>({url:new URL(path,siteOrigin).href})).concat(
  entries.map(e=>({url:new URL(href(e),siteOrigin).href,lastModified:e.updated})),
  indiaPhones.map(phone=>({url:new URL('/mobile/model/'+phone.slug+'/',siteOrigin).href,lastModified:phone.checkedOn})),
 )
}