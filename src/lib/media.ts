import type { Media, MediaAsset } from './model'
const alts: Record<Media,string> = {
 chip:'A graphite processor surrounded by green circuitry',
 fold:'A lavender foldable phone opened above a purple plinth',
 audio:'Cream over-ear headphones against a green studio backdrop',
 laptop:'A graphite laptop with a blue abstract screen',
 watch:'A dark smartwatch on warm stone',
 desk:'A compact speaker and desk lamp against an apricot backdrop',
}
export const asset = (id: Media): MediaAsset => ({id,path:'/media/'+id+'.webp',alt:alts[id],creator:'OpenAI ImageGen',license:'Original generated illustration',aiGenerated:true})