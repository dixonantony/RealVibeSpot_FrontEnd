import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { DealsDirectory } from '../../components/deals-directory'
import { Explorer } from '../../components/explorer'
import { AutomobileNews, MovieReleases, EditorialUpdates } from '../../components/updates'
import { MobileDirectory } from '../../components/mobile-directory'
import { NewsDesk } from '../../components/news-desk'
import { NewLaunches } from '../../components/new-launches'
import { GadgetReviews } from '../../components/gadget-reviews'
import { GadgetCompare } from '../../components/gadget-compare'
import { comparableGadgets, reviewGadgets } from '../../content/india-gadgets'
import { Shelf } from '../../components/cards'
import { list } from '../../lib/content'
import { sections } from '../../lib/model'
import { siteOrigin } from '../../lib/config'

const updatesSections={mobile:'Mobile',automobiles:'Automobiles',movies:'Movies'} as const
const sectionTitles={...sections,...updatesSections}
type Directory = keyof typeof sectionTitles
const descriptions:Record<Directory,string>={
 news:'The day’s major tech, gadget, mobile, auto and movie news, with links to every original report.',
 reviews:'Spec reviews of laptops, earbuds, headphones, smartwatches, tablets and TVs on sale now.',
 deals:'Deals across categories, stores and budgets, with illustrative prices.',
 compare:'Compare up to three phones or gadgets side by side.',
 discover:'Curated collections of interesting technology and design ideas.',
 guides:'Practical criteria to help you choose your next device.',
 products:'Browse fictional product concepts and compare their specifications.',
 categories:'Explore a subject across articles, reviews and shopping discovery.',
 stores:'Browse retailer profiles and associated sample listings.',
 videos:'Visual storyboards and editorial previews.',
 mobile:'Browse the latest smartphones from official product pages, with source-linked specifications.',
 automobiles:'Car launches, powertrain developments and source-linked motoring coverage.',
 movies:"Explore this week's movie releases, browse by platform, and follow source-linked listings.",
}
export const dynamicParams=false
export function generateStaticParams(){return Object.keys(sectionTitles).map(section=>({section}))}
export async function generateMetadata({params}:{params:Promise<{section:Directory}>}):Promise<Metadata>{
 const {section}=await params
 return {title:sectionTitles[section],description:descriptions[section],alternates:{canonical:siteOrigin?new URL('/'+section+'/',siteOrigin).href:undefined}}
}
export default async function SectionPage({params}:{params:Promise<{section:Directory}>}){
 const {section}=await params
 if(!Object.hasOwn(sectionTitles,section))notFound()
 if(section==='mobile') return <div className="section-directory section-mobile">
  <MobileDirectory/>
  <NewLaunches id="launches-mobile" title="New phone launches" kinds={['Phone']}/>
  <EditorialUpdates section="mobile"/>
 </div>
 if(section==='automobiles') return <div className="section-directory section-automobiles">
  <AutomobileNews/>
  <NewLaunches id="launches-auto" title="New car & bike launches" kinds={['Car','Bike']}/>
 </div>
 if(section==='movies') return <div className="section-directory section-movies">
  <MovieReleases/>
  <NewLaunches id="launches-movies" title="New releases" kinds={['Movie','Streaming']}/>
 </div>
 const items=list(section)
 if(section==='news') return <div className="section-directory section-news-desk">
  <NewsDesk explainers={items}/>
  <NewLaunches id="launches-news"/>
  <section id="directory" className="shelf"><h2>Explainer archive</h2><Explorer items={items}/></section>
 </div>
 if(section==='reviews') return <div className="section-directory section-reviews-desk">
  <GadgetReviews items={reviewGadgets}/>
  <NewLaunches id="launches-reviews" title="New gadget launches" kinds={['Gadget','Phone']}/>
  <section id="directory" className="shelf"><h2>Concept product reviews (sample)</h2><Explorer items={items}/></section>
 </div>
 if(section==='compare') return <div className="section-directory section-compare">
  <div className="page-intro"><p className="eyebrow"><Link href="/">Home</Link> / Compare</p><h1>Compare</h1><p>{descriptions.compare}</p></div>
  <GadgetCompare items={comparableGadgets}/>
  <NewLaunches id="launches-compare" title="Just launched — add to a comparison" kinds={['Phone','Gadget']}/>
  <section id="directory" className="shelf"><h2>Sample concept comparisons</h2><Explorer items={items}/></section>
 </div>
 if(section==='deals')return <><DealsDirectory items={items} stores={list('stores')}/><NewLaunches id="launches-deals" title="New launches to shop" kinds={['Phone','Gadget','Car','Bike']}/></>
 return <div className={'section-directory section-'+section}>
  <div className="page-intro"><p className="eyebrow"><Link href="/">Home</Link> / {sections[section]}</p><h1>{sections[section]}</h1><p>{descriptions[section]}</p></div>
  <NewLaunches id={'launches-'+section}/>
  <section id="directory" className="shelf"><h2>{'Browse '+sections[section].toLowerCase()}</h2><Explorer items={items}/></section>
 </div>
}