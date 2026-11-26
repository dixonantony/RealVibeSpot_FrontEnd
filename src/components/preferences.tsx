'use client'
import { Bookmark, Heart, Moon, Sun, Monitor, Share2 } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'

export type SavedItem = {url:string;title:string;group:'Bookmarks'|'Saved products'|'Wishlist'|'Recently viewed'}
const key='rvs:library'
const event='rvs-preferences'
const empty='[]'
const read=()=>{try{return localStorage.getItem(key)??empty}catch{return empty}}
function subscribe(callback:()=>void){
 window.addEventListener(event,callback)
 window.addEventListener('storage',callback)
 return ()=>{window.removeEventListener(event,callback);window.removeEventListener('storage',callback)}
}
function parse(raw:string): SavedItem[] {
 try {const items:unknown=JSON.parse(raw);return Array.isArray(items)?items.filter(x=>x&&typeof x.url==='string'&&/^\/[a-z]+\/[a-z0-9-]+\/$/.test(x.url)&&typeof x.title==='string'&&['Bookmarks','Saved products','Wishlist','Recently viewed'].includes(x.group)):[]}
 catch{return []}
}
function write(items:SavedItem[]) { try{localStorage.setItem(key,JSON.stringify(items));window.dispatchEvent(new Event(event))}catch{} }
const useSaved=()=>parse(useSyncExternalStore(subscribe,read,()=>empty))
export function Save({item}: {item:SavedItem}){
 const saved=useSaved().some(x=>x.url===item.url&&x.group===item.group)
 const Icon=item.group==='Wishlist'?Heart:Bookmark
 return <button className="control" aria-pressed={saved} onClick={()=>{const items=parse(read());write(saved?items.filter(x=>x.url!==item.url||x.group!==item.group):[item,...items])}}>
 <Icon size={17}/>{saved?'Saved':item.group==='Wishlist'?'Add to wishlist':'Save'}</button>
}
export function Recent({url,title}:{url:string;title:string}) {
 useEffect(()=>{const items=parse(read());write([{url,title,group:'Recently viewed' as const},...items.filter(e=>e.group!=='Recently viewed'||e.url!==url)].filter((item,index,all)=>item.group!=='Recently viewed'||all.slice(0,index).filter(x=>x.group==='Recently viewed').length<12))},[url,title])
 return null
}
const themes=['system','light','dark'] as const
export function Theme(){
 const readTheme=()=>{try{return localStorage.getItem('rvs:theme')??'system'}catch{return 'system'}}
 const theme=useSyncExternalStore(subscribe,readTheme,()=> 'system')
 const Icon=theme==='dark'?Moon:theme==='light'?Sun:Monitor
 return <button className="icon-btn" aria-label={'Theme: '+theme+'. Change theme'} title={'Theme: '+theme} onClick={()=>{
  const next=themes[(themes.findIndex(x=>x===theme)+1)%themes.length]
  document.documentElement.dataset.theme=next
  try{localStorage.setItem('rvs:theme',next)}catch{}
  window.dispatchEvent(new Event(event))
 }}><Icon size={19}/></button>
}
export function Share(){
 const [status,setStatus]=useState('')
 return <><button className="control" onClick={async()=>{
  try{await navigator.clipboard.writeText(location.href);setStatus('Link copied.')}
  catch{setStatus(location.href)}
 }}><Share2 size={17}/>Copy link</button><span role="status" className="share-status">{status}</span></>
}
export function Library(){
 const items=useSaved()
 return <><p className="muted">Your saved items and preferences stay in this browser.</p>
 {(['Bookmarks','Saved products','Wishlist','Recently viewed'] as const).map(group=><section className="shelf" key={group}><h2>{group}</h2>
 {items.some(x=>x.group===group)?<ul className="saved-list">{items.filter(x=>x.group===group).map(item=><li key={item.url}><a href={item.url}>{item.title}</a><button className="control" onClick={()=>write(parse(read()).filter(x=>x.url!==item.url||x.group!==group))} aria-label={'Remove '+item.title}>Remove</button></li>)}</ul>:<p className="muted">No items yet.</p>}
 </section>)}
 <button className="control" onClick={()=>{ try{for(const k of [key,'rvs:theme','rvs:compare','rvs:watchlist'])localStorage.removeItem(k)}catch{} document.documentElement.dataset.theme='system';window.dispatchEvent(new Event(event))}}>Clear local preferences</button></>
}
