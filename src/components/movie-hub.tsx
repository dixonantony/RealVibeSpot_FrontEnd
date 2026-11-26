'use client'

import { useState } from 'react'
import { CalendarDays, Clapperboard, ExternalLink, Film, MapPin, Search } from 'lucide-react'
import type { MovieRelease } from '../content/updates'

type Props = {
 releases: MovieRelease[]
 weekLabel: string
}
type Filter = 'all'|'theatre'|'ott'

const filters:{id:Filter;label:string}[]=[
 {id:'all',label:'All releases'},
 {id:'theatre',label:'In theatres'},
 {id:'ott',label:'On streaming'},
]
const dateLabel = new Intl.DateTimeFormat('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const formatDate = (date:string) => dateLabel.format(new Date(date+'T00:00:00Z'))

function MoviePoster({release}:{release:MovieRelease}){
 const initials=release.title.split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase()
 return <div className={'movie-poster movie-poster-'+release.channel} aria-hidden="true">
  <span className="movie-poster-stamp">REALVIBESPOT · RELEASE GUIDE</span>
  <span className="movie-poster-mark">{initials}</span>
  <span className="movie-poster-title">{release.title}</span>
  <span className="movie-poster-caption">ILLUSTRATIVE ART</span>
 </div>
}

export function MovieHub({releases,weekLabel}:Props){
 const [query,setQuery]=useState('')
 const [filter,setFilter]=useState<Filter>('all')
 const featured=releases[0]
 const search=query.trim().toLocaleLowerCase()
 const matching=releases.filter(release=>
  (filter==='all'||release.channel===filter)&&
  [release.title,release.venue,release.source.name].some(value=>value.toLocaleLowerCase().includes(search))
 )

 return <div className="movie-hub">
  <section className="movie-hub-hero" aria-labelledby="movies-title">
   <div className="movie-hub-copy">
    <p className="movie-hub-kicker"><Clapperboard size={17} aria-hidden="true"/> REEL GUIDE · THIS WEEK</p>
    <h1 id="movies-title">Find your next movie night.</h1>
    <p>Browse new releases for theatres and streaming, then follow the source for details.</p>
    <div className="movie-search">
     <Search size={19} aria-hidden="true"/>
     <input type="search" aria-label="Search weekly movie releases" placeholder="Search a title, platform or city" value={query} onChange={event=>setQuery(event.target.value)}/>
     {query&&<button type="button" aria-label="Clear movie search" onClick={()=>setQuery('')}>×</button>}
    </div>
    <p className="movie-hub-note">{releases.length} source-linked {releases.length===1?'release':'releases'} · {weekLabel}</p>
   </div>
   {featured?<article className="movie-feature">
    <div className="movie-feature-art"><MoviePoster release={featured}/></div>
    <div className="movie-feature-copy">
     <p className="movie-feature-label"><span>{featured.channel==='theatre'?'In theatres':'On streaming'}</span> This week</p>
     <h2>{featured.title}</h2>
     <p className="movie-feature-detail"><CalendarDays size={16} aria-hidden="true"/><time dateTime={featured.date}>{formatDate(featured.date)}</time></p>
     <p className="movie-feature-detail"><MapPin size={16} aria-hidden="true"/>{featured.venue}</p>
     <a href={featured.source.url} target="_blank" rel="noopener noreferrer" aria-label={'See '+featured.title+' release details at '+featured.source.name}>
      Release details <ExternalLink size={15} aria-hidden="true"/>
     </a>
    </div>
   </article>:<div className="movie-feature movie-feature-empty">
    <Film size={28} aria-hidden="true"/>
    <p>No source-linked releases have been added for this week yet.</p>
   </div>}
  </section>

  <section className="movie-release-board" aria-labelledby="weekly-releases-title">
   <div className="movie-board-heading">
    <div>
     <p className="eyebrow">The weekly watchlist</p>
     <h2 id="weekly-releases-title">Releases · {weekLabel}</h2>
    </div>
    <div className="movie-filters" role="group" aria-label="Filter movie releases">
     {filters.map(item=><button type="button" key={item.id} aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}</button>)}
    </div>
   </div>
   <p className="movie-result-count" role="status" aria-live="polite">
    {matching.length} {matching.length===1?'release':'releases'} {search||filter!=='all'?'match':'listed'}
   </p>
   {matching.length?<div className="movie-release-grid">
    {matching.map(release=><article className="movie-release-card" key={release.title+release.date+release.venue}>
     <div className="movie-release-art"><MoviePoster release={release}/></div>
     <div className="movie-release-copy">
      <div className="movie-release-meta">
       <span className={'movie-channel movie-channel-'+release.channel}><Film size={14} aria-hidden="true"/>{release.channel==='theatre'?'In theatres':'On streaming'}</span>
       <time dateTime={release.date}>{formatDate(release.date)}</time>
      </div>
      <h3>{release.title}</h3>
      <p className="movie-release-venue"><MapPin size={15} aria-hidden="true"/>{release.venue}</p>
      <a href={release.source.url} target="_blank" rel="noopener noreferrer" aria-label={'See '+release.title+' details at '+release.source.name}>
       {release.source.name} <ExternalLink size={14} aria-hidden="true"/>
      </a>
     </div>
    </article>)}
   </div>:<p className="movie-empty">No releases match those filters. Try another title or release type.</p>}
  </section>

  <p className="movie-art-note">Poster-style artwork is illustrative, not official film key art. This guide lists release details and sources; it does not provide ratings or confirm ticket and streaming availability.</p>
 </div>
}
