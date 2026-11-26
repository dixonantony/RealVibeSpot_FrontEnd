'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Bike, CalendarClock, Car, ExternalLink, IndianRupee } from 'lucide-react'
import type { AutomobileUpdate, UpcomingVehicle, UpdatePhoto } from '../content/updates'

const dateLabel = new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const formatDate = (date:string) => dateLabel.format(new Date(date+'T00:00:00Z'))
type Tab = 'all'|'car'|'bike'
const tabs:{id:Tab;label:string}[]=[{id:'all',label:'All news'},{id:'car',label:'Cars'},{id:'bike',label:'Bikes'}]

function Credit({photo}:{photo:UpdatePhoto}){
 return <figcaption className="au-credit">
  Photo: <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">{photo.creator}</a>
  {' · '}<a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.licenseName}</a>
  {photo.note&&<> · {photo.note}</>}
 </figcaption>
}

function StoryPhoto({story,size}:{story:AutomobileUpdate;size:'lead'|'card'|'thumb'}){
 if(!story.photo)return <div className={'au-photo au-photo-'+size+' au-photo-fallback'} aria-hidden="true">{story.kind==='bike'?<Bike size={size==='thumb'?22:44}/>:<Car size={size==='thumb'?22:44}/>}</div>
 return <figure className={'au-photo au-photo-'+size}>
  <Image src={story.photo.path} alt={story.photo.alt} width={1280} height={853} unoptimized loading={size==='lead'?'eager':'lazy'}/>
  {size!=='thumb'&&<Credit photo={story.photo}/>}
 </figure>
}

function Meta({story}:{story:AutomobileUpdate}){
 return <p className="au-meta">
  {story.brand&&<span className="au-brand">{story.brand}</span>}
  <time dateTime={story.date}>{formatDate(story.date)}</time>
  {story.price&&<span className="au-price"><IndianRupee size={12} aria-hidden="true"/>{story.price.replace(/^₹\s?/,'')}</span>}
 </p>
}

export function AutomobileHub({stories,upcoming}:{stories:AutomobileUpdate[];upcoming:UpcomingVehicle[]}){
 const [tab,setTab]=useState<Tab>('all')
 const visible=stories.filter(story=>tab==='all'||(story.kind??'car')===tab)
 const lead=visible.find(story=>story.photo)??visible[0]
 const rest=visible.filter(story=>story!==lead)
 const side=rest.slice(0,4), more=rest.slice(4)
 const upcomingVisible=upcoming.filter(item=>tab==='all'||item.kind===tab)

 return <div className="automotive-hub au">
  <header className="au-masthead">
   <div>
    <p className="auto-kicker"><Car size={17} aria-hidden="true"/> DRIVE DESK</p>
    <h1 id="automotive-title">Driven by what&apos;s next.</h1>
    <p className="auto-cover-intro">The latest car and bike launches, with prices, powertrains and links to the original reports.</p>
   </div>
   <nav className="au-tabs" aria-label="Motoring sections">
    {tabs.map(item=><button type="button" key={item.id} aria-pressed={tab===item.id} onClick={()=>setTab(item.id)}>{item.label}</button>)}
   </nav>
  </header>

  {lead?<section className="au-lead-grid" aria-label="Top stories">
   <article className="au-lead">
    <StoryPhoto story={lead} size="lead"/>
    <div className="au-lead-copy">
     <p className="auto-lead-label">LATEST LAUNCH</p>
     <h2>{lead.title}</h2>
     <Meta story={lead}/>
     <p className="auto-lead-summary">{lead.summary}</p>
     <a href={lead.source.url} target="_blank" rel="noopener noreferrer">Read the original report at {lead.source.name} <ExternalLink size={15} aria-hidden="true"/></a>
    </div>
   </article>
   {side.length>0&&<aside className="au-side" aria-labelledby="au-latest">
    <h2 id="au-latest">Latest</h2>
    <ol>{side.map(story=><li key={story.date+story.title}>
     <StoryPhoto story={story} size="thumb"/>
     <div><Meta story={story}/><h3><a href={story.source.url} target="_blank" rel="noopener noreferrer">{story.title}<span className="sr-only"> (opens {story.source.name})</span></a></h3></div>
    </li>)}</ol>
   </aside>}
  </section>:<p className="auto-empty">No motoring updates in this section yet.</p>}

  {more.length>0&&<section className="au-more" aria-labelledby="more-auto-stories">
   <div className="auto-detail-heading"><p className="eyebrow">From the road</p><h2 id="more-auto-stories">More launches &amp; news</h2></div>
   <div className="au-card-grid">{more.map(story=><article key={story.date+story.title} className="au-card">
    <StoryPhoto story={story} size="card"/>
    <div className="au-card-body">
     <Meta story={story}/>
     <h3>{story.title}</h3>
     <p>{story.summary}</p>
     <a href={story.source.url} target="_blank" rel="noopener noreferrer">Read at {story.source.name} <ExternalLink size={14} aria-hidden="true"/></a>
    </div>
   </article>)}</div>
  </section>}

  {upcomingVisible.length>0&&<section className="au-upcoming" aria-labelledby="upcoming-title">
   <div className="auto-detail-heading"><p className="eyebrow"><CalendarClock size={15} aria-hidden="true"/> Launch calendar</p><h2 id="upcoming-title">Upcoming launches</h2></div>
   <div className="au-table-wrap" tabIndex={0} role="region" aria-labelledby="upcoming-title">
    <table>
     <thead><tr><th scope="col">Model</th><th scope="col">Type</th><th scope="col">Expected</th><th scope="col">What we know</th><th scope="col">Source</th></tr></thead>
     <tbody>{upcomingVisible.map(item=><tr key={item.brand+item.model}>
      <th scope="row"><span>{item.brand}</span> {item.model}</th>
      <td>{item.kind==='bike'?'Bike':'Car'}</td>
      <td><strong>{item.expected}</strong></td>
      <td>{item.note}</td>
      <td><a href={item.source.url} target="_blank" rel="noopener noreferrer">{item.source.name}<span className="sr-only"> on {item.model}</span></a></td>
     </tr>)}</tbody>
    </table>
   </div>
   <p className="auto-editorial-note">Expected timings are reported estimates and can change.</p>
  </section>}

  <p className="auto-editorial-note">Source-linked news and launch coverage. This page does not present independent road-test results. Prices are ex-showroom starting prices as reported at launch.</p>
 </div>
}
