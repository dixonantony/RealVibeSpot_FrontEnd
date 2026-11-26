import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { DealsDirectory } from '../../components/deals-directory'
import { Comparator } from '../../components/compare'
import { Explorer } from '../../components/explorer'
import { AutomobileNews, MovieReleases, EditorialUpdates } from '../../components/updates'
import { MobileDirectory } from '../../components/mobile-directory'
import { Shelf } from '../../components/cards'
import { list } from '../../lib/content'
import { sections } from '../../lib/model'
import { siteOrigin } from '../../lib/config'

const updatesSections={mobile:'Mobile',automobiles:'Automobiles',movies:'Movies'} as const
const sectionTitles={...sections,...updatesSections}
type Directory = keyof typeof sectionTitles
const descriptions:Record<Directory,string>={
 news:'Clear reporting and explainers on the technology shaping everyday life.',
 reviews:'Explore specifications, design choices and the trade-offs behind a product.',
 deals:'Browse illustrative prices by category, brand and budget.',
 compare:'Compare up to three products in the same category.',
 discover:'Curated collections of interesting technology and design ideas.',
 guides:'Practical criteria to help you choose your next device.',
 products:'Browse fictional product concepts and compare their specifications.',
 categories:'Explore a subject across articles, reviews and shopping discovery.',
 stores:'Browse retailer profiles and associated sample listings.',
 videos:'Visual storyboards and editorial previews.',
 mobile:'Browse smartphones listed on official India product pages, with source-linked specifications.',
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
  <EditorialUpdates section="mobile"/>
 </div>
 if(section==='automobiles') return <div className="section-directory section-automobiles">
  <AutomobileNews/>
 </div>
 if(section==='movies') return <div className="section-directory section-movies">
  <MovieReleases/>
 </div>
 const items=list(section)
 if(section==='deals')return <DealsDirectory items={items} stores={list('stores')}/>
 return <div className={'section-directory section-'+section}>
  <div className="page-intro"><p className="eyebrow"><Link href="/">Home</Link> / {sections[section]}</p><h1>{sections[section]}</h1><p>{descriptions[section]}</p></div>
  {section==='compare'&&<Comparator products={list('products')}/>}
  {section==='news'&&<><Shelf title="The Daily Vibe" items={items.slice(0,4)}/><div className="actions"><Link href="/categories/">Browse topics</Link><Link href="/videos/">Related video previews</Link><Link href="#directory">Article archive</Link></div></>}
  {section==='reviews'&&<div className="actions"><Link href="/guides/">Buying guides</Link><Link href="/compare/">Popular comparisons</Link><Link href="/products/">Browse products</Link></div>}
  <section id="directory" className="shelf"><h2>{section==='compare'?'Popular comparisons':'Browse '+sections[section].toLowerCase()}</h2><Explorer items={items}/></section>
 </div>
}