'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Battery, Camera, Cpu, ExternalLink, MapPin, Monitor, Search, Smartphone, X } from 'lucide-react'
import { indiaPhones, type IndiaPhone } from '../content/india-phones'
import { PhonePhotoImage } from './phone-photo-image'

const dateLabel = new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const brandSlug = (brand:string) => brand.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const inr = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0})
const spec = (phone:IndiaPhone,label:string) => phone.keySpecs.find(item=>item.label===label)?.value
const batteryMah = (phone:IndiaPhone) => Number((spec(phone,'Battery')??'').match(/([\d,]+)\s*mAh/)?.[1]?.replaceAll(',','')??0)
const icons:Record<string,typeof Monitor>={Display:Monitor,Chipset:Cpu,'Rear cameras':Camera,Battery}

const budgets=[{id:'all',label:'Any price',max:Infinity},{id:'30k',label:'Under ₹30,000',max:30000},{id:'60k',label:'Under ₹60,000',max:60000},{id:'100k',label:'Under ₹1,00,000',max:100000}] as const
const sorts=[{id:'latest',label:'Latest first'},{id:'price',label:'Price: low to high'},{id:'battery',label:'Biggest battery'}] as const
type Sort = typeof sorts[number]['id']

function Visual({phone}:{phone:IndiaPhone}){
 return phone.photo?<PhonePhotoImage photo={phone.photo} variant="card"/>:<div aria-hidden="true"><span className="phone-device"><span className="phone-screen"/></span><span className="phone-visual-glow"/></div>
}

export function MobileDirectory(){
 const brands=[...new Set(indiaPhones.map(phone=>phone.brand))].toSorted((a,b)=>a.localeCompare(b))
 const [brand,setBrand]=useState('all')
 const [budget,setBudget]=useState<typeof budgets[number]['id']>('all')
 const [sort,setSort]=useState<Sort>('latest')
 const [query,setQuery]=useState('')
 const [compare,setCompare]=useState<string[]>([])
 const max=budgets.find(item=>item.id===budget)!.max
 const q=query.trim().toLocaleLowerCase()
 const results=indiaPhones
  .filter(phone=>(brand==='all'||phone.brand===brand)&&(max===Infinity||(phone.priceFrom??Infinity)<=max)&&
   [phone.brand+' '+phone.name,phone.category,...phone.keySpecs.map(item=>item.value)].some(value=>value.toLocaleLowerCase().includes(q)))
  .toSorted((a,b)=>sort==='price'?(a.priceFrom??Infinity)-(b.priceFrom??Infinity):sort==='battery'?batteryMah(b)-batteryMah(a):(b.launched??'').localeCompare(a.launched??''))
 const latest=indiaPhones.toSorted((a,b)=>(b.launched??'').localeCompare(a.launched??'')).slice(0,8)
 const compared=compare.map(slug=>indiaPhones.find(phone=>phone.slug===slug)!).filter(Boolean)
 const toggleCompare=(slug:string)=>setCompare(current=>current.includes(slug)?current.filter(x=>x!==slug):current.length>=3?current:[...current,slug])
 const compareLabels=[...new Set(compared.flatMap(phone=>phone.keySpecs.map(item=>item.label)))]

 return <div className="mobile-catalog">
  <section className="mobile-hero">
   <div className="mobile-hero-copy">
    <p className="mobile-kicker"><Smartphone size={17} aria-hidden="true"/> PHONE FINDER</p>
    <h1>Find your next phone.</h1>
    <p>The latest phones, with full manufacturer specifications, launch prices and side-by-side comparison.</p>
    <Link className="mobile-hero-action" href="#india-phones">Explore {indiaPhones.length} listed models <ArrowRight size={17} aria-hidden="true"/></Link>
   </div>
   <div className="gsm-latest" aria-labelledby="latest-devices">
    <h2 id="latest-devices">Latest devices</h2>
    <ul>{latest.map(phone=><li key={phone.slug} className={'phone-brand-'+brandSlug(phone.brand)}>
     <Link href={'/mobile/model/'+phone.slug+'/'}>
      <span className="gsm-latest-visual">{phone.photo?<Image src={phone.photo.path} alt="" width={240} height={320} unoptimized/>:<span className="phone-device" aria-hidden="true"><span className="phone-screen"/></span>}</span>
      <span>{phone.brand} {phone.name}</span>
     </Link>
    </li>)}</ul>
   </div>
  </section>

  <aside className="mobile-market-note">
   <MapPin size={19} aria-hidden="true"/>
   <p><strong>Manufacturer listings checked {dateLabel.format(new Date('2026-11-26T00:00:00Z'))}.</strong> Inclusion means the model appears on the manufacturer&apos;s official site; it is not live stock confirmation. Prices are launch starting prices and can change. Photos are used where a reuse licence is available; other device artwork is illustrative.</p>
  </aside>

  <div className="gsm-layout" id="india-phones">
   <aside className="gsm-sidebar" aria-label="Phone finder">
    <div className="gsm-box">
     <h2>Brands</h2>
     <div className="gsm-brands" role="group" aria-label="Filter by brand">
      <button type="button" aria-pressed={brand==='all'} onClick={()=>setBrand('all')}>All <span>{indiaPhones.length}</span></button>
      {brands.map(item=><button type="button" key={item} aria-pressed={brand===item} onClick={()=>setBrand(item)}>{item}<span>{indiaPhones.filter(phone=>phone.brand===item).length}</span></button>)}
     </div>
    </div>
    <div className="gsm-box">
     <h2>Phone finder</h2>
     <label className="gsm-field"><span>Search specs</span>
      <span className="gsm-input"><Search size={16} aria-hidden="true"/><input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="e.g. Snapdragon, 200 MP"/></span>
     </label>
     <label className="gsm-field"><span>Budget</span>
      <select value={budget} onChange={event=>setBudget(event.target.value as typeof budget)}>{budgets.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}</select>
     </label>
     <label className="gsm-field"><span>Sort by</span>
      <select value={sort} onChange={event=>setSort(event.target.value as Sort)}>{sorts.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}</select>
     </label>
    </div>
   </aside>

   <section className="gsm-results" aria-labelledby="results-title">
    <div className="phone-brand-heading">
     <div><p className="eyebrow">Phone guide</p><h2 id="results-title">{brand==='all'?'All phones':brand}</h2></div>
     <span role="status" aria-live="polite">{results.length} {results.length===1?'model':'models'}</span>
    </div>
    {results.length?<div className="phone-grid">{results.map(phone=><article className={'phone-card phone-brand-'+brandSlug(phone.brand)} key={phone.slug}>
     <div className="phone-card-main">
      <div className="phone-card-visual"><Visual phone={phone}/></div>
      <div className="phone-card-content">
       <div className="phone-card-meta"><span>{phone.category}</span>{phone.launched&&<span>Launched {dateLabel.format(new Date(phone.launched+'T00:00:00Z'))}</span>}</div>
       <h3><Link href={'/mobile/model/'+phone.slug+'/'}>{phone.brand} {phone.name}</Link></h3>
       {phone.priceFrom&&<p className="gsm-price">From {inr.format(phone.priceFrom)}</p>}
       <ul className="gsm-quick">{phone.keySpecs.map(item=>{const Icon=icons[item.label]??Smartphone;return <li key={item.label}><Icon size={15} aria-hidden="true"/><span className="sr-only">{item.label}: </span>{item.value}</li>})}</ul>
       <div className="gsm-card-actions">
        <Link className="phone-card-cta" href={'/mobile/model/'+phone.slug+'/'}>Full specifications <ArrowRight size={16} aria-hidden="true"/></Link>
        <label className="gsm-compare-toggle"><input type="checkbox" checked={compare.includes(phone.slug)} disabled={!compare.includes(phone.slug)&&compare.length>=3} onChange={()=>toggleCompare(phone.slug)}/> Compare</label>
       </div>
      </div>
     </div>
     <a className="phone-official-link" href={phone.indiaUrl} target="_blank" rel="noopener noreferrer">Official product page <ExternalLink size={14} aria-hidden="true"/></a>
    </article>)}</div>:<p className="movie-empty">No phones match those filters.</p>}
   </section>
  </div>

  {compared.length>0&&<section className="gsm-compare" aria-labelledby="compare-phones-title">
   <div className="phone-brand-heading">
    <div><p className="eyebrow">Side by side</p><h2 id="compare-phones-title">Compare phones</h2></div>
    <button type="button" className="control" onClick={()=>setCompare([])}>Clear</button>
   </div>
   {compared.length<2?<p className="muted">Select at least one more phone to compare (up to three).</p>:
   <div className="au-table-wrap" tabIndex={0} role="region" aria-labelledby="compare-phones-title">
    <table className="gsm-compare-table">
     <thead><tr><td/>{compared.map(phone=><th scope="col" key={phone.slug}>
      <Link href={'/mobile/model/'+phone.slug+'/'}>{phone.brand} {phone.name}</Link>
      <button type="button" aria-label={'Remove '+phone.name+' from comparison'} onClick={()=>toggleCompare(phone.slug)}><X size={14} aria-hidden="true"/></button>
     </th>)}</tr></thead>
     <tbody>
      <tr><th scope="row">Launch price</th>{compared.map(phone=><td key={phone.slug}>{phone.priceFrom?inr.format(phone.priceFrom):'Not stated'}</td>)}</tr>
      {compareLabels.map(label=><tr key={label}><th scope="row">{label}</th>{compared.map(phone=><td key={phone.slug}>{spec(phone,label)??'—'}</td>)}</tr>)}
     </tbody>
    </table>
   </div>}
  </section>}
 </div>
}
