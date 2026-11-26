import latest from './india-phones-latest.json'
export type PhoneSpec = { label: string; value: string }
export type PhoneSpecGroup = { name: string; specs: PhoneSpec[] }
export type PhonePhoto = {
 path: string
 alt: string
 creator: string
 sourceUrl: string
 licenseName: string
 licenseUrl: string
}
export type IndiaPhone = {
 slug: string
 brand: string
 name: string
 category: string
 summary: string
 photo?: PhonePhoto
 indiaUrl: string
 specsUrl: string
 checkedOn: string
 /** India launch date, YYYY-MM-DD */
 launched?: string
 /** Official India starting price in INR, when the manufacturer states one */
 priceFrom?: number
 keySpecs: PhoneSpec[]
 groups: PhoneSpecGroup[]
}

const checkedOn = '2026-11-26'

const curated: IndiaPhone[] = [
 {
  slug: 'vivo-x500-pro-max', brand: 'vivo', name: 'X500 Pro Max', category: 'Camera flagship', launched: '2026-11-26',
  summary: 'A large-screen flagship with a 200 MP telephoto camera and a 7,800 mAh battery.',
  indiaUrl: 'https://www.vivo.com/in/products/x500-pro-max',
  specsUrl: 'https://www.vivo.com/in/products/param/x500-pro-max', checkedOn,
  keySpecs: [
   {label:'Display',value:'6.85″ AMOLED · 1–144 Hz'},
   {label:'Chipset',value:'MediaTek Dimensity 9600 Pro'},
   {label:'Rear cameras',value:'50 MP main · 50 MP ultra-wide · 200 MP telephoto'},
   {label:'Battery',value:'7,800 mAh · 90 W wired'},
  ],
  groups: [
   {name:'Network & launch',specs:[
    {label:'Availability',value:'Listed on vivo India'},
    {label:'Network',value:'5G, dual nano-SIM'},
    {label:'Availability checked',value:checkedOn},
   ]},
   {name:'Body',specs:[
    {label:'Dimensions',value:'163.32 × 76.82 × 7.95 mm (Eternal Black); 8.12 mm (Apex Orange)'},
    {label:'Weight',value:'225 g (Eternal Black); 229 g (Apex Orange)'},
    {label:'Protection',value:'IP68 / IP69'},
   ]},
   {name:'Display',specs:[
    {label:'Type',value:'AMOLED'},
    {label:'Size',value:'6.85 inches'},
    {label:'Resolution',value:'1440 × 3168 pixels'},
    {label:'Refresh rate',value:'Adaptive 1–144 Hz'},
   ]},
   {name:'Platform & memory',specs:[
    {label:'Operating system',value:'Android 17 · OriginOS 7'},
    {label:'Chipset',value:'MediaTek Dimensity 9600 Pro · 2 nm'},
    {label:'Memory',value:'12 GB RAM'},
    {label:'Storage',value:'256 GB or 512 GB · UFS 4.1'},
   ]},
   {name:'Cameras',specs:[
    {label:'Main',value:'50 MP · f/1.57 · OIS'},
    {label:'Ultra-wide',value:'50 MP · f/2.0'},
    {label:'Telephoto',value:'200 MP · f/2.67 · OIS'},
    {label:'Front',value:'50 MP autofocus'},
   ]},
   {name:'Battery & charging',specs:[
    {label:'Capacity',value:'7,800 mAh typical'},
    {label:'Wired charging',value:'90 W FlashCharge'},
    {label:'Wireless charging',value:'40 W FlashCharge'},
   ]},
   {name:'Connectivity',specs:[
    {label:'Wi-Fi',value:'2.4 GHz, 5 GHz and 6 GHz'},
    {label:'Bluetooth',value:'6.0'},
    {label:'USB',value:'USB Type-C 3.2'},
    {label:'NFC',value:'Supported'},
   ]},
  ],
 },
 {
  slug: 'vivo-x500', brand: 'vivo', name: 'X500', category: 'Flagship', launched: '2026-11-26',
  summary: 'A 6.59-inch flagship with a 144 Hz display and a 7,500 mAh battery.',
  photo: {
   path: '/media/phones/vivo-x500.jpg',
   alt: 'vivo X500 displaying its model and device details',
   creator: '茅野ふたば',
   sourceUrl: 'https://commons.wikimedia.org/wiki/File:VIVO_X500.jpg',
   licenseName: 'CC BY-SA 4.0',
   licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  indiaUrl: 'https://www.vivo.com/in/products/x500',
  specsUrl: 'https://www.vivo.com/in/products/param/x500', checkedOn,
  keySpecs: [
   {label:'Display',value:'6.59″ AMOLED · 144 Hz'},
   {label:'Chipset',value:'MediaTek Dimensity 9600M'},
   {label:'Rear cameras',value:'50 MP main · 50 MP ultra-wide · 64 MP telephoto'},
   {label:'Battery',value:'7,500 mAh · 90 W wired'},
  ],
  groups: [
   {name:'Network & launch',specs:[
    {label:'Availability',value:'Listed on vivo India'},
    {label:'Network',value:'5G, dual nano-SIM'},
    {label:'Availability checked',value:checkedOn},
   ]},
   {name:'Body',specs:[
    {label:'Dimensions',value:'157.01 × 74.49 × 8.15 mm'},
    {label:'Weight',value:'211 g (Ember Red); 213 g (Titanium Black)'},
    {label:'Protection',value:'IP68 / IP69'},
   ]},
   {name:'Display',specs:[
    {label:'Type',value:'Flexible AMOLED'},
    {label:'Size',value:'6.59 inches'},
    {label:'Resolution',value:'1260 × 2750 pixels'},
    {label:'Refresh rate',value:'144 Hz'},
   ]},
   {name:'Platform & memory',specs:[
    {label:'Operating system',value:'Android 17 · OriginOS 7'},
    {label:'Chipset',value:'MediaTek Dimensity 9600M · 3 nm'},
    {label:'Memory',value:'12 GB RAM'},
    {label:'Storage',value:'256 GB · UFS 4.1'},
   ]},
   {name:'Cameras',specs:[
    {label:'Main',value:'50 MP · f/1.68 · OIS'},
    {label:'Ultra-wide',value:'50 MP · f/2.0'},
    {label:'Telephoto',value:'64 MP · f/2.55 · OIS'},
    {label:'Front',value:'50 MP autofocus'},
   ]},
   {name:'Battery & charging',specs:[
    {label:'Capacity',value:'7,500 mAh typical'},
    {label:'Wired charging',value:'90 W FlashCharge'},
   ]},
   {name:'Connectivity',specs:[
    {label:'Wi-Fi',value:'2.4 GHz, 5 GHz and 6 GHz'},
    {label:'Bluetooth',value:'6.0'},
    {label:'USB',value:'USB Type-C 3.2'},
    {label:'NFC',value:'Supported'},
   ]},
  ],
 },
 {
  slug: 'xiaomi-17-ultra', brand: 'Xiaomi', name: '17 Ultra', category: 'Camera flagship',
  summary: 'A photography-focused flagship with Leica cameras and continuous optical zoom.',
  photo: {
   path: '/media/phones/xiaomi-17-ultra.jpg',
   alt: 'Xiaomi 17 Ultra displaying HyperOS and device details',
   creator: '茅野ふたば',
   sourceUrl: 'https://commons.wikimedia.org/wiki/File:Xiaomi_17_Ultra.jpg',
   licenseName: 'CC BY-SA 4.0',
   licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  indiaUrl: 'https://www.mi.com/in/product/xiaomi-17-ultra/',
  specsUrl: 'https://www.mi.com/in/product/xiaomi-17-ultra/', checkedOn,
  keySpecs: [
   {label:'Display',value:'6.9″ LTPO AMOLED · 1–120 Hz'},
   {label:'Chipset',value:'Snapdragon 8 Elite Gen 5'},
   {label:'Rear cameras',value:'50 MP main · 50 MP ultra-wide · 200 MP telephoto'},
   {label:'Battery',value:'6,000 mAh · 90 W wired · 50 W wireless'},
  ],
  groups: [
   {name:'Network & launch',specs:[
    {label:'Availability',value:'Listed in Xiaomi India’s phone lineup'},
    {label:'Network',value:'5G'},
    {label:'Availability checked',value:checkedOn},
   ]},
   {name:'Display',specs:[
    {label:'Type',value:'LTPO AMOLED'},
    {label:'Size',value:'6.9 inches'},
    {label:'Refresh rate',value:'Adaptive 1–120 Hz'},
    {label:'Peak brightness',value:'3,500 nits (manufacturer-rated peak)'},
   ]},
   {name:'Platform & memory',specs:[
    {label:'Chipset',value:'Snapdragon 8 Elite Gen 5 · 3 nm'},
    {label:'Memory type',value:'LPDDR5X'},
    {label:'Storage type',value:'UFS 4.1'},
   ]},
   {name:'Cameras',specs:[
    {label:'Main',value:'50 MP · 1-inch-class sensor · OIS'},
    {label:'Ultra-wide',value:'50 MP · 115° field of view'},
    {label:'Telephoto',value:'200 MP · continuous optical zoom from 75–100 mm · OIS'},
    {label:'Front',value:'50 MP autofocus'},
   ]},
   {name:'Battery & charging',specs:[
    {label:'Capacity',value:'6,000 mAh'},
    {label:'Wired charging',value:'90 W HyperCharge'},
    {label:'Wireless charging',value:'50 W HyperCharge'},
   ]},
   {name:'Protection',specs:[
    {label:'Dust and water resistance',value:'IP66 / IP68 / IP69'},
   ]},
  ],
 },
 {
  slug: 'redmi-note-17-pro-max-5g', brand: 'REDMI', name: 'Note 17 Pro Max 5G', category: 'Long battery life',
  summary: 'A large-screen 5G phone built around a 10,000 mAh battery and 100 W charging.',
  indiaUrl: 'https://www.mi.com/in/product/redmi-note-17-pro-max-5g/',
  specsUrl: 'https://www.mi.com/in/product/redmi-note-17-pro-max-5g/', checkedOn,
  keySpecs: [
   {label:'Display',value:'6.83″ AMOLED · 1.5K · up to 120 Hz'},
   {label:'Chipset',value:'Snapdragon 6 Gen 5'},
   {label:'Rear camera',value:'50 MP main camera'},
   {label:'Battery',value:'10,000 mAh · 100 W wired'},
  ],
  groups: [
   {name:'Network & launch',specs:[
    {label:'Availability',value:'Listed in Xiaomi India’s phone lineup'},
    {label:'Network',value:'5G'},
    {label:'Availability checked',value:checkedOn},
   ]},
   {name:'Display',specs:[
    {label:'Type',value:'AMOLED'},
    {label:'Size',value:'6.83 inches'},
    {label:'Resolution class',value:'1.5K'},
    {label:'Refresh rate',value:'Up to 120 Hz'},
    {label:'Peak brightness',value:'3,500 nits (manufacturer-rated peak)'},
   ]},
   {name:'Platform & memory',specs:[
    {label:'Chipset',value:'Snapdragon 6 Gen 5 · 4 nm'},
    {label:'Memory type',value:'LPDDR5X'},
    {label:'Storage type',value:'UFS 4.1'},
   ]},
   {name:'Cameras',specs:[
    {label:'Main',value:'50 MP · f/1.5'},
    {label:'Front',value:'32 MP'},
    {label:'Video',value:'4K recording with electronic and optical image stabilization'},
   ]},
   {name:'Battery & charging',specs:[
    {label:'Capacity',value:'10,000 mAh'},
    {label:'Wired charging',value:'100 W HyperCharge'},
    {label:'Reverse charging',value:'27 W wired'},
   ]},
   {name:'Protection',specs:[
    {label:'Dust and water resistance',value:'IP66 / IP68 / IP69 / IP69K'},
    {label:'Front glass',value:'Corning Gorilla Glass Victus 2'},
   ]},
  ],
 },
 {
  slug: 'iphone-18-pro', brand: 'Apple', name: 'iPhone 18 Pro', category: 'Pro camera system',
  summary: 'Apple’s 6.3-inch Pro model with an A20 Pro chip and three 48 MP rear cameras.',
  photo: {
   path: '/media/phones/iphone-18-pro.jpg',
   alt: 'Silver iPhone 18 Pro photographed from the rear',
   creator: 'Olgierd Rudak',
   sourceUrl: 'https://commons.wikimedia.org/wiki/File:Apple_iPhone_18_Pro_(2026-11-13)_2.jpg',
   licenseName: 'CC BY-SA 4.0',
   licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  indiaUrl: 'https://www.apple.com/in/iphone-18-pro/',
  specsUrl: 'https://www.apple.com/in/iphone-18-pro/specs/', checkedOn,
  keySpecs: [
   {label:'Display',value:'6.3″ Super Retina XDR OLED · ProMotion up to 120 Hz'},
   {label:'Chipset',value:'Apple A20 Pro'},
   {label:'Rear cameras',value:'48 MP Main · 48 MP Ultra Wide · 48 MP Telephoto'},
   {label:'Video playback',value:'Up to 34 hours (Apple rating)'},
  ],
  groups: [
   {name:'Network & launch',specs:[
    {label:'Availability',value:'Listed on Apple India'},
    {label:'Network',value:'5G'},
    {label:'Availability checked',value:checkedOn},
   ]},
   {name:'Body',specs:[
    {label:'Weight',value:'211 g'},
    {label:'Materials',value:'Aluminium unibody · Ceramic Shield front and back'},
    {label:'Water resistance',value:'IP68 (IEC 60529)'},
   ]},
   {name:'Display',specs:[
    {label:'Type',value:'Super Retina XDR OLED'},
    {label:'Size',value:'6.3 inches'},
    {label:'Resolution',value:'2622 × 1206 pixels at 460 ppi'},
    {label:'Refresh rate',value:'ProMotion up to 120 Hz'},
   ]},
   {name:'Platform & memory',specs:[
    {label:'Chip',value:'Apple A20 Pro'},
    {label:'Storage',value:'256 GB, 512 GB, 1 TB or 2 TB'},
   ]},
   {name:'Cameras',specs:[
    {label:'Main',value:'48 MP Fusion · variable aperture · sensor-shift OIS'},
    {label:'Ultra-wide',value:'48 MP Fusion · 120° field of view'},
    {label:'Telephoto',value:'48 MP Fusion · 4× optical / 8× optical-quality zoom'},
    {label:'Front',value:'18 MP Center Stage camera with autofocus'},
   ]},
   {name:'Battery & charging',specs:[
    {label:'Video playback',value:'Up to 34 hours (Apple rating)'},
    {label:'Fast charging',value:'Up to 50% in around 15 minutes with a compatible 60 W adapter or higher'},
   ]},
   {name:'Connectivity',specs:[
    {label:'Cellular',value:'5G sub-6 GHz'},
    {label:'Wi-Fi',value:'Wi-Fi 7'},
    {label:'Bluetooth',value:'Bluetooth 6'},
    {label:'Connector',value:'USB-C'},
   ]},
  ],
 },
]

export const indiaPhones: IndiaPhone[] = [...(latest as IndiaPhone[]), ...curated]
