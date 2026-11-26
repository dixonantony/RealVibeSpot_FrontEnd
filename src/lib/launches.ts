import { updates } from '../content/updates'
import { indiaPhones } from '../content/india-phones'
import { reviewGadgets } from '../content/india-gadgets'

export type LaunchKind = 'Phone'|'Gadget'|'Car'|'Bike'|'Movie'|'Streaming'|'Software'
export type Launch = {
 id:string; kind:LaunchKind; title:string; date:string; href:string; external:boolean
 image?:{src:string;alt:string}; detail?:string
}
const inr=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0})
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date())

/** Every dated launch on the site, newest first. Feeds the "New launches" block in each section. */
export function allLaunches():Launch[]{
 const now=today()
 const phones:Launch[]=indiaPhones.filter(phone=>phone.launched).map(phone=>({id:'p-'+phone.slug,kind:'Phone',title:phone.brand+' '+phone.name,date:phone.launched!,href:'/mobile/model/'+phone.slug+'/',external:false,
  image:phone.photo?{src:phone.photo.path,alt:''}:undefined,detail:phone.priceFrom?'From '+inr.format(phone.priceFrom):phone.category}))
 const gadgets:Launch[]=reviewGadgets.filter(item=>item.launched).map(item=>({id:'g-'+item.slug,kind:'Gadget',title:item.brand+' '+item.name,date:item.launched!.length===7?item.launched+'-01':item.launched!,href:item.href,external:false,
  image:item.photo?{src:item.photo.path,alt:''}:undefined,detail:item.priceInr?inr.format(item.priceInr):item.category}))
 const vehicles:Launch[]=updates.automobiles.filter(story=>story.price).map(story=>({id:'a-'+story.date+story.title,kind:story.kind==='bike'?'Bike':'Car',title:story.title,date:story.date,href:story.source.url,external:true,
  image:story.photo?{src:story.photo.path,alt:''}:undefined,detail:story.price}))
 const movies:Launch[]=updates.movies.filter(movie=>movie.date<=now).map(movie=>({id:'f-'+movie.date+movie.title,kind:movie.channel==='theatre'?'Movie':'Streaming',title:movie.title,date:movie.date,href:'/movies/',external:false,
  image:movie.trailer?{src:'https://i.ytimg.com/vi/'+movie.trailer.youtubeId+'/hqdefault.jpg',alt:''}:undefined,detail:movie.channel==='theatre'?'In theatres':movie.venue}))
 const software:Launch[]=updates.software.filter(item=>item.topic==='OS'||item.topic==='Apps'||item.topic==='Open source').map(item=>({id:'s-'+item.date+item.title,kind:'Software',title:item.title,date:item.date,href:item.source.url,external:true,detail:item.topic}))
 return [...phones,...gadgets,...vehicles,...movies,...software].filter(item=>item.date<=now).toSorted((a,b)=>b.date.localeCompare(a.date))
}
export function launchesFor(kinds?:LaunchKind[],limit=8){
 return allLaunches().filter(item=>!kinds||kinds.includes(item.kind)).slice(0,limit)
}
