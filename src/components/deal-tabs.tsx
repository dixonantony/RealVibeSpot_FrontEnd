'use client'

import { useId, useState } from 'react'
import { Card, type CardItem } from './cards'
import { href } from '../lib/model'

type Tab = {id:string;label:string;items:CardItem[]}

export function DealTabs({tabs}:{tabs:Tab[]}){
 const [active,setActive]=useState(tabs[0]?.id)
 const base=useId()
 const current=tabs.find(tab=>tab.id===active)??tabs[0]
 return <section className="shelf deal-shelf market-tabs" aria-labelledby={base+'-title'}>
  <div className="section-top">
   <h2 id={base+'-title'}>Today&apos;s top picks</h2>
   <div role="tablist" aria-label="Deal collections" className="market-tablist">
    {tabs.map(tab=><button key={tab.id} type="button" role="tab" id={base+tab.id} aria-selected={tab.id===current.id} aria-controls={base+'-panel'} tabIndex={tab.id===current.id?0:-1}
     onClick={()=>setActive(tab.id)}
     onKeyDown={event=>{
      if(event.key!=='ArrowRight'&&event.key!=='ArrowLeft')return
      const index=tabs.findIndex(x=>x.id===current.id)
      const next=tabs[(index+(event.key==='ArrowRight'?1:tabs.length-1))%tabs.length]
      setActive(next.id)
      document.getElementById(base+next.id)?.focus()
     }}>{tab.label}</button>)}
   </div>
  </div>
  <div role="tabpanel" id={base+'-panel'} aria-labelledby={base+current.id} className="market-rail">
   {current.items.map(entry=><Card key={href(entry)} entry={entry}/>)}
  </div>
 </section>
}
