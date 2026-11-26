import topics from './topics.json'
import fieldNotes from './field-notes.json'
import { score, type Entry, type Media, type Section } from '../lib/model'

const catalog = [
 ['Smartphones','fold','Screen|Ease of use|Battery','Nova X1|Lumen Fold|Nova Air|Lumen Go',17999,'Try your most-used apps one-handed and check continuity between displays.'],
 ['Computers','laptop','Display|Connectivity|Serviceability','AeroBook Pro 14|Arc Mini|AeroBook Studio|Arc Desk',38999,'Connect your normal peripherals and check which ports stay accessible.'],
 ['Audio','audio','Comfort|Controls|Portability','SonicWave ANC 500|EchoBeat Mini|SonicWave Studio|EchoBeat Travel',3999,'Evaluate seal with glasses on and use physical controls without looking.'],
 ['Wearables','watch','Fit|Readability|Battery','PulseFit Active|Tempo Loop|PulseFit Trail|Tempo Day',2499,'Adjust the strap after exercise and check whether type is readable outdoors.'],
 ['Tablets','fold','Screen|Accessories|Portability','VisionTab Ultra|FrameNote 10|VisionTab Air|FrameNote Canvas',13999,'Open a long document beside a browser and try writing a paragraph.'],
 ['Cameras','desk','Controls|Connectivity|Portability','OrbitCam 360|FrameArc Pocket|OrbitCam Scout|FrameArc Studio',12999,'Try switching between stills and video while holding the device.'],
 ['Smart Home','desk','Setup|Compatibility|Controls','Hearth Lamp|Nestline Sensor|Hearth Hub|Nestline Relay',699,'Disconnect the internet and check which routines continue running.'],
 ['Gaming','laptop','Controls|Display|Battery','ArcPlay Pocket|PixelDeck One|ArcPlay Glide|PixelDeck Dock',6999,'Reach both shoulder controls while holding the device at your normal viewing angle.'],
 ['Lifestyle','desk','Build|Portability|Connectivity','VoltDrive Power 20K|FieldCharge Slim|VoltDrive Nano|FieldCharge Desk',799,'Check input profiles against the charger and cables you already use.'],
 ['Emerging Technology','chip','Setup|Controls|Compatibility','Prism Key|Vector Lens|Prism Pad|Vector Beacon',5999,'Try one established workflow and see which features depend on a network connection.'],
] as const
const stores = ['Amazon India','Flipkart','Croma','Reliance Digital','Vijay Sales','Tata Cliq','JioMart','Poorvika']
const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const path = (section: Section, title: string) => '/' + section + '/' + slug(title) + '/'
export const sample: Entry[] = []
function add(section: Section,title: string,summary: string,category: string,image?: Media,extra: Partial<Entry> = {}) {
 sample.push({id:section+':'+slug(title),section,slug:slug(title),title,summary,category,tags:[category],image,
 language:'en',author:'RealVibeSpot Editorial',date:'2026-11-26',updated:'2026-11-26',demo:true,aiAssisted:true,
 status:'approved',verification:'illustrative',license:'Original sample copy',body:[],sources:[],links:[],currency:'INR',...extra})
}
for (const [i,[title,c,img,summary]] of topics.entries()) add('news',title,summary,c,img as Media,{
 body:[['The idea',summary],[fieldNotes[i][0],fieldNotes[i][1]]],
})
for (const c of new Set(topics.map(topic=>topic[1]))) add('categories',c,'Explore editorial explainers, product examples and buying guides about '+c.toLowerCase()+'.',c,topics.find(topic=>topic[1]===c)?.[2] as Media)
for (const title of stores) add('stores',title,'Example retailer directory entry. Confirm current returns, shipping and warranty terms with the retailer.','Retailers')
for (const [i,[c,img,metrics,names,base,tip]] of catalog.entries()){
 const titles=names.split('|')
 for (const [j,title] of titles.entries()){
  const criteria=metrics.split('|').map((name,k)=>({name,weight:[45,35,20][k],score:70+(i*9+j*7+k*11)%25}))
  const focus=criteria[j%3].name
  const shared={brand:title.match(/^[A-Z][a-z]+/)?.[0] ?? title,price:base+j*Math.round(base*.11),criteria,score:score(criteria),
   specifications:{'Form factor':j%2?'Compact concept':'Standard concept','Design focus':focus,'Independent test data':'Unavailable'}}
  const product=path('products',title), deal=path('deals',title), review=path('reviews',title)
  const store=stores[(i+j)%8]
  add('products',title,'A fictional design concept with an emphasis on '+focus.toLowerCase()+'.',c,img,{...shared,links:[deal,...(i<6?[review]:[])]})
  add('deals',title,'An illustrative price listing for '+title+'.',c,img,{
   brand:shared.brand,price:shared.price,store:slug(store),links:[product,path('stores',store),...(i<6?[review]:[])],
   body:[['Availability and terms','Stock, shipping, expiry, coupons and historical selling prices are unavailable for this fictional offer.']]})
  if(i<6) add('reviews',title,'A sample specification analysis of '+title+' and its emphasis on '+focus.toLowerCase()+'.',c,img,{
   ...shared,links:[product,deal,path('compare',titles[0]+' vs '+titles[1])],body:[
    ['Use case',tip],['Strength','The concept centres on '+focus.toLowerCase()+' with a '+shared.specifications['Form factor'].toLowerCase()+'.'],
    ['Limitations','Independent testing would need to establish '+criteria[(j+1)%3].name.toLowerCase()+' before drawing a performance conclusion.'],
    ['Buying verdict','At the illustrative price, consider how often you would use the main feature. Compare '+titles[(j+1)%4]+' if your routine has different priorities.'],
   ]})
 }
 const compare=(pair:string[])=>add('compare',pair.join(' vs '),'Compare two fictional profiles by specifications and weighted criteria.',c,img,{links:pair.map(t=>path('products',t))})
 compare(titles.slice(0,2))
 if(i<2) compare(titles.slice(2))
}
const guides=['How to choose a smartphone','What to look for in a laptop','Choosing wireless headphones','How to choose a smartwatch','Buying a tablet for work and play','Choosing a portable camera','Understanding home Wi-Fi','Choosing a gaming display','Understanding power banks','Evaluating emerging gadgets']
for (const [i,title] of guides.entries()){
 const [c,img,,names,,tip]=catalog[i]
 add('guides',title,tip,c,img,{links:names.split('|').slice(0,2).map(t=>path('products',t)),body:[['Start with your routine',tip],['Check the full cost','Include accessories, setup and maintenance. Compare the usable features against your budget.']]})
 const [video,vc,vm,summary]=topics[i]
 add('videos',video,'An illustrated storyboard for a short technology explainer.',vc,vm as Media,{links:[path('news',video)],body:[['Opening sequence',summary],['Format','This preview includes an editorial still and storyboard.']]})
}
const collections=['Gadgets You Never Knew Existed','Amazing Finds Under ₹999','Smart Home Essentials','Future Technology','Innovative Desk Accessories','Travel Gadgets','Premium Lifestyle Products','Useful Everyday Products','Gifts for Technology Lovers','Gaming Essentials','Sustainable Technology','Emerging Innovations']
for(const [i,title] of collections.entries()){
 const [c,img,,names]=catalog[[9,6,6,9,1,8,3,2,5,7,1,0][i]]
 add('discover',title,'Discover fictional product ideas and compare what each design prioritizes.',c,img,{links:names.split('|').slice(0,i===1?3:4).map(t=>path('products',t))})
}
export const community = sample.filter(e=>e.section==='reviews').slice(0,20).map((e,i)=>({
 id:'sample-'+e.slug,product:e.slug,demo:true as const,rating:3+i%3,
 text:['Example feedback about the setup and control placement.','Example feedback about legibility in typical light.','Example feedback about portability and carrying accessories.'][i%3],
}))
