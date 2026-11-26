'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Check, ExternalLink, Scale, TriangleAlert } from 'lucide-react'
import { gadgetCategories, type GadgetCategory, type IndiaGadget } from '../content/india-gadgets'

const inr = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0})
const slots=[0,1,2] as const

export function GadgetCompare({items}:{items:IndiaGadget[]}){
 const categories=gadgetCategories.filter(category=>items.filter(item=>item.category===category).length>=2)
 const [category,setCategory]=useState<GadgetCategory>(categories[0]??'Smartphones')
 const inCategory=items.filter(item=>item.category===category)
 const [chosen,setChosen]=useState<string[]>(()=>inCategory.slice(0,2).map(item=>item.slug))

 // Allow deep links such as /compare/?items=a,b,c from the review and phone pages.
 useEffect(()=>{
  const requested=(new URLSearchParams(location.search).get('items')??'').split(',').map(value=>value.trim()).filter(Boolean)
  const found=requested.map(slug=>items.find(item=>item.slug===slug)).filter((item):item is IndiaGadget=>Boolean(item))
  if(found.length){
   const first=found[0].category
   // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
   setCategory(first)
   setChosen(found.filter(item=>item.category===first).slice(0,3).map(item=>item.slug))
  }
 },[items])

 const selected=chosen.map(slug=>items.find(item=>item.slug===slug)).filter((item):item is IndiaGadget=>Boolean(item))
 const labels=[...new Set(selected.flatMap(item=>item.specs.map(spec=>spec.label)))]
 const changeCategory=(next:GadgetCategory)=>{setCategory(next);setChosen(items.filter(item=>item.category===next).slice(0,2).map(item=>item.slug))}
 const setSlot=(index:number,slug:string)=>setChosen(current=>{const next=[...current];if(slug)next[index]=slug;else next.splice(index,1);return [...new Set(next.filter(Boolean))]})
 const cheapest=Math.min(...selected.map(item=>item.priceInr??Infinity))
 const presets=categories.flatMap(cat=>{const list=items.filter(item=>item.category===cat);return list.length>=2?[{cat,a:list[0],b:list[1]}]:[]})

 return <div className="gc">
  <section className="gc-picker" aria-labelledby="gc-title">
   <h2 id="gc-title"><Scale size={20} aria-hidden="true"/> Compare gadgets side by side</h2>
   <div className="gc-controls">
    <label className="gsm-field"><span>Category</span>
     <select value={category} onChange={event=>changeCategory(event.target.value as GadgetCategory)}>{categories.map(item=><option key={item} value={item}>{item}</option>)}</select>
    </label>
    {slots.map(index=><label className="gsm-field" key={index}><span>Product {index+1}{index===2?' (optional)':''}</span>
     <select value={chosen[index]??''} onChange={event=>setSlot(index,event.target.value)}>
      <option value="">{index<2?'Choose a product':'None'}</option>
      {inCategory.map(item=><option key={item.slug} value={item.slug} disabled={chosen.includes(item.slug)&&chosen[index]!==item.slug}>{item.brand} {item.name}</option>)}
     </select>
    </label>)}
   </div>
  </section>

  {selected.length>=2?<div className="au-table-wrap gc-table" tabIndex={0} role="region" aria-label="Comparison table">
   <table>
    <thead><tr><td/>{selected.map(item=><th scope="col" key={item.slug}>
     <span className="gc-head">
      <span className="gc-head-visual">{item.photo?<Image src={item.photo.path} alt="" width={240} height={180} unoptimized/>:null}</span>
      <span className="gr-brand">{item.brand}</span>
      <Link href={item.href}>{item.name}</Link>
     </span>
    </th>)}</tr></thead>
    <tbody>
     <tr><th scope="row">Price</th>{selected.map(item=><td key={item.slug}>{item.priceInr?<><strong>{inr.format(item.priceInr)}</strong>{item.priceInr===cheapest&&selected.length>1&&<span className="gc-badge">Lowest price</span>}<br/><small className="muted">{item.priceNote}</small></>:'Not stated'}</td>)}</tr>
     {labels.map(label=><tr key={label}><th scope="row">{label}</th>{selected.map(item=><td key={item.slug}>{item.specs.find(spec=>spec.label===label)?.value??'—'}</td>)}</tr>)}
     {selected.some(item=>item.strengths.length)&&<tr><th scope="row">Strengths</th>{selected.map(item=><td key={item.slug}><ul className="gr-points">{item.strengths.map(point=><li key={point}><Check size={14} aria-hidden="true"/>{point}</li>)}</ul></td>)}</tr>}
     {selected.some(item=>item.considerations.length)&&<tr><th scope="row">Consider</th>{selected.map(item=><td key={item.slug}><ul className="gr-points gr-points-warn">{item.considerations.map(point=><li key={point}><TriangleAlert size={14} aria-hidden="true"/>{point}</li>)}</ul></td>)}</tr>}
     <tr><th scope="row">Source</th>{selected.map(item=><td key={item.slug}><a href={item.officialUrl} target="_blank" rel="noopener noreferrer">{item.sourceName??item.brand} <ExternalLink size={13} aria-hidden="true"/></a></td>)}</tr>
    </tbody>
   </table>
  </div>:<p className="movie-empty">Choose at least two products to compare.</p>}

  {presets.length>0&&<section className="shelf" aria-labelledby="gc-popular">
   <h2 id="gc-popular">Popular comparisons</h2>
   <div className="gc-presets">{presets.map(({cat,a,b})=><button type="button" key={cat} onClick={()=>{setCategory(cat);setChosen([a.slug,b.slug])}}>
    <span className="gr-brand">{cat}</span><strong>{a.brand} {a.name} <em>vs</em> {b.brand} {b.name}</strong>
   </button>)}</div>
  </section>}
  <p className="auto-editorial-note">The comparison uses manufacturer-published specifications and launch prices. Only products in the same category can be compared.</p>
 </div>
}
