export const dynamic='force-static'
import type { MetadataRoute } from 'next'
import { demo, siteOrigin } from '../lib/config'
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/'},sitemap:!demo&&siteOrigin?new URL('/sitemap.xml',siteOrigin).href:undefined}}