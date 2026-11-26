import { list } from '../../lib/content'
import { demo, siteOrigin } from '../../lib/config'
import { href } from '../../lib/model'
export const dynamic='force-static'
const xml=(text:string)=>text.replace(/[<>&"']/g, c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'})[c]??c)
export function GET(){
 const items=demo||!siteOrigin?'':list('news').map(e=>{const url=xml(new URL(href(e),siteOrigin).href);return '<item><title>'+xml(e.title)+'</title><description>'+xml(e.summary)+'</description><link>'+url+'</link><guid>'+url+'</guid><pubDate>'+new Date(e.date).toUTCString()+'</pubDate></item>'}).join('')
 return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>RealVibeSpot</title><description>Technology explainers and editorial features</description><link>'+xml(siteOrigin?.href??'/')+'</link>'+items+'</channel></rss>',{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}})
}