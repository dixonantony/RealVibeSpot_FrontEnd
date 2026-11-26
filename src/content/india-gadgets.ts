import data from './india-gadgets.json'
import { indiaPhones } from './india-phones'
import type { PhonePhoto, PhoneSpec } from './india-phones'

export const gadgetCategories = ['Smartphones','Laptops','Wireless earbuds','Over-ear headphones','Smartwatches','Tablets','Smart TVs'] as const
export type GadgetCategory = typeof gadgetCategories[number]
export type IndiaGadget = {
 slug: string
 category: GadgetCategory
 brand: string
 name: string
 launched?: string
 priceInr?: number
 priceNote?: string
 summary: string
 officialUrl: string
 /** Set when the spec source is not the manufacturer's own page */
 sourceName?: string
 specs: PhoneSpec[]
 strengths: string[]
 considerations: string[]
 photo?: PhonePhoto
 /** Profile page for this product */
 href: string
}

const gadgets: IndiaGadget[] = (data as Omit<IndiaGadget,'href'>[]).map(item=>({...item,href:'/gadgets/'+item.slug+'/'}))

// Phones join the review and comparison tools using their manufacturer-sourced key specs.
const phones: IndiaGadget[] = indiaPhones.map(phone=>({
 slug: phone.slug, category: 'Smartphones', brand: phone.brand, name: phone.name, launched: phone.launched,
 priceInr: phone.priceFrom, priceNote: phone.priceFrom ? 'Launch price' : undefined,
 summary: phone.summary, officialUrl: phone.indiaUrl, specs: phone.keySpecs, strengths: [], considerations: [],
 photo: phone.photo, href: '/mobile/model/'+phone.slug+'/',
}))

export const reviewGadgets = gadgets
export const comparableGadgets = [...phones, ...gadgets]
export const findGadget = (slug:string) => gadgets.find(item=>item.slug===slug)
