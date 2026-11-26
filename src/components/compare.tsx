'use client'
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { href, money, type Entry } from '../lib/model'
import { Picture } from './cards'
import { Share } from './preferences'

export type CompareProduct = Pick<Entry,'slug'|'section'|'title'|'image'|'price'|'currency'|'score'|'specifications'|'criteria'|'category'|'summary'|'links'>
const noSelection:string[]=[]
export function Comparator({products, initial=noSelection}: {products:CompareProduct[];initial?:string[]}){
 const [selected,setSelected]=useState(initial)
 const [query,setQuery]=useState('')
 const [different,setDifferent]=useState(false)
 const [ready,setReady]=useState(false)
 useEffect(()=>{
  function sync(){
   let saved=''
   try{saved=localStorage.getItem('rvs:compare')??''}catch{}
   const requested=new URLSearchParams(location.search).get('p')
   const ids=(requested!==null?requested.split(','):initial.length?initial:saved.split(',')).filter(Boolean)
   const matches=ids.flatMap(id=>products.find(x=>x.slug===id)??[])
   setSelected([...new Set(matches.filter(x=>x.category===matches[0]?.category).map(x=>x.slug))].slice(0,3))
   setReady(true)
  }
  sync();window.addEventListener('popstate',sync)
  return ()=>window.removeEventListener('popstate',sync)
 },[products,initial])
 const active=selected.flatMap(id=>products.find(x=>x.slug===id)??[])
 const category=active[0]?.category
 function commit(ids:string[]){
  setSelected(ids)
  try{localStorage.setItem('rvs:compare',ids.join(','))}catch{}
  const url=new URL(location.href)
  url.searchParams.set('p',ids.join(','))
  history.replaceState(null,'',url)
 }
 const specs=[...new Set(active.flatMap(p=>Object.keys(p.specifications??{})))]
 const criteria=[...new Set(active.flatMap(p=>(p.criteria??[]).map(c=>c.name)))]
 const rows=[
  {name:'Sample price',values:active.map(p=>p.price===undefined?'Unavailable':money(p.price,p.currency))},
  {name:'RealVibe Score',values:active.map(p=>p.score===undefined?'Unavailable':p.score+' / 100')},
  ...specs.map(name=>({name,values:active.map(p=>p.specifications?.[name]??'Unavailable')})),
  ...criteria.map(name=>({name,values:active.map(p=>{const c=p.criteria?.find(x=>x.name===name);return c?c.score+' / 100':'Unavailable'})})),
 ].filter(row=>!different||new Set(row.values).size>1)
 const matches=products.filter(p=>(!category||category===p.category)&&!selected.includes(p.slug)&&p.title.toLowerCase().includes(query.toLowerCase()))
 return <section className="comparison">
  <div className="filters">
   <label>Find a product<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search product names"/></label>
   <label>Add a product<select value="" disabled={!ready||active.length>=3||!matches.length} onChange={e=>commit([...selected,e.target.value])}>
    <option value="">{active.length>=3?'Three products selected':matches.length?'Choose a product':'No compatible matches'}</option>
    {matches.map(p=><option key={p.slug} value={p.slug}>{p.title}</option>)}
   </select></label>
   <label className="checkbox"><input type="checkbox" checked={different} onChange={e=>setDifferent(e.target.checked)}/>Show differences only</label>
   {active.length>0&&<button className="control" onClick={()=>commit([])}>Clear selection</button>}
  </div>
  <p className="muted" role="status">{active.length} of 3 products selected{category?' · '+category:''}. Scores and prices are illustrative.</p>
  {active.length>0&&<>
   <div className="compare-products">{active.map(p=><article key={p.slug} className="card">
    {p.image&&<div className="card-media"><Picture id={p.image}/></div>}
    <div className="card-body"><h3><a href={href(p)}>{p.title}</a></h3><p>{p.summary}</p>
    {p.score!==undefined&&<label className="compare-meter">RealVibe Score · {p.score}/100 <meter min={0} max={100} value={p.score}/></label>}
    {p.links.map(link=><p key={link}><a href={link}>{link.startsWith('/deals/')?'Related deal':'Read review'}</a></p>)}
    <button className="control" onClick={()=>commit(selected.filter(id=>id!==p.slug))}><X size={16}/>Remove {p.title}</button></div>
   </article>)}</div>
   <div className="table-wrap" tabIndex={0} role="region" aria-label="Scrollable comparison table"><table>
    <caption>Specifications and sample scores</caption>
    <thead><tr><th scope="col">Feature</th>{active.map(p=><th key={p.slug} scope="col">{p.title}</th>)}</tr></thead>
    <tbody>{rows.map(row=><tr key={row.name} className={new Set(row.values).size>1?'difference':''}><th scope="row">{row.name}</th>{row.values.map((v,i)=><td key={active[i].slug}>{v}</td>)}</tr>)}</tbody>
   </table></div>
   {different&&!rows.length&&<p>No differences in the available fields.</p>}
   <div className="actions"><Share/></div>
  </>}
 </section>
}
