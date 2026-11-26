import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { indiaPhones } from '../../../../content/india-phones'
import { siteOrigin } from '../../../../lib/config'
import { PhonePhotoImage } from '../../../../components/phone-photo-image'

export const dynamicParams=false
export function generateStaticParams(){return indiaPhones.map(({slug})=>({slug}))}

type Props={params:Promise<{slug:string}>}
function phoneFor(slug:string){return indiaPhones.find(phone=>phone.slug===slug)}

export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params
 const phone=phoneFor(slug)
 if(!phone)return {}
 const title=phone.brand+' '+phone.name+' specifications'
 const description=phone.summary+' Manufacturer availability reference checked '+phone.checkedOn+'.'
 return {title,description,alternates:{canonical:siteOrigin?new URL('/mobile/model/'+phone.slug+'/',siteOrigin).href:undefined}}
}

export default async function MobileModelPage({params}:Props){
 const {slug}=await params
 const phone=phoneFor(slug)
 if(!phone)notFound()
 return <article className={'mobile-phone-page phone-brand-'+phone.brand.toLowerCase()}>
  <nav className="phone-breadcrumb" aria-label="Breadcrumb">
   <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/mobile/">Mobile</Link><span aria-hidden="true">/</span><span>{phone.brand} {phone.name}</span>
  </nav>

  <section className="phone-profile-hero">
   <div className="phone-profile-copy">
    <p className="phone-profile-kicker">{phone.brand} · Phone profile</p>
    <h1>{phone.name}</h1>
    <p className="phone-profile-summary">{phone.summary}</p>
    <p className="phone-india-status"><span aria-hidden="true"/> Listed on the India product site · checked {phone.checkedOn}</p>
    <div className="phone-profile-actions">
     <a className="phone-primary-link" href={phone.indiaUrl} target="_blank" rel="noopener noreferrer">India product page <span aria-hidden="true">↗</span></a>
     {phone.specsUrl!==phone.indiaUrl&&<a href={phone.specsUrl} target="_blank" rel="noopener noreferrer">Manufacturer specifications</a>}
    </div>
   </div>
   <div className="phone-profile-art">
    {phone.photo?<PhonePhotoImage photo={phone.photo} variant="profile"/>:<div role="img" aria-label={'Illustrative phone silhouette for '+phone.brand+' '+phone.name}><span className="phone-device phone-device-profile"><span className="phone-screen"/></span><span className="phone-visual-glow"/></div>}
   </div>
  </section>

  <nav className="phone-spec-nav" aria-label="On this page">
   <a href="#at-a-glance">At a glance</a><a href="#full-specifications">Full specifications</a><a href="#india-availability">India availability</a>
  </nav>

  <section id="at-a-glance" className="phone-glance">
   <div className="phone-section-heading"><p className="eyebrow">Quick overview</p><h2>At a glance</h2></div>
   <dl className="phone-glance-grid">{phone.keySpecs.map(spec=><div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl>
  </section>

  <section id="full-specifications" className="phone-full-specs">
   <div className="phone-section-heading"><p className="eyebrow">Manufacturer-sourced</p><h2>Full specifications</h2></div>
   <div className="phone-spec-groups">{phone.groups.map((group,index)=><section className="phone-spec-group" id={'spec-'+index} key={group.name}>
    <h3>{group.name}</h3>
    <dl>{group.specs.map(spec=><div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl>
   </section>)}</div>
  </section>

  <aside id="india-availability" className="phone-availability-note">
   <h2>India availability</h2>
   <p>This model is listed on the manufacturer’s India website as of {phone.checkedOn}. This page does not track store inventory, local stock, or changing prices.</p>
   <a href={phone.indiaUrl} target="_blank" rel="noopener noreferrer">Check the official India product page <span aria-hidden="true">↗</span></a>
  </aside>
  <p className="phone-back-link"><Link href="/mobile/">← Browse all phones</Link></p>
 </article>
}
