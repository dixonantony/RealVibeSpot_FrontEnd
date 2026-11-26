'use client'

import { useMemo, useRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import { CalendarDays, CalendarPlus, Check, Clapperboard, ExternalLink, Film, MapPin, Play, Plus, Search, Tv } from 'lucide-react'
import type { MovieRelease, Trailer } from '../content/updates'

type Props = {
 thisWeek: MovieRelease[]
 comingSoon: MovieRelease[]
 weekLabel: string
 today: string
}
type Filter = 'all'|'theatre'|'ott'

const filters:{id:Filter;label:string}[]=[
 {id:'all',label:'All releases'},
 {id:'theatre',label:'In theatres'},
 {id:'ott',label:'On streaming'},
]
const dateLabel = new Intl.DateTimeFormat('en-IN',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'})
const longDate = new Intl.DateTimeFormat('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
const formatDate = (date:string) => dateLabel.format(new Date(date+'T00:00:00Z'))
const idFor = (release:MovieRelease) => (release.title+'-'+release.date).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const channelLabel = (release:MovieRelease) => release.channel==='theatre'?'In theatres':'Streaming'

function daysBetween(from:string,to:string){
 return Math.round((Date.parse(to+'T00:00:00Z')-Date.parse(from+'T00:00:00Z'))/86400000)
}
function countdown(release:MovieRelease,today:string){
 const days=daysBetween(today,release.date)
 if(days<=0)return release.channel==='theatre'?'Now showing':'Streaming now'
 if(days===1)return 'Tomorrow'
 return 'In '+days+' days'
}

/* ---------- local watchlist ---------- */
const watchKey='rvs:watchlist'
const watchEvent='rvs-watchlist'
const readWatch=()=>{try{return localStorage.getItem(watchKey)??'[]'}catch{return '[]'}}
function subscribeWatch(callback:()=>void){
 window.addEventListener(watchEvent,callback)
 window.addEventListener('storage',callback)
 return ()=>{window.removeEventListener(watchEvent,callback);window.removeEventListener('storage',callback)}
}
function parseWatch(raw:string):string[]{
 try{const value:unknown=JSON.parse(raw);return Array.isArray(value)?value.filter((x):x is string=>typeof x==='string'&&/^[a-z0-9-]{1,200}$/.test(x)):[]}catch{return []}
}
function useWatchlist(){
 const raw=useSyncExternalStore(subscribeWatch,readWatch,()=>'[]')
 const ids=useMemo(()=>parseWatch(raw),[raw])
 const toggle=(id:string)=>{
  const current=parseWatch(readWatch())
  const next=current.includes(id)?current.filter(x=>x!==id):[id,...current]
  try{localStorage.setItem(watchKey,JSON.stringify(next));window.dispatchEvent(new Event(watchEvent))}catch{}
 }
 return {ids,toggle}
}

function WatchButton({release,watch}:{release:MovieRelease;watch:ReturnType<typeof useWatchlist>}){
 const id=idFor(release)
 const saved=watch.ids.includes(id)
 return <button type="button" className="mv-watch" aria-pressed={saved} onClick={()=>watch.toggle(id)} aria-label={(saved?'Remove ':'Add ')+release.title+(saved?' from':' to')+' watchlist'}>
  {saved?<Check size={16} aria-hidden="true"/>:<Plus size={16} aria-hidden="true"/>}{saved?'On watchlist':'Watchlist'}
 </button>
}

/* ---------- add to calendar (.ics, all-day) ---------- */
function calendarHref(release:MovieRelease){
 const start=release.date.replaceAll('-','')
 const end=new Date(release.date+'T00:00:00Z');end.setUTCDate(end.getUTCDate()+1)
 const escape=(value:string)=>value.replace(/[\\;,]/g,match=>'\\'+match).replace(/\n/g,'\\n')
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//RealVibeSpot//Release guide//EN','BEGIN:VEVENT',
  'UID:'+idFor(release)+'@realvibespot','DTSTAMP:'+start+'T000000Z',
  'DTSTART;VALUE=DATE:'+start,'DTEND;VALUE=DATE:'+end.toISOString().slice(0,10).replaceAll('-',''),
  'SUMMARY:'+escape(release.title+' ('+channelLabel(release)+')'),
  'LOCATION:'+escape(release.venue),'DESCRIPTION:'+escape('Release details: '+release.source.url),
  'END:VEVENT','END:VCALENDAR'].join('\r\n')
 return 'data:text/calendar;charset=utf-8,'+encodeURIComponent(ics)
}

/* ---------- artwork ---------- */
const thumb=(trailer:Trailer)=>'https://i.ytimg.com/vi/'+trailer.youtubeId+'/hqdefault.jpg'

function IllustrativeArt({release}:{release:MovieRelease}){
 const initials=release.title.split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase()
 return <div className={'mv-art-fallback mv-art-'+release.channel} aria-hidden="true">
  <span className="mv-art-mark">{initials}</span>
  <span className="mv-art-caption">Illustrative art</span>
 </div>
}

function TrailerPlayer({release,playing,onPlay}:{release:MovieRelease;playing:boolean;onPlay:()=>void}){
 const trailer=release.trailer
 if(!trailer)return <div className="mv-player mv-player-empty"><IllustrativeArt release={release}/><p>No official trailer has been published for this release yet.</p></div>
 if(playing)return <div className="mv-player">
  <iframe
   key={trailer.youtubeId}
   src={'https://www.youtube-nocookie.com/embed/'+trailer.youtubeId+'?autoplay=1&rel=0&modestbranding=1'}
   title={trailer.title}
   allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
   referrerPolicy="strict-origin-when-cross-origin"
   allowFullScreen
  />
 </div>
 return <div className="mv-player">
  <Image src={thumb(trailer)} alt="" width={480} height={360} unoptimized loading="eager"/>
  <button type="button" className="mv-player-play" onClick={onPlay} aria-label={'Play trailer: '+release.title}>
   <span><Play size={30} fill="currentColor" aria-hidden="true"/></span>
   <strong>Play trailer</strong>
  </button>
  <p className="mv-player-credit">Official trailer · {trailer.channel} · plays from YouTube</p>
 </div>
}

function ReleaseCard({release,today,watch,onTrailer}:{release:MovieRelease;today:string;watch:ReturnType<typeof useWatchlist>;onTrailer:(release:MovieRelease)=>void}){
 return <article className="mv-card">
  <div className="mv-card-art">
   {release.trailer?<>
    <Image src={thumb(release.trailer)} alt="" width={480} height={360} unoptimized/>
    <button type="button" className="mv-card-play" onClick={()=>onTrailer(release)} aria-label={'Play '+release.title+' trailer'}><Play size={18} fill="currentColor" aria-hidden="true"/> Trailer</button>
   </>:<IllustrativeArt release={release}/>}
   <span className={'mv-badge mv-badge-'+release.channel}>{release.channel==='theatre'?<Film size={13} aria-hidden="true"/>:<Tv size={13} aria-hidden="true"/>}{channelLabel(release)}</span>
  </div>
  <div className="mv-card-body">
   <p className="mv-card-when"><time dateTime={release.date}>{formatDate(release.date)}</time><span>{countdown(release,today)}</span></p>
   <h3>{release.title}</h3>
   <p className="mv-card-meta">{[release.language,...(release.genres??[])].filter(Boolean).join(' · ')}</p>
   {release.summary&&<p className="mv-card-summary">{release.summary}</p>}
   <p className="mv-card-venue"><MapPin size={14} aria-hidden="true"/>{release.venue}</p>
   <div className="mv-card-actions">
    <WatchButton release={release} watch={watch}/>
    <a className="mv-icon-link" href={calendarHref(release)} download={idFor(release)+'.ics'} aria-label={'Add '+release.title+' to calendar'} title="Add to calendar"><CalendarPlus size={17} aria-hidden="true"/></a>
    <a className="mv-icon-link" href={release.source.url} target="_blank" rel="noopener noreferrer" aria-label={'See '+release.title+' details at '+release.source.name} title={release.source.name}><ExternalLink size={16} aria-hidden="true"/></a>
   </div>
  </div>
 </article>
}

export function MovieHub({thisWeek,comingSoon,weekLabel,today}:Props){
 const [query,setQuery]=useState('')
 const [filter,setFilter]=useState<Filter>('all')
 const [language,setLanguage]=useState('all')
 const all=useMemo(()=>[...thisWeek,...comingSoon],[thisWeek,comingSoon])
 const withTrailers=all.filter(release=>release.trailer)
 const [selectedId,setSelectedId]=useState(()=>idFor(withTrailers[0]??all[0]??{title:'none',date:'',channel:'theatre',venue:'',source:{name:'',url:''}}))
 const [playing,setPlaying]=useState(false)
 const playerRef=useRef<HTMLElement>(null)
 const watch=useWatchlist()
 const featured=all.find(release=>idFor(release)===selectedId)
 const languages=[...new Set(all.map(release=>release.language).filter((x):x is string=>Boolean(x)))].toSorted()
 const search=query.trim().toLocaleLowerCase()
 const matches=(release:MovieRelease)=>
  (filter==='all'||release.channel===filter)&&
  (language==='all'||release.language===language)&&
  [release.title,release.venue,release.language??'',...(release.genres??[])].some(value=>value.toLocaleLowerCase().includes(search))
 const weekMatches=thisWeek.filter(matches)
 const comingMatches=comingSoon.filter(matches)
 const comingByDate=Object.entries(Object.groupBy(comingMatches,release=>release.date))
 const watched=all.filter(release=>watch.ids.includes(idFor(release)))

 const playTrailer=(release:MovieRelease)=>{
  setSelectedId(idFor(release));setPlaying(true)
  playerRef.current?.scrollIntoView({behavior:'smooth',block:'start'})
 }

 return <div className="movie-hub mv">
  <section className="mv-hero" aria-labelledby="movies-title" ref={playerRef}>
   <div className="mv-hero-head">
    <p className="mv-kicker"><Clapperboard size={17} aria-hidden="true"/> REEL GUIDE</p>
    <h1 id="movies-title">Find your next movie night.</h1>
    <p>Watch the trailers, see what&apos;s new in theatres and on streaming, and plan the week.</p>
   </div>
   {featured?<div className="mv-stage">
    <div className="mv-stage-main">
     <TrailerPlayer release={featured} playing={playing} onPlay={()=>setPlaying(true)}/>
     <div className="mv-stage-info">
      <p className="mv-stage-label"><span>{channelLabel(featured)}</span>{countdown(featured,today)}</p>
      <h2>{featured.title}</h2>
      <p className="mv-stage-meta">{[featured.language,...(featured.genres??[])].filter(Boolean).join(' · ')}</p>
      {featured.summary&&<p className="mv-stage-summary">{featured.summary}</p>}
      <p className="mv-stage-detail"><CalendarDays size={16} aria-hidden="true"/><time dateTime={featured.date}>{longDate.format(new Date(featured.date+'T00:00:00Z'))}</time></p>
      <p className="mv-stage-detail"><MapPin size={16} aria-hidden="true"/>{featured.venue}</p>
      <div className="mv-stage-actions">
       <WatchButton release={featured} watch={watch}/>
       <a className="mv-ghost" href={calendarHref(featured)} download={idFor(featured)+'.ics'}><CalendarPlus size={16} aria-hidden="true"/> Add to calendar</a>
       <a className="mv-ghost" href={featured.source.url} target="_blank" rel="noopener noreferrer" aria-label={'Release details for '+featured.title+' at '+featured.source.name}>{featured.source.name} <ExternalLink size={14} aria-hidden="true"/></a>
      </div>
     </div>
    </div>
    {withTrailers.length>1&&<aside className="mv-upnext" aria-labelledby="up-next-title">
     <h2 id="up-next-title">Up next</h2>
     <ol>{withTrailers.filter(release=>idFor(release)!==selectedId).slice(0,6).map(release=><li key={idFor(release)}>
      <button type="button" onClick={()=>{setSelectedId(idFor(release));setPlaying(true)}}>
       <span className="mv-upnext-thumb"><Image src={thumb(release.trailer!)} alt="" width={160} height={120} unoptimized/><Play size={18} fill="currentColor" aria-hidden="true"/></span>
       <span className="mv-upnext-copy"><strong><span className="sr-only">Play trailer: </span>{release.title}</strong><span>{channelLabel(release)} · {formatDate(release.date)}</span></span>
      </button>
     </li>)}</ol>
    </aside>}
   </div>:<div className="mv-player-empty mv-stage-empty"><Film size={28} aria-hidden="true"/><p>No releases have been added for this week yet.</p></div>}
  </section>

  <div className="mv-toolbar">
   <div className="movie-search">
    <Search size={19} aria-hidden="true"/>
    <input type="search" aria-label="Search movie releases" placeholder="Search title, platform, language or genre" value={query} onChange={event=>setQuery(event.target.value)}/>
    {query&&<button type="button" aria-label="Clear movie search" onClick={()=>setQuery('')}>×</button>}
   </div>
   <div className="movie-filters" role="group" aria-label="Filter movie releases">
    {filters.map(item=><button type="button" key={item.id} aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}</button>)}
   </div>
   {languages.length>1&&<label className="mv-language">Language
    <select value={language} onChange={event=>setLanguage(event.target.value)}>
     <option value="all">All languages</option>
     {languages.map(item=><option key={item} value={item}>{item}</option>)}
    </select>
   </label>}
  </div>

  {watched.length>0&&<section className="mv-section mv-watchlist" aria-labelledby="watchlist-title">
   <div className="mv-section-head"><h2 id="watchlist-title">Your watchlist</h2><p>Saved in this browser</p></div>
   <ul>{watched.map(release=><li key={idFor(release)}><strong>{release.title}</strong><span>{formatDate(release.date)} · {release.venue}</span><span className="mv-pill">{countdown(release,today)}</span></li>)}</ul>
  </section>}

  <section className="mv-section" aria-labelledby="weekly-releases-title">
   <div className="mv-section-head">
    <h2 id="weekly-releases-title">Out this week</h2>
    <p>{weekLabel}</p>
   </div>
   <p className="movie-result-count" role="status" aria-live="polite">
    {weekMatches.length} {weekMatches.length===1?'release':'releases'} {search||filter!=='all'||language!=='all'?'match':'listed'}
   </p>
   {weekMatches.length?<div className="mv-grid">{weekMatches.map(release=><ReleaseCard key={idFor(release)} release={release} today={today} watch={watch} onTrailer={playTrailer}/>)}</div>
    :<p className="movie-empty">No releases this week match those filters. Try another title, language or release type.</p>}
  </section>

  {comingSoon.length>0&&<section className="mv-section" aria-labelledby="coming-soon-title">
   <div className="mv-section-head"><h2 id="coming-soon-title">Coming soon</h2><p>Confirmed dates for the next few weeks</p></div>
   {comingByDate.length?<ol className="mv-timeline">{comingByDate.map(([date,releases])=><li key={date}>
    <p className="mv-timeline-date"><time dateTime={date}><span>{new Intl.DateTimeFormat('en-IN',{month:'short',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'))}</span><strong>{date.slice(8)}</strong></time></p>
    <div className="mv-grid mv-grid-compact">{releases!.map(release=><ReleaseCard key={idFor(release)} release={release} today={today} watch={watch} onTrailer={playTrailer}/>)}</div>
   </li>)}</ol>:<p className="movie-empty">No upcoming releases match those filters.</p>}
  </section>}

  <p className="movie-art-note">Trailers are official uploads embedded from YouTube and load only when you press play. Thumbnails are served by YouTube. Dates come from the linked sources and can change; check the source for tickets and availability. This guide does not publish ratings.</p>
 </div>
}
