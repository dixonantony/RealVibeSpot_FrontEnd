import Image from 'next/image'
﻿import Link from 'next/link'
import { ArrowRight, BriefcaseBusiness, Camera, Cpu, Gamepad2, Headphones, House, Info, Laptop, Scale, Search, ShoppingBag, Smartphone, Store, Tablet, Tag, Watch } from 'lucide-react'
import { Picture, Shelf } from './cards'
import { Explorer } from './explorer'
import { DealTabs } from './deal-tabs'
import { indiaPhones } from '../content/india-phones'
import { href, type Entry } from '../lib/model'

const categoryIcons = {
 Smartphones: Smartphone, Computers: Laptop, Audio: Headphones, Wearables: Watch,
 'Smart Home': House, Gaming: Gamepad2, Cameras: Camera,
 Tablets: Tablet, Lifestyle: BriefcaseBusiness, 'Emerging Technology': Cpu,
} as const
const inr = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0})
const monogram = (name:string) => name.split(/\s+/).map(word=>word[0]).join('').slice(0,2).toUpperCase()

export function DealsDirectory({items, stores}:{items:Entry[];stores:Entry[]}){
 const categories = [...new Set(items.map(item=>item.category))]
 const featured = [0,8,12,24].flatMap(index=>items[index]??[])
 const tabs = [
  {id:'trending',label:'Trending',items:items.filter((_,index)=>index%5===0).slice(0,8)},
  {id:'budget',label:'Under ₹999',items:items.filter(item=>(item.price??Infinity)<=999).slice(0,8)},
  {id:'rated',label:'Top rated',items:items.toSorted((a,b)=>(b.score??0)-(a.score??0)).slice(0,8)},
 ].filter(tab=>tab.items.length)
 const launchPrices = indiaPhones.filter(phone=>phone.priceFrom).toSorted((a,b)=>a.priceFrom!-b.priceFrom!)
 return <div className="deals-market">
  <section className="deal-directory market-banner">
   <div>
    <p className="eyebrow">Your everyday shopping desk</p>
    <h1>VibeDeals</h1>
    <p>Browse deals by category, store and budget, then compare before you buy. Listings use illustrative prices.</p>
    <form className="market-search" action="/search/" role="search">
     <Search size={18} aria-hidden="true"/>
     <input name="q" type="search" aria-label="Search deals" placeholder="Search products, brands or stores"/>
     <button type="submit">Search</button>
    </form>
    <div className="deal-links">
     <Link className="deal-primary" href="#directory">Browse deals</Link>
     <Link href="/deals/?price=999#directory">Under {'₹'}999</Link>
     <Link href="/deals/?sort=price#directory">Lowest price</Link>
    </div>
   </div>
   <div className="market-banner-image"><Picture id="audio" eager/></div>
  </section>
  <div className="market-disclosure" aria-label="About these listings">
   <p><Tag size={18} aria-hidden="true"/> Curated picks</p>
   <p><Info size={18} aria-hidden="true"/> Prices are illustrative</p>
   <p><Scale size={18} aria-hidden="true"/> Compare before you shop</p>
  </div>

  {stores.length>0&&<section className="shelf" aria-labelledby="top-stores">
   <div className="section-top"><h2 id="top-stores">Top stores</h2><Link href="/stores/">All stores</Link></div>
   <div className="market-stores">{stores.slice(0,8).map((store,index)=><Link key={store.id} href={href(store)} className={'market-store market-store-'+(index%4)}>
    <span className="market-store-logo" aria-hidden="true">{monogram(store.title)}</span>
    <strong>{store.title}</strong>
    <span className="market-store-cta"><Store size={14} aria-hidden="true"/> View store</span>
   </Link>)}</div>
  </section>}

  {categories.length>0&&<section className="shelf">
   <h2>Shop by category</h2>
   <div className="market-categories">
   {categories.map(category=>{
    const Icon = categoryIcons[category as keyof typeof categoryIcons] ?? Tag
    return <Link key={category} href={'/deals/?'+new URLSearchParams({category})+'#directory'}>
     <span><Icon size={22} aria-hidden="true"/></span>{category}
    </Link>
   })}
   </div>
  </section>}

  {tabs.length>0&&<DealTabs tabs={tabs}/>}

  {launchPrices.length>0&&<section className="shelf" aria-labelledby="launch-prices">
   <div className="section-top"><h2 id="launch-prices">New phones · official launch prices</h2><Link href="/mobile/">Phone finder</Link></div>
   <div className="market-rail">{launchPrices.map(phone=><Link key={phone.slug} href={'/mobile/model/'+phone.slug+'/'} className="market-phone">
    <span className="market-phone-visual">{phone.photo?<Image src={phone.photo.path} alt="" width={240} height={320} unoptimized/>:<Smartphone size={34} aria-hidden="true"/>}</span>
    <span className="market-phone-brand">{phone.brand}</span>
    <strong>{phone.name}</strong>
    <span className="market-phone-price">From {inr.format(phone.priceFrom!)}</span>
    <span className="market-phone-note">Manufacturer launch price</span>
   </Link>)}</div>
  </section>}

  <Shelf title="Featured deals" items={featured}/>

  <section className="shelf market-how" aria-labelledby="how-it-works">
   <h2 id="how-it-works">How VibeDeals works</h2>
   <ol>
    <li><Search size={22} aria-hidden="true"/><strong>Find</strong><span>Browse by category, store or budget.</span></li>
    <li><Scale size={22} aria-hidden="true"/><strong>Compare</strong><span>Check specs and up to three products side by side.</span></li>
    <li><ShoppingBag size={22} aria-hidden="true"/><strong>Buy at the store</strong><span>Confirm the live price, warranty and returns with the retailer.</span></li>
   </ol>
  </section>

  <section id="directory" className="shelf"><h2>Browse deals</h2><Explorer items={items}/></section>
  <p className="auto-editorial-note"><ArrowRight size={13} aria-hidden="true"/> Retail listings are illustrative until live retailer integrations are connected. Phone launch prices come from manufacturer announcements.</p>
 </div>
}
