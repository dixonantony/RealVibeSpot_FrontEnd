import Image from 'next/image'
import Link from 'next/link'
import { asset } from '../lib/media'
import { href, money, sections, type Entry, type Media } from '../lib/model'

export type CardItem = Pick<Entry,'title'|'summary'|'category'|'section'|'slug'|'image'|'price'|'currency'|'score'>
export function Picture({ id, eager=false }: {id:Media;eager?:boolean}) {
 const media=asset(id)
 return <picture>
  <source media="(max-width: 480px)" srcSet={'/media/'+id+'-small.webp'} />
  <Image src={media.path} width={640} height={480} alt={media.alt} loading={eager?'eager':'lazy'} fetchPriority={eager?'high':undefined} unoptimized />
 </picture>
}
export function Card({entry, eager=false}: {entry:CardItem;eager?:boolean}) {
 return <article className={entry.section==='deals'?'card deal-card':'card'}>
  <Link href={href(entry)} prefetch={false}>
   {entry.image && <div className="card-media"><Picture id={entry.image} eager={eager}/></div>}
   <div className="card-body">
    <p className="eyebrow">{entry.category} <span>·</span> {sections[entry.section]}</p>
    <h3>{entry.title}</h3>
    <p className="muted">{entry.summary}</p>
    {entry.price!==undefined && <p className="price">{money(entry.price,entry.currency)} <small>illustrative</small></p>}
    {entry.section==='deals'&&<span className="deal-card-action">View deal</span>}
   </div>
  </Link>
 </article>
}
export function Shelf({title, items, more, prioritize=false}: {title:string;items:CardItem[];more?:string;prioritize?:boolean}) {
 if (!items.length) return null
 return <section className={items.every(entry=>entry.section==='deals')?'shelf deal-shelf':'shelf'}><div className="section-top"><h2>{title}</h2>{more&&<Link href={more}>View all</Link>}</div>
 <div className="card-grid">{items.map((entry,index)=><Card key={href(entry)} entry={entry} eager={prioritize&&index===0}/>)}</div></section>
}
