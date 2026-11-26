import Link from 'next/link'
import { BriefcaseBusiness, Camera, Cpu, Gamepad2, Headphones, House, Info, Laptop, Scale, Smartphone, Tablet, Tag, Watch } from 'lucide-react'
import { Picture, Shelf } from './cards'
import { Explorer } from './explorer'
import { href, type Entry } from '../lib/model'

const categoryIcons = {
 Smartphones: Smartphone, Computers: Laptop, Audio: Headphones, Wearables: Watch,
 'Smart Home': House, Gaming: Gamepad2, Cameras: Camera,
 Tablets: Tablet, Lifestyle: BriefcaseBusiness, 'Emerging Technology': Cpu,
} as const

export function DealsDirectory({items, stores}:{items:Entry[];stores:Entry[]}){
 const categories = [...new Set(items.map(item=>item.category))]
 const featured = [0,8,12,24].flatMap(index=>items[index]??[])
 return <div className="deals-market">
  <section className="deal-directory market-banner">
   <div>
    <h1>VibeDeals</h1>
    <p>Browse tech by category, brand, and budget. Listings use illustrative prices.</p>
    <div className="deal-links">
     <Link className="deal-primary" href="#directory">Browse deals</Link>
     <Link href="/deals/?price=999#directory">Under {'\u20b9'}999</Link>
     <Link href="/deals/?sort=price#directory">Lowest price</Link>
    </div>
   </div>
   <div className="market-banner-image"><Picture id="audio" eager/></div>
  </section>
  <div className="market-disclosure" aria-label="About these listings">
   <p><Tag size={18} aria-hidden="true"/> Curated tech picks</p>
   <p><Info size={18} aria-hidden="true"/> Prices are illustrative</p>
   <p><Scale size={18} aria-hidden="true"/> Compare before you shop</p>
  </div>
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
  <Shelf title="Featured deals" items={featured}/>
  {stores.length>0&&<section className="shelf">
   <div className="section-top"><h2>Browse retailers</h2><Link href="/stores/">All retailers</Link></div>
   <div className="tiles market-retailers">{stores.slice(0,6).map(store=><Link key={store.id} href={href(store)}>{store.title}</Link>)}</div>
  </section>}
  <section id="directory" className="shelf"><h2>Browse deals</h2><Explorer items={items}/></section>
 </div>
}
