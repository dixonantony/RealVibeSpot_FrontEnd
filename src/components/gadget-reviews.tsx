'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, Headphones, Laptop, Scale, Search, Smartphone, Tablet, Tv, Watch } from 'lucide-react'
import { gadgetCategories, type GadgetCategory, type IndiaGadget } from '../content/india-gadgets'

const inr = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0})
const icons:Record<GadgetCategory,typeof Laptop>={Smartphones:Smartphone,Laptops:Laptop,'Wireless earbuds':Headphones,'Over-ear headphones':Headphones,Smartwatches:Watch,Tablets:Tablet,'Smart TVs':Tv}
type Sort='latest'|'price-low'|'price-high'

export function GadgetReviews({items}:{items:IndiaGadget[]}){
 const categories=gadgetCategories.filter(category=>items.some(item=>item.category===category))
 const [category,setCategory]=useState<GadgetCategory|'all'>('all')
 const [query,setQuery]=useState('')
 const [sort,setSort]=useState<Sort>('latest')
 const [picked,setPicked]=useState<string[]>([])
 const q=query.trim().toLocaleLowerCase()
 const visible=items
  .filter(item=>(category==='all'||item.category===category)&&[item.brand+' '+item.name,item.category,...item.specs.map(spec=>spec.value)].some(value=>value.toLocaleLowerCase().includes(q)))
  .toSorted((a,b)=>sort==='price-low'?(a.priceInr??Infinity)-(b.priceInr??Infinity):sort==='price-high'?(b.priceInr??0)-(a.priceInr??0):(b.launched??'').localeCompare(a.launched??''))
 const pickedItems=picked.map(slug=>items.find(item=>item.slug===slug)!).filter(Boolean)
 const pickedCategory=pickedItems[0]?.category
 const toggle=(item:IndiaGadget)=>setPicked(current=>current.includes(item.slug)?current.filter(x=>x!==item.slug):current.length>=3?current:[...current,item.slug])

 return <div className="gr">
  <section className="gr-hero" aria-labelledby="reviews-title">
   <p className="eyebrow">Spec reviews</p>
   <h1 id="reviews-title">Today’s gadgets, reviewed on paper.</h1>
   <p>The latest laptops, earbuds, headphones, smartwatches, tablets and TVs. Each one has official specs, the launch price, what stands out, and what to check before you buy.</p>
   <div className="gr-cats" role="group" aria-label="Filter by category">
    <button type="button" aria-pressed={category==='all'} onClick={()=>setCategory('all')}>All <span>{items.length}</span></button>
    {categories.map(item=>{const Icon=icons[item];return <button type="button" key={item} aria-pressed={category===item} onClick={()=>setCategory(item)}><Icon size={16} aria-hidden="true"/>{item}<span>{items.filter(x=>x.category===item).length}</span></button>})}
    <Link href="/mobile/" className="gr-cat-link"><Smartphone size={16} aria-hidden="true"/>Phones <ArrowRight size={14} aria-hidden="true"/></Link>
   </div>
  </section>

  <div className="gr-toolbar">
   <label className="gsm-input gr-search"><Search size={16} aria-hidden="true"/><span className="sr-only">Search gadgets</span><input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search brand, model or spec"/></label>
   <label className="mv-language">Sort
    <select value={sort} onChange={event=>setSort(event.target.value as Sort)}>
     <option value="latest">Latest first</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option>
    </select>
   </label>
   <p role="status" aria-live="polite" className="muted">{visible.length} {visible.length===1?'product':'products'}</p>
  </div>

  {visible.length?<div className="gr-grid">{visible.map(item=>{
   const disabled=!picked.includes(item.slug)&&(picked.length>=3||(pickedCategory!==undefined&&pickedCategory!==item.category))
   return <article className="gr-card" key={item.slug}>
    <div className="gr-card-visual">
     {item.photo?<Image src={item.photo.path} alt={item.photo.alt} width={480} height={360} unoptimized/>:(()=>{const Icon=icons[item.category];return <Icon size={48} aria-hidden="true"/>})()}
     <span className="gr-card-cat">{item.category}</span>
    </div>
    <div className="gr-card-body">
     <p className="gr-brand">{item.brand}</p>
     <h2><Link href={item.href}>{item.name}</Link></h2>
     {item.priceInr&&<p className="gr-price">{inr.format(item.priceInr)} <small>{item.priceNote}</small></p>}
     <p className="gr-summary">{item.summary}</p>
     {item.strengths.length>0&&<ul className="gr-points">{item.strengths.slice(0,2).map(point=><li key={point}><Check size={14} aria-hidden="true"/>{point}</li>)}</ul>}
     <div className="gr-card-actions">
      <Link className="phone-card-cta" href={item.href}>Read the review <ArrowRight size={16} aria-hidden="true"/></Link>
      <label className="gsm-compare-toggle"><input type="checkbox" checked={picked.includes(item.slug)} disabled={disabled} onChange={()=>toggle(item)}/> Compare</label>
     </div>
    </div>
   </article>
  })}</div>:<p className="movie-empty">No gadgets match those filters.</p>}

  {pickedItems.length>0&&<div className="gr-tray" role="region" aria-label="Comparison tray">
   <p><Scale size={18} aria-hidden="true"/> <strong>{pickedItems.length}/3</strong> {pickedItems.map(item=>item.name).join(' · ')}</p>
   {pickedItems.length>=2?<Link className="deal-primary gr-tray-go" href={'/compare/?items='+picked.join(',')}>Compare now</Link>:<span className="muted">Pick another {pickedCategory?.toLowerCase()} to compare</span>}
   <button type="button" className="control" onClick={()=>setPicked([])}>Clear</button>
  </div>}

  <p className="auto-editorial-note">These spec reviews use manufacturers’ published specifications and launch prices. We haven’t lab-tested these products, so the strengths and considerations describe what the specs and price indicate, not measured performance. Prices change; check the retailer before buying.</p>
 </div>
}
