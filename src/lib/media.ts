import type { Media, MediaAsset } from './model'

type Credit = {alt:string;creator:string;license:string;sourceUrl?:string;aiGenerated:boolean}
const generated = (alt:string):Credit => ({alt,creator:'OpenAI ImageGen',license:'Original generated illustration',aiGenerated:true})
const cc0 = (alt:string,file:string):Credit => ({alt,creator:'Wikimedia Commons contributor',license:'CC0 1.0 (public domain dedication)',sourceUrl:'https://commons.wikimedia.org/wiki/File:'+file,aiGenerated:false})

// CC0 photographs replace generated art where a suitable public-domain image exists.
const credits: Record<Media,Credit> = {
 chip: generated('A graphite processor surrounded by green circuitry'),
 fold: cc0('A smartphone with its display lit, held in a hand','Smartphone_display_screen.jpg'),
 audio: cc0('Black over-ear headphones on a yellow background','Headphones_(56330).jpg'),
 laptop: cc0('A laptop and a ruler on a wooden desk','Ruler_and_laptop_on_a_desk_(Unsplash).jpg'),
 watch: cc0('A smartwatch worn on a wrist','Smartwatch-828786.jpg'),
 desk: generated('A compact speaker and desk lamp against an apricot backdrop'),
}
export const asset = (id: Media): MediaAsset => ({id,path:'/media/'+id+'.webp',...credits[id]})
