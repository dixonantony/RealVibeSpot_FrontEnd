'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Tag } from 'lucide-react'

export function PrimaryNavigation({items}:{items:[string,string][]}){
 const pathname=usePathname()
 return <nav className="desktop-nav" aria-label="Main navigation">
  {items.map(([to,label])=>{
   const active=to==='/'?pathname==='/':pathname===to.replace(/\/$/,'')||pathname.startsWith(to)
   return <Link key={to} href={to} className={active?(to==='/deals/'?'nav-deals nav-active':'nav-active'):undefined} aria-current={active?'page':undefined}>
    {to==='/deals/'&&<Tag size={15} aria-hidden="true"/>}{label}
   </Link>
  })}
 </nav>
}

export function HeaderAdPlaceholder(){
 return <aside className="wrap header-ad-rail" aria-label="Advertisement">
  <span className="header-ad-label">Advertisement</span>
  <div className="google-ad-placeholder" data-ad-provider="google-adsense" data-ad-placeholder="header-strip">
   Google AdSense · ad placeholder
  </div>
 </aside>
}

export function SideAdPlaceholder({side}:{side:'left'|'right'}){
 return <aside className={'side-ad-rail side-ad-'+side} aria-label={'Advertisement ('+side+' rail)'}>
  <span className="header-ad-label">Advertisement</span>
  <div className="google-ad-placeholder side-ad-slot" data-ad-provider="google-adsense" data-ad-placeholder={'skyscraper-'+side} data-ad-size="160x600">
   Google AdSense<br/>160 × 600<br/>ad placeholder
  </div>
 </aside>
}
