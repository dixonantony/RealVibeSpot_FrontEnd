import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Picture, Shelf } from '../../../components/cards'
import { Structured } from '../../../components/structured'
import { Recent, Save, Share, type SavedItem } from '../../../components/preferences'
import { Comparator } from '../../../components/compare'
import { entries, find, list, related } from '../../../lib/content'
import { href, money, sections } from '../../../lib/model'
import { demo, siteOrigin } from '../../../lib/config'
import { community } from '../../../content/demo'
export const dynamicParams=false
export function generateStaticParams(){return entries.map(({section,slug})=>({section,slug}))}
type Props={params:Promise<{section:string;slug:string}>}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {section,slug}=await params
 const entry=find(section,slug)
 if(!entry)return {}
 const title=entry.seo?.title??entry.title, description=entry.seo?.description??entry.summary
 return {title,description,robots:entry.demo?{index:false,follow:false}:undefined,alternates:{canonical:siteOrigin?new URL(href(entry),siteOrigin).href:undefined},
  openGraph:{title,description,images:siteOrigin&&entry.image?['/media/'+entry.image+'.webp']:undefined}}
}
export default async function Detail({params}:Props){
 const {section,slug}=await params
 const entry=find(section,slug)
 if(!entry)notFound()
 const links=related(entry)
 const content=entry.section
 const group:SavedItem['group']=content==='deals'?'Wishlist':content==='products'||content==='reviews'?'Saved products':'Bookmarks'
 const editorial=content==='news'||content==='guides'
 const peers=entries.filter(e=>e.id!==entry.id&&e.category===entry.category&&e.section===content).slice(0,4)
 const examples=demo&&content==='reviews'?community.filter(r=>r.product===slug):[]
 return <><Structured entry={entry}/>
 <div className="page-intro detail-intro">
  <nav className="eyebrow" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href={'/'+content+'/'}>{sections[content]}</Link> / <span>{entry.title}</span></nav>
  <p className="eyebrow">{entry.category}{entry.demo?' · Demonstration content':''}{editorial?' · Explainer':content==='reviews'?' · Specification analysis':''}</p>
  <h1>{entry.title}</h1><p>{entry.summary}</p>
  {editorial&&<p className="byline">{entry.author} · Published <time dateTime={entry.date}>{entry.date}</time> · Updated <time dateTime={entry.updated}>{entry.updated}</time> · {Math.max(1,Math.ceil((entry.summary+' '+entry.body.flat().join(' ')).split(/\s+/).length/200))} min read</p>}
 </div>
 {entry.image&&content!=='compare'&&<div className="detail-media"><Picture id={entry.image} eager/></div>}
 <div className="actions"><Save item={{title:entry.title,url:href(entry),group}}/><Share/></div>
 {(content==='news'||content==='products')&&<Recent url={href(entry)} title={entry.title}/>}
 {content==='compare'&&<Comparator products={list('products')} initial={links.filter(e=>e.section==='products').map(p=>p.slug)}/>}
 <div className="article-copy">
 {entry.price!==undefined&&<p className="price">{money(entry.price,entry.currency)}{entry.demo&&<small> illustrative price</small>}</p>}
 {entry.referencePrice!==undefined&&<p>Reference price {money(entry.referencePrice,entry.currency)}</p>}
 {entry.store&&<p>Example retailer: <Link href={'/stores/'+entry.store+'/'}>{find('stores',entry.store)?.title}</Link></p>}
 {entry.score!==undefined&&<section className="score"><h2>RealVibe Score <strong>{entry.score} / 100</strong></h2>
 {entry.demo&&<p>Illustrative weighted score. <Link href="/legal/methodology/">Read the methodology</Link>.</p>}
 <ul>{entry.criteria?.map(c=><li key={c.name}><label>{c.name} · {c.score}/100 · {c.weight}% weight <meter min={0} max={100} value={c.score}/></label></li>)}</ul>
 </section>}
 {entry.specifications&&<dl className="specs">{Object.entries(entry.specifications).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
 {editorial&&<section><h2>Key takeaway</h2><p>{entry.summary}</p></section>}
 {entry.body.length>=4&&<nav aria-label="On this page"><h2>On this page</h2><ul>{entry.body.map(([heading],i)=><li key={i}><a href={'#part-'+i}>{heading}</a></li>)}</ul></nav>}
 {entry.body.map(([heading,body],i)=><section id={'part-'+i} key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
 {entry.sources.length>0&&<section><h2>Sources</h2><ul>{entry.sources.map(source=><li key={source.url}><a href={source.url} rel="noopener noreferrer">{source.title}</a></li>)}</ul></section>}
 {content==='deals'&&<section><h2>Price history</h2><p>Verified price history is unavailable for this sample. Retailer checkout is unavailable.</p></section>}
 {(content==='deals'||content==='reviews')&&<p><Link href="/legal/affiliate/">Affiliate disclosure</Link></p>}
 {examples.length>0&&<section><h2>Community review preview</h2>{examples.map(r=><div className="empty" key={r.id}><p><strong>Fictional example · {r.rating}/5</strong></p><p>{r.text}</p></div>)}</section>}
 {entry.aiAssisted&&<p className="muted">AI-assisted demonstration content.</p>}
 {editorial&&<p><Link href="/legal/corrections/">Corrections policy</Link></p>}
 </div>
 {content!=='compare'&&<Shelf title={content==='discover'?'Included products':'Related reading'} items={links}/>}
 {content==='categories'&&<Shelf title="Explore this topic" items={entries.filter(e=>e.category===entry.category&&e.id!==entry.id).slice(0,12)}/>}
 {content==='stores'&&<Shelf title="Sample listings" items={list('deals').filter(e=>e.store===slug)}/>}
 <Shelf title={content==='deals'?'Alternative deals':'More to explore'} items={peers}/>
 </>
}