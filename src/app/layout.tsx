import type { Metadata } from 'next'
import Link from 'next/link'
import { Bookmark, Menu, Search } from 'lucide-react'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/manrope/wght.css'
import '@fontsource-variable/source-serif-4/wght.css'
import './style.css'
import { Theme } from '../components/preferences'
import { demo, operator, siteOrigin } from '../lib/config'
import { policies } from '../lib/policies'
import Image from 'next/image'
import { HeaderAdPlaceholder, PrimaryNavigation, SideAdPlaceholder } from '../components/primary-navigation'

const nav:[string,string][]=[['/','Home'],['/deals/','Deals'],['/mobile/','Mobile'],['/automobiles/','Automobiles'],['/movies/','Movies'],['/news/','News'],['/reviews/','Reviews'],['/compare/','Compare'],['/discover/','Discover']]
export const metadata:Metadata={
 title:{default:'RealVibeSpot · Discover. Understand. Decide.',template:'%s | RealVibeSpot'},
 description:'Independent technology explainers, product comparisons and shopping discovery.',
 metadataBase:siteOrigin, robots:demo?{index:false,follow:false}:undefined,
 manifest:'/manifest.webmanifest', alternates:{types:{'application/rss+xml':'/feed.xml'}},
}
function Tagline(){
 return <span className="brand-tagline"><span>Discover</span><span>Understand</span><span>Decide</span></span>
}
function Brand(){
 return <Link className="brand" href="/">
  <Image src="/brand/approved.png" width={1536} height={1024} alt="RealVibeSpot" unoptimized/>
  <Tagline/>
 </Link>
}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning><body>
 <script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('rvs:theme')||'system'}catch{}"}}/>
 <a className="skip" href="#content">Skip to content</a>
 <header>
  <div className="masthead"><div className="wrap masthead-inner">
   <Brand/>
   <PrimaryNavigation items={nav}/>
   <div className="utilities">
   <form action="/search/" className="header-search" role="search"><Search size={17}/><input type="search" name="q" aria-label="Search RealVibeSpot" placeholder="Search" maxLength={120}/></form>
   <Link className="icon-btn compact-search" href="/search/" aria-label="Search"><Search size={20}/></Link>
   <Link className="icon-btn" href="/saved/" aria-label="Saved items"><Bookmark size={19}/></Link><Theme/>
   <details className="mobile-nav"><summary className="icon-btn" aria-label="Menu"><Menu size={21}/></summary>
    <nav aria-label="Mobile navigation">{nav.map(([to,label])=><a href={to} key={to}>{label}</a>)}<Link href="/guides/">Buying guides</Link><Link href="/categories/">Categories</Link></nav>
   </details>
   </div>
  </div></div>
  <HeaderAdPlaceholder/>
 </header>
 <div className="ad-frame">
  <SideAdPlaceholder side="left"/>
  <main className="wrap" id="content">{children}</main>
  <SideAdPlaceholder side="right"/>
 </div>
 <footer><div className="wrap footer-grid">
  <div><Brand/><p className="footer-contact">Write to us: <a href={'mailto:'+operator.contact}>{operator.contact}</a></p><p>© RealVibeSpot</p></div>
  <nav aria-label="Explore"><h2>Explore</h2>{[...nav.slice(1),['/guides/','Buying guides'],['/stores/','Stores'],['/videos/','Videos'],['/saved/','Saved items']].map(([to,label])=><Link key={to} href={to}>{label}</Link>)}</nav>
  <nav className="footer-policy" aria-label="About and policies"><h2>About and policies</h2>{Object.entries(policies).map(([key,[label]])=><Link key={key} href={['about','contact'].includes(key)?'/'+key+'/':'/legal/'+key+'/'}>{label}</Link>)}</nav>
 </div></footer>
 </body></html>
}