import { demo, operator, siteOrigin } from '../lib/config'
import { href, sections, type Entry } from '../lib/model'

export function Structured({entry}: {entry?:Entry}) {
 if(demo||!siteOrigin||entry?.demo)return null
 const absolute=(path:string)=>new URL(path,siteOrigin).href
 const schema='https://schema.org'
 const website={'@type':'WebSite',name:'RealVibeSpot',url:absolute('/'),
  ...(operator.name?{publisher:{'@type':'Organization',name:operator.name}}:{})}
 const path=entry?href(entry):'/'
 const graph:object[]=[website]
 if(entry){
  graph.push({'@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:'Home',item:absolute('/')},
   {'@type':'ListItem',position:2,name:sections[entry.section],item:absolute('/'+entry.section+'/')},
   {'@type':'ListItem',position:3,name:entry.title,item:absolute(path)},
  ]})
  const common={name:entry.title,description:entry.summary,url:absolute(path),
   ...(entry.image?{image:absolute('/media/'+entry.image+'.webp')}:{})}
  if(entry.section==='news'||entry.section==='guides'){
   graph.push({'@type':'Article',...common,headline:entry.title,datePublished:entry.date,dateModified:entry.updated,inLanguage:entry.language})
  }
  if(entry.section==='products')graph.push({'@type':'Product',...common,...(entry.brand?{brand:{'@type':'Brand',name:entry.brand}}:{})})
 }
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':schema,'@graph':graph}).replace(/</g,'\\u003c')}}/>
}