import { z } from 'zod'

const https = z.url({ protocol: /^https$/ })
const source = z.object({
 name: z.string().trim().min(1).max(80),
 url: https,
})
const update = z.object({
 title: z.string().trim().min(1).max(150),
 summary: z.string().trim().min(1).max(500),
 date: z.iso.date(),
 source,
})
const movie = z.object({
 title: z.string().trim().min(1).max(150),
 date: z.iso.date(),
 channel: z.enum(['theatre','ott']),
 venue: z.string().trim().min(1).max(100),
 source,
})
export const updatesSchema = z.object({
 mobile: z.array(update).max(100),
 automobiles: z.array(update).max(100),
 movies: z.array(movie).max(300),
})
