import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check, ExternalLink, Scale, TriangleAlert } from 'lucide-react'
import { comparableGadgets, findGadget, reviewGadgets } from '../../../content/india-gadgets'
import { PhonePhotoImage } from '../../../components/phone-photo-image'
import { siteOrigin } from '../../../lib/config'

export const dynamicParams=false
// Static export needs at least one route, so an empty catalogue renders a single holding page.
export function generateStaticParams(){return reviewGadgets.length?reviewGadgets.map(({slug})=>({slug})):[{slug:'coming-soon'}]}
type Props={params:Promise<{slug:string}>}
const inr=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0})

export async function generateMetadata({params}:Props):Promise<Metadata>{
 const item=findGadget((await params).slug)
 if(!item)return {}
 return {title:item.brand+' '+item.name+' review and specifications',description:item.summary,alternates:{canonical:siteOrigin?new URL(item.href,siteOrigin).href:undefined}}
}

export default async function GadgetPage({params}:Props){
 const slug=(await params).slug
 const item=findGadget(slug)
 if(!item&&slug==='coming-soon')return <section className="gp"><h1>Gadget reviews are on the way</h1><p className="muted">New spec reviews appear here as they are published.</p><p className="phone-back-link"><Link href="/reviews/">← Reviews</Link></p></section>
 if(!item)notFound()
 const rivals=comparableGadgets.filter(other=>other.category===item.category&&other.slug!==item.slug)
 return <article className="gp">
  <nav className="phone-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/reviews/">Reviews</Link><span aria-hidden="true">/</span><span>{item.brand} {item.name}</span></nav>
  <section className="gp-hero">
   <div className="gp-copy">
    <p className="eyebrow">{item.category} · Spec review</p>
    <h1>{item.brand} {item.name}</h1>
    <p className="gp-summary">{item.summary}</p>
    {item.priceInr&&<p className="gp-price">{inr.format(item.priceInr)} <small>{item.priceNote}</small></p>}
    <div className="phone-profile-actions gp-actions">
     <a className="phone-primary-link" href={item.officialUrl} target="_blank" rel="noopener noreferrer">{item.sourceName?'Specs: '+item.sourceName:'Official product page'} <ExternalLink size={14} aria-hidden="true"/></a>
     {rivals[0]&&<Link href={'/compare/?items='+item.slug+','+rivals[0].slug}><Scale size={15} aria-hidden="true"/> Compare with {rivals[0].name}</Link>}
    </div>
   </div>
   <div className="gp-visual">{item.photo?<PhonePhotoImage photo={item.photo} variant="profile"/>:<p className="muted">No reuse-licensed photo available yet.</p>}</div>
  </section>

  <section className="gp-verdict" aria-label="Verdict">
   <div><h2><Check size={20} aria-hidden="true"/> Strengths</h2><ul className="gr-points">{item.strengths.map(point=><li key={point}><Check size={15} aria-hidden="true"/>{point}</li>)}</ul></div>
   <div><h2><TriangleAlert size={20} aria-hidden="true"/> Before you buy</h2><ul className="gr-points gr-points-warn">{item.considerations.map(point=><li key={point}><TriangleAlert size={15} aria-hidden="true"/>{point}</li>)}</ul></div>
  </section>

  <section className="phone-full-specs">
   <div className="phone-section-heading"><p className="eyebrow">Manufacturer-sourced</p><h2>Key specifications</h2></div>
   <table className="gsm-spec"><caption className="sr-only">{item.brand} {item.name} specifications</caption><tbody>
    {item.specs.map(spec=><tr key={spec.label}><th scope="row">{spec.label}</th><td>{spec.value}</td></tr>)}
   </tbody></table>
  </section>

  {rivals.length>0&&<section className="shelf"><h2>Compare with</h2><div className="gc-presets">{rivals.slice(0,4).map(other=><Link key={other.slug} href={'/compare/?items='+item.slug+','+other.slug}>
   <span className="gr-brand">{other.brand}</span><strong>{item.name} <em>vs</em> {other.name}</strong>
  </Link>)}</div></section>}

  <p className="auto-editorial-note">This spec review is based on {item.brand}’s published specifications and launch pricing. It is not a hands-on or lab test.</p>
  <p className="phone-back-link"><Link href="/reviews/">← All reviews</Link></p>
 </article>
}
