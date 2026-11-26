import { CalendarDays, Car, ExternalLink, Gauge } from 'lucide-react'
import type { AutomobileUpdate } from '../content/updates'

const dateLabel = new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const formatDate = (date:string) => dateLabel.format(new Date(date+'T00:00:00Z'))

export function AutomobileHub({stories}:{stories:AutomobileUpdate[]}){
 const [featured,...more]=stories
 return <div className="automotive-hub">
  <section className="auto-cover" aria-labelledby="automotive-title">
   <div className="auto-cover-copy">
    <p className="auto-kicker"><Car size={17} aria-hidden="true"/> DRIVE DESK · INDIA</p>
    <h1 id="automotive-title">Driven by what&apos;s next.</h1>
    <p className="auto-cover-intro">New launches and powertrain shifts, with clear source links and no guesswork.</p>
    {featured?<article className="auto-lead-story">
     <p className="auto-lead-label">LATEST MOTORING UPDATE <span aria-hidden="true">·</span> <time dateTime={featured.date}>{formatDate(featured.date)}</time></p>
     <h2>{featured.title}</h2>
     <p className="auto-lead-summary">{featured.summary}</p>
     <a href={featured.source.url} target="_blank" rel="noopener noreferrer">
      Read the original report <span>{featured.source.name}</span> <ExternalLink size={15} aria-hidden="true"/>
     </a>
    </article>:<p className="auto-empty">No source-linked motoring updates have been published yet.</p>}
   </div>
   <div className="auto-cover-art" role="img" aria-label="Illustrative side profile of a generic car">
    <span className="auto-road-glow"/>
    <span className="auto-road-line"/>
    <svg viewBox="0 0 640 340" aria-hidden="true" focusable="false">
     <path className="auto-car-shadow" d="M75 270h493v21H75z"/>
     <path className="auto-car-body" d="m78 224 31-37c10-12 25-20 42-23l104-17 63-60c13-12 28-18 46-18h93c22 0 41 11 54 29l46 64 41 9c20 5 35 21 38 41l5 31c2 11-6 21-18 21h-31a48 48 0 0 0-95 0H224a48 48 0 0 0-95 0H93c-17 0-27-14-23-30z"/>
     <path className="auto-car-window" d="m271 157 55-53c10-9 22-14 37-14h44v67zm153-67h32c15 0 27 7 37 20l34 47H424z"/>
     <path className="auto-car-detail" d="m112 205 39-2m382-21 34 8"/>
     <circle className="auto-car-wheel" cx="176" cy="265" r="34"/>
     <circle className="auto-car-wheel-inner" cx="176" cy="265" r="15"/>
     <circle className="auto-car-wheel" cx="497" cy="265" r="34"/>
     <circle className="auto-car-wheel-inner" cx="497" cy="265" r="15"/>
     <path className="auto-car-light" d="m84 225 31-3-7 20H80z"/>
    </svg>
    <span className="auto-art-caption">ILLUSTRATIVE VEHICLE ART</span>
   </div>
  </section>

  {featured&&<section className="auto-story-details" aria-label="Story details">
   <div className="auto-detail-heading">
    <p className="eyebrow">The story at a glance</p>
    <h2>Launch update</h2>
   </div>
   <div className="auto-detail-facts">
    <div><span><CalendarDays size={16} aria-hidden="true"/> Reported</span><strong>{formatDate(featured.date)}</strong></div>
    <div><span><Gauge size={16} aria-hidden="true"/> Coverage</span><strong>Automotive news</strong></div>
    <div><span><ExternalLink size={16} aria-hidden="true"/> Source</span><strong>{featured.source.name}</strong></div>
   </div>
  </section>}

  {more.length>0&&<section className="auto-more-stories" aria-labelledby="more-auto-stories">
   <div className="auto-detail-heading"><p className="eyebrow">From the road</p><h2 id="more-auto-stories">More motoring updates</h2></div>
   <div className="auto-story-list">{more.map(story=><article key={story.date+story.title}>
    <time dateTime={story.date}>{formatDate(story.date)}</time>
    <h3>{story.title}</h3>
    <p>{story.summary}</p>
    <a href={story.source.url} target="_blank" rel="noopener noreferrer">Read at {story.source.name} <ExternalLink size={14} aria-hidden="true"/></a>
   </article>)}</div>
  </section>}

  <p className="auto-editorial-note">Source-linked news and launch coverage. This page does not present independent road-test results.</p>
 </div>
}
