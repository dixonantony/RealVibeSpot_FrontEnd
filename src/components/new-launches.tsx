import Image from 'next/image'
import Link from 'next/link'
import { Rocket } from 'lucide-react'
import { launchesFor, type Launch, type LaunchKind } from '../lib/launches'

const dateLabel=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',timeZone:'UTC'})
const MIN_SLOTS=4

function LaunchCard({item}:{item:Launch}){
 const body=<>
  <span className="nl-visual">{item.image?<Image src={item.image.src} alt={item.image.alt} width={320} height={240} unoptimized/>:<Rocket size={28} aria-hidden="true"/>}</span>
  <span className={'nl-kind nl-kind-'+item.kind.toLowerCase()}>{item.kind}</span>
  <strong>{item.title}</strong>
  <span className="nl-meta"><time dateTime={item.date}>{dateLabel.format(new Date(item.date+'T00:00:00Z'))}</time>{item.detail&&<> · {item.detail}</>}</span>
 </>
 return <li className="nl-card">{item.external
  ?<a href={item.href} target="_blank" rel="noopener noreferrer">{body}<span className="sr-only"> (opens source)</span></a>
  :<Link href={item.href}>{body}</Link>}</li>
}

/** "New launches" rail. Shows reserved placeholder slots until enough launches are published. */
export function NewLaunches({kinds,title='New launches',limit=8,id}:{kinds?:LaunchKind[];title?:string;limit?:number;id:string}){
 const items=launchesFor(kinds,limit)
 const slots=Math.max(0,MIN_SLOTS-items.length)
 return <section className="shelf nl" aria-labelledby={id} data-launch-slot={kinds?.join(',')??'all'}>
  <div className="section-top"><h2 id={id}><Rocket size={20} aria-hidden="true"/> {title}</h2></div>
  <ul className="nl-rail">
   {items.map(item=><LaunchCard key={item.id} item={item}/>)}
   {Array.from({length:slots},(_,index)=><li className="nl-card nl-slot" key={'slot'+index} aria-hidden={index>0||undefined}>
    <span className="nl-visual"><Rocket size={26} aria-hidden="true"/></span>
    <strong>Launch slot</strong>
    <span className="nl-meta">The next confirmed launch appears here.</span>
   </li>)}
  </ul>
 </section>
}
