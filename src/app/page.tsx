import Link from 'next/link'
import { Cpu, Smartphone, Laptop, Headphones, Watch, House, Gamepad2, Camera, Sparkles, Tag, Play } from 'lucide-react'
import { Picture, Shelf } from '../components/cards'
import { NewLaunches } from '../components/new-launches'
import { Structured } from '../components/structured'
import { find, list } from '../lib/content'
import { href, money } from '../lib/model'
import { demo, siteOrigin } from '../lib/config'
export const metadata={alternates:{canonical:siteOrigin?.href}}
const iconMap={smartphones:Smartphone,computers:Laptop,audio:Headphones,wearables:Watch,'smart-home':House,gaming:Gamepad2,cameras:Camera,'artificial-intelligence':Cpu}
export default function Home(){
 const [lead,...news]=list('news')
 const deals=list('deals')
 const featured=deals.find(entry=>entry.category==='Audio'&&entry.image&&entry.price!==undefined)??deals[0]
 return <><Structured/>
 <section className="deal-hero">
  <div className="deal-hero-copy">
   <p className="deal-kicker"><Tag size={18} aria-hidden="true"/> VibeDeals</p>
   <h1>Spot the deal. <em>Live the vibe.</em></h1>
   <p>Everyday finds and big-ticket buys, from gadgets to home, fashion and travel. Compare, check the details, then shop with confidence.</p>
   <div className="deal-links">
    <Link className="deal-primary" href="/deals/">Browse all deals</Link>
    <Link href="/deals/?price=999#directory">Under ₹999</Link>
   </div>
  </div>
  {featured&&<Link className="deal-spotlight" href={href(featured)}>
   {featured.image&&<div className="deal-spotlight-image"><Picture id={featured.image} eager/></div>}
   <div className="deal-spotlight-copy"><p className="eyebrow">Featured deal</p><h2>{featured.title}</h2>
   {featured.price!==undefined&&<p className="price">{money(featured.price,featured.currency)} <small>Illustrative price</small></p>}</div>
  </Link>}
 </section>
 <NewLaunches id="launches-home" limit={10}/>
 <Shelf title="Featured deals" items={[0,4,12,24].flatMap(i=>deals[i]??[]).filter(entry=>entry.id!==featured?.id)} more="/deals/"/>
 <Shelf title="Deals under ₹999" items={deals.filter(e=>e.currency==='INR'&&e.price!==undefined&&e.price<=999).slice(0,4)} more="/deals/?price=999#directory"/>
 {lead&&<section className="front-grid" aria-label="Featured stories">
  <article className="hero">
   {lead.image&&<Picture id={lead.image}/>}
   <Link href={href(lead)} className="hero-text">
    <div className="hero-label"><Sparkles size={14}/> Featured story</div>
    <p className="eyebrow">{lead.category}</p><h2>{lead.title}</h2><p className="hero-summary">{lead.summary}</p>
    <span className="hero-action">Read the story</span>
   </Link>
  </article>
  <div className="top-stories"><div className="section-top"><h2>Top stories</h2><Link href="/news/">All news</Link></div>
  {news.slice(0,4).map(entry=><article className="mini-story" key={entry.id}>
   <Link href={href(entry)}>{entry.image&&<div className="mini-image"><Picture id={entry.image}/></div>}<div><p className="eyebrow">{entry.category}</p><h3>{entry.title}</h3></div></Link>
  </article>)}</div>
 </section>}
 <section className="shelf"><div className="section-top"><h2>Popular categories</h2><Link href="/categories/">All categories</Link></div>
 <div className="tiles">{Object.entries(iconMap).map(([slug,Icon])=>{const entry=find('categories',slug);return entry&&<Link href={href(entry)} key={entry.id}><Icon size={21}/>{entry.title}</Link>})}</div></section>
 <Shelf title="Latest news" items={news.slice(4,8)} more="/news/"/>
 <Shelf title="Featured reviews" items={[0,4,8,12].flatMap(i=>list('reviews')[i]??[])} more="/reviews/"/>
 <Shelf title="Popular comparisons" items={list('compare').slice(0,4)} more="/compare/"/>
 <Shelf title="Innovative discoveries" items={list('discover').slice(0,4)} more="/discover/"/>
 <Shelf title="Editor’s picks" items={news.slice(14,18)} more="/news/"/>
 <Shelf title="Buying guides" items={list('guides').slice(0,4)} more="/guides/"/>
 <div className="color-strip"><Play size={19}/><strong>Watch &amp; Shop</strong><span>Editorial video storyboards</span><Link href="/videos/">Browse previews</Link></div>
 <Shelf title="Featured video previews" items={list('videos').slice(0,4)} more="/videos/"/>
 {demo&&<section className="brief"><p className="eyebrow">Newsletter preview</p><h2>The Daily Vibe</h2><p>A proposed digest of technology explainers and practical shopping reads. Subscriptions are unavailable in this edition.</p><Link className="control" href="/news/">Read the latest edition’s stories</Link></section>}
 </>
}
