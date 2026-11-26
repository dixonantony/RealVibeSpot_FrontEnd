'use client'
import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search } from 'lucide-react'
import { Card, type CardItem } from './cards'
import { href, sections } from '../lib/model'

type Item = CardItem & { brand?:string; date:string }
const defaults={q:'',category:'',brand:'',price:'',rating:'',sort:'',type:''}
function QueryFilters({setFilters,setPage,setReady}:{
 setFilters:(filters:typeof defaults)=>void;setPage:(page:number)=>void;setReady:(ready:boolean)=>void
}){
 const query=useSearchParams()
 useEffect(()=>{
  setFilters({q:query.get('q')??'',category:query.get('category')??'',brand:query.get('brand')??'',price:query.get('price')??'',rating:query.get('rating')??'',sort:query.get('sort')??'',type:query.get('type')??''})
  setPage(Math.max(1,Number(query.get('page'))||1))
  setReady(true)
 },[query,setFilters,setPage,setReady])
 return null
}
export function Explorer({items, search=false}: {items:Item[];search?:boolean}){
 const [filters,set]=useState(defaults)
 const [page,setPage]=useState(1)
 const [ready,setReady]=useState(false)
 function update(next:typeof defaults,nextPage=1) {
  set(next);setPage(nextPage)
  const p=new URLSearchParams()
  for(const [k,v] of Object.entries(next)) if(v)p.set(k,v)
  if(nextPage>1)p.set('page',String(nextPage))
  history.replaceState(null,'',location.pathname+(p.size?'?'+p:'')+location.hash)
 }
 const options=(key:'category'|'brand'|'section')=>Array.from(new Set(items.map(row=>row[key]).filter((value): value is NonNullable<Item[typeof key]>=>Boolean(value)))).sort()
 const terms=filters.q.trim().toLowerCase().split(/\s+/)
 const matching=items.filter(e=>terms.every(t=>[e.title,e.summary,e.category,e.brand].join(' ').toLowerCase().includes(t))
  && (!filters.category||e.category===filters.category) && (!filters.type||e.section===filters.type) && (!filters.brand||e.brand===filters.brand)
  && (!filters.price||(e.currency==='INR'&&e.price!==undefined&&e.price<=Number(filters.price)))
  && (!filters.rating||(e.score!==undefined&&e.score>=Number(filters.rating))))
 if(filters.sort==='price')matching.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity))
 if(filters.sort==='rating')matching.sort((a,b)=>(b.score??-1)-(a.score??-1))
 if(filters.sort==='newest')matching.sort((a,b)=>b.date.localeCompare(a.date))
 if(filters.sort==='title')matching.sort((a,b)=>a.title.localeCompare(b.title))
 const perPage=12, pages=Math.max(1,Math.ceil(matching.length/perPage)), current=Math.min(pages,page)
 const select=(key:keyof typeof defaults,label:string,choices:[string,string][])=> <label key={key}>{label}<select disabled={!ready} value={filters[key]} onChange={e=>update({...filters,[key]:e.target.value})}><option value="">Any</option>{choices.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
 const suggestions=filters.q && matching.slice(0,5)
 return <>
 <Suspense fallback={null}><QueryFilters setFilters={set} setPage={setPage} setReady={setReady}/></Suspense>
 <form className="filters" role="search" onSubmit={e=>e.preventDefault()}>
  <label className="filter-search">{search?'Search RealVibeSpot':'Search this section'}
   <span className="search-input"><Search size={19} aria-hidden="true"/><input type="search" disabled={!ready} maxLength={120} value={filters.q} onChange={e=>update({...filters,q:e.target.value})} placeholder="Try wireless headphones" list={search?'explorer-suggestions':undefined}/></span>
  </label>
  {search&&<datalist id="explorer-suggestions">{suggestions&&suggestions.map(item=><option key={href(item)} value={item.title}/>)}</datalist>}
  {options('category').length>1&&select('category','Category',options('category').map(v=>[v,v]))}
  {search&&select('type','Content type',options('section').map(v=>[v, sections[v as keyof typeof sections]??v]))}
  {options('brand').length>0&&select('brand','Brand',options('brand').map(v=>[v,v]))}
  {items.some(x=>x.price!==undefined)&&select('price','Maximum price',[['999','₹999'],['5000','₹5,000'],['20000','₹20,000'],['50000','₹50,000']])}
  {items.some(x=>x.score!==undefined)&&select('rating','Minimum sample score',[['70','70'],['80','80'],['90','90']])}
  {select('sort','Sort by',[['newest','Newest'],['title','Title'],['price','Lowest price'],['rating','Highest score']])}
  <button className="control" type="button" disabled={!ready} onClick={()=>update(defaults)}>Clear filters</button>
 </form>
 <p role="status" className="muted result-count">{matching.length} {matching.length===1?'result':'results'}</p>
 {matching.length?<div className="card-grid">{matching.slice((current-1)*perPage,current*perPage).map(item=><Card key={href(item)} entry={item}/>)}</div>:<div className="empty"><h2>No matching entries</h2><p>Try a different term or clear your filters.</p></div>}
 {pages>1&&<nav className="pagination" aria-label="Results pages">
  <button className="control" disabled={!ready||current===1} onClick={()=>update(filters,current-1)}>Previous</button>
  <span>Page {current} of {pages}</span>
  <button className="control" disabled={!ready||current===pages} onClick={()=>update(filters,current+1)}>Next</button>
 </nav>}
 </>
}