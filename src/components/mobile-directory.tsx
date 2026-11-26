import Link from 'next/link'
import { ArrowRight, ExternalLink, MapPin, Smartphone } from 'lucide-react'
import { indiaPhones } from '../content/india-phones'
import { PhonePhotoImage } from './phone-photo-image'

const dateLabel = new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const brandSlug = (brand:string) => brand.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')

export function MobileDirectory(){
 const brands = [...new Set(indiaPhones.map(phone=>phone.brand))]
 return <div className="mobile-catalog">
  <section className="mobile-hero">
   <div className="mobile-hero-copy">
    <p className="mobile-kicker"><Smartphone size={17} aria-hidden="true"/> PHONE FINDER</p>
    <h1>Find your next phone.</h1>
    <p>Browse real phone models listed in India, compare the specifications that matter, and follow the manufacturer&apos;s source.</p>
    <Link className="mobile-hero-action" href="#india-phones">Explore {indiaPhones.length} listed models <ArrowRight size={17} aria-hidden="true"/></Link>
   </div>
   <div className="mobile-hero-art" aria-hidden="true">
    <span className="mobile-orbit mobile-orbit-one"/>
    <span className="mobile-orbit mobile-orbit-two"/>
    <span className="phone-device phone-device-hero"><span className="phone-screen"/></span>
    <span className="phone-device phone-device-back"><span className="phone-camera-dots"/></span>
   </div>
  </section>

  <aside className="mobile-market-note">
   <MapPin size={19} aria-hidden="true"/>
   <p><strong>India availability references checked {dateLabel.format(new Date('2026-11-26T00:00:00Z'))}.</strong> Inclusion means the model appears on a manufacturer&apos;s India site; it is not live stock confirmation. Prices and local availability can change. Photos are used where a reuse license is available; other device artwork is illustrative.</p>
  </aside>

  <nav className="mobile-brand-nav" aria-label="Jump to phone brand">
   <strong>Browse brands</strong>
   {brands.map(brand=><a href={'#brand-'+brandSlug(brand)} key={brand}>{brand}<span>{indiaPhones.filter(phone=>phone.brand===brand).length}</span></a>)}
  </nav>

  <div id="india-phones" className="mobile-brand-groups">
   {brands.map(brand=>{
    const models=indiaPhones.filter(phone=>phone.brand===brand)
    return <section className="phone-brand-section" id={'brand-'+brandSlug(brand)} key={brand}>
     <div className="phone-brand-heading">
      <div><p className="eyebrow">Phone guide</p><h2>{brand}</h2></div>
      <span>{models.length} {models.length===1?'model':'models'}</span>
     </div>
     <div className="phone-grid">
      {models.map(phone=><article className={'phone-card phone-brand-'+brandSlug(phone.brand)} key={phone.slug}>
       <div className="phone-card-main">
        <div className="phone-card-visual">
         {phone.photo?<PhonePhotoImage photo={phone.photo} variant="card"/>:<div aria-hidden="true"><span className="phone-device"><span className="phone-screen"/></span><span className="phone-visual-glow"/></div>}
        </div>
        <div className="phone-card-content">
         <div className="phone-card-meta"><span>{phone.category}</span></div>
         <h3><Link href={'/mobile/model/'+phone.slug+'/'}>{phone.brand} {phone.name}</Link></h3>
         <p className="phone-card-summary">{phone.summary}</p>
         <dl className="phone-card-facts">{phone.keySpecs.map(spec=><div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl>
         <Link className="phone-card-cta" href={'/mobile/model/'+phone.slug+'/'}>Full specifications <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
       </div>
       <a className="phone-official-link" href={phone.indiaUrl} target="_blank" rel="noopener noreferrer">
        Official India product page <ExternalLink size={14} aria-hidden="true"/>
       </a>
      </article>)}
     </div>
    </section>
   })}
  </div>
 </div>
}
