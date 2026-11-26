import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clapperboard, ExternalLink, Play, Zap } from 'lucide-react'
import { updates } from '../content/updates'
import { Card } from './cards'
import type { Entry } from '../lib/model'

type Desk = 'tech'|'software'|'sports'|'mobile'|'auto'|'movies'
type Story = {
 id:string; desk:Desk; label:string; title:string; summary?:string; date:string
 source:{name:string;url:string}; image?:{src:string;alt:string;credit?:string}; trailerId?:string
}
const deskMeta:Record<Desk,{name:string;more:string;moreLabel:string}>={
 tech:{name:'Tech & Gadgets',more:'/reviews/',moreLabel:'Gadget reviews'},
 software:{name:'Software',more:'#desk-software',moreLabel:'Software desk'},
 sports:{name:'Sports',more:'#desk-sports',moreLabel:'Sports desk'},
 mobile:{name:'Mobile',more:'/mobile/',moreLabel:'Phone finder'},
 auto:{name:'Auto',more:'/automobiles/',moreLabel:'Drive desk'},
 movies:{name:'Movies & OTT',more:'/movies/',moreLabel:'Release guide'},
}
const dateLabel=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',timeZone:'UTC'})
const longDate=new Intl.DateTimeFormat('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'})
const fmt=(date:string)=>dateLabel.format(new Date(date+'T00:00:00Z'))
const slug=(value:string)=>value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')

function collect():Story[]{
 const tech=updates.tech.map(item=>({id:'t-'+slug(item.title),desk:'tech' as const,label:item.topic??'Tech',title:item.title,summary:item.summary,date:item.date,source:item.source}))
 const software=updates.software.map(item=>({id:'w-'+slug(item.title),desk:'software' as const,label:item.topic??'Software',title:item.title,summary:item.summary,date:item.date,source:item.source}))
 const sports=updates.sports.map(item=>({id:'s-'+slug(item.title),desk:'sports' as const,label:item.topic??'Sports',title:item.title,summary:item.summary,date:item.date,source:item.source}))
 const mobile=updates.mobile.map(item=>({id:'m-'+slug(item.title),desk:'mobile' as const,label:'Mobile',title:item.title,summary:item.summary,date:item.date,source:item.source}))
 const auto=updates.automobiles.map(item=>({id:'a-'+slug(item.title),desk:'auto' as const,label:item.kind==='bike'?'Bikes':'Cars',title:item.title,summary:item.summary,date:item.date,source:item.source,
  image:item.photo?{src:item.photo.path,alt:item.photo.alt,credit:item.photo.creator+' · '+item.photo.licenseName}:undefined}))
 const movies=updates.movies.map(item=>({id:'f-'+slug(item.title+item.date),desk:'movies' as const,label:item.channel==='theatre'?'In theatres':'OTT · '+item.venue,
  title:item.title+(item.channel==='theatre'?' opens in theatres':' premieres on '+item.venue),summary:item.summary,date:item.date,source:item.source,
  image:item.trailer?{src:'https://i.ytimg.com/vi/'+item.trailer.youtubeId+'/hqdefault.jpg',alt:''}:undefined,trailerId:item.trailer?.youtubeId}))
 return [...tech,...software,...sports,...mobile,...auto,...movies]
}

function Thumb({story,size}:{story:Story;size:'lead'|'card'|'mini'}){
 if(!story.image)return null
 return <figure className={'nd-thumb nd-thumb-'+size}>
  <Image src={story.image.src} alt={story.image.alt} width={size==='lead'?1280:480} height={size==='lead'?720:300} unoptimized loading={size==='lead'?'eager':'lazy'}/>
  {story.trailerId&&<span className="nd-play" aria-hidden="true"><Play size={size==='mini'?12:18} fill="currentColor"/></span>}
  {story.image.credit&&size!=='mini'&&<figcaption>{story.image.credit}</figcaption>}
 </figure>
}

function Headline({story,level=3}:{story:Story;level?:2|3}){
 const Tag=level===2?'h2':'h3'
 return <Tag><a href={story.source.url} target="_blank" rel="noopener noreferrer">{story.title}<span className="sr-only"> (opens {story.source.name})</span></a></Tag>
}
function Byline({story}:{story:Story}){
 return <p className="nd-byline"><span className={'nd-tag nd-tag-'+story.desk}>{story.label}</span><time dateTime={story.date}>{fmt(story.date)}</time><span>via {story.source.name}</span></p>
}

export function NewsDesk({explainers}:{explainers:Entry[]}){
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date())
 const stories=collect().filter(story=>story.desk!=='movies'||story.date<=today).toSorted((a,b)=>b.date.localeCompare(a.date))
 const byDesk=(desk:Desk)=>stories.filter(story=>story.desk===desk)
 const lead=stories.find(story=>story.image&&!story.trailerId)??stories[0]
 const secondary=stories.filter(story=>story!==lead&&story.desk!==lead?.desk).slice(0,4)
 const latest=stories.filter(story=>story!==lead).slice(0,8)
 const ticker=stories.slice(0,10)
 const trailers=updates.movies.filter(movie=>movie.trailer).toSorted((a,b)=>a.date.localeCompare(b.date)).slice(0,6)
 const desks:Desk[]=['tech','software','sports','mobile','auto','movies']

 return <div className="nd">
  <div className="nd-dateline"><p>{longDate.format(new Date())}</p><p className="eyebrow">RealVibeSpot News · World edition</p></div>

  {ticker.length>0&&<section className="nd-ticker" aria-label="Latest headlines">
   <strong><Zap size={15} aria-hidden="true"/> Latest</strong>
   <div className="nd-ticker-track"><ul>{[...ticker,...ticker].map((story,index)=><li key={story.id+index} aria-hidden={index>=ticker.length||undefined}>
    <a href={story.source.url} target="_blank" rel="noopener noreferrer" tabIndex={index>=ticker.length?-1:undefined}>{story.title}</a>
   </li>)}</ul></div>
  </section>}

  <nav className="nd-desks" aria-label="News desks">
   {desks.map(desk=><a key={desk} href={'#desk-'+desk} className={'nd-desk-link nd-tag-'+desk}>{deskMeta[desk].name}</a>)}
   <a href="#explainers" className="nd-desk-link">Explainers</a>
  </nav>

  <h1 className="sr-only">News</h1>
  {lead&&<section className="nd-top" aria-label="Top stories">
   <article className="nd-lead">
    <Thumb story={lead} size="lead"/>
    <Byline story={lead}/>
    <Headline story={lead} level={2}/>
    {lead.summary&&<p className="nd-summary">{lead.summary}</p>}
   </article>
   <div className="nd-secondary">{secondary.map(story=><article key={story.id}>
    <Thumb story={story} size="card"/>
    <Byline story={story}/>
    <Headline story={story}/>
   </article>)}</div>
   <aside className="nd-latest" aria-labelledby="nd-latest-title">
    <h2 id="nd-latest-title">Just in</h2>
    <ol>{latest.map(story=><li key={story.id}>
     <time dateTime={story.date}>{fmt(story.date)}</time>
     <a href={story.source.url} target="_blank" rel="noopener noreferrer">{story.title}</a>
     <span className={'nd-tag nd-tag-'+story.desk}>{story.label}</span>
    </li>)}</ol>
   </aside>
  </section>}

  {desks.map(desk=>{
   const items=byDesk(desk)
   if(!items.length)return null
   const [first,...rest]=items
   const meta=deskMeta[desk]
   return <section key={desk} id={'desk-'+desk} className={'nd-block nd-block-'+desk} aria-labelledby={'nd-'+desk+'-title'}>
    <div className="nd-block-head">
     <h2 id={'nd-'+desk+'-title'}>{meta.name}</h2>
     {meta.more.startsWith('/')&&<Link href={meta.more}>{meta.moreLabel} <ArrowRight size={15} aria-hidden="true"/></Link>}
    </div>
    <div className="nd-block-body">
     <article className="nd-block-feature">
      <Thumb story={first} size="card"/>
      <Byline story={first}/>
      <Headline story={first}/>
      {first.summary&&<p className="nd-summary">{first.summary}</p>}
     </article>
     <ul className="nd-block-list">{rest.slice(0,6).map(story=><li key={story.id}>
      <Thumb story={story} size="mini"/>
      <div><Headline story={story}/><Byline story={story}/></div>
     </li>)}</ul>
    </div>
   </section>
  })}

  {trailers.length>0&&<section className="nd-video" aria-labelledby="nd-video-title">
   <div className="nd-block-head"><h2 id="nd-video-title"><Clapperboard size={20} aria-hidden="true"/> Trailers this week</h2><Link href="/movies/">Watch on the release guide <ArrowRight size={15} aria-hidden="true"/></Link></div>
   <ul>{trailers.map(movie=><li key={movie.title}>
    <Link href="/movies/">
     <span className="nd-video-thumb"><Image src={'https://i.ytimg.com/vi/'+movie.trailer!.youtubeId+'/hqdefault.jpg'} alt="" width={480} height={360} unoptimized/><span className="nd-play" aria-hidden="true"><Play size={18} fill="currentColor"/></span></span>
     <strong>{movie.title}</strong>
     <span>{movie.channel==='theatre'?'In theatres':movie.venue} · {fmt(movie.date)}</span>
    </Link>
   </li>)}</ul>
  </section>}

  {explainers.length>0&&<section id="explainers" className="nd-block" aria-labelledby="nd-explainers-title">
   <div className="nd-block-head"><h2 id="nd-explainers-title">Explainers</h2><Link href="/categories/">Browse topics <ArrowRight size={15} aria-hidden="true"/></Link></div>
   <div className="card-grid">{explainers.slice(0,8).map(entry=><Card key={entry.id} entry={entry}/>)}</div>
  </section>}

  <p className="auto-editorial-note"><ExternalLink size={13} aria-hidden="true"/> Headlines and one-line summaries are written by RealVibeSpot. Each one links to the original report, which remains the work of its publisher.</p>
 </div>
}
