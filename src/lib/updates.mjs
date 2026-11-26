import { z } from 'zod'

const https = z.url({ protocol: /^https$/ })
const source = z.object({
 name: z.string().trim().min(1).max(80),
 url: https,
})
// Locally hosted, reuse-licensed photograph with attribution metadata.
const photo = z.object({
 path: z.string().regex(/^\/media\/[a-z0-9/_-]+\.(?:jpe?g|png|webp)$/),
 alt: z.string().trim().min(1).max(200),
 creator: z.string().trim().min(1).max(120),
 sourceUrl: https,
 licenseName: z.string().trim().min(1).max(40),
 licenseUrl: https,
 note: z.string().trim().max(160).optional(),
})
// Official trailer hosted on YouTube; embedded only after the visitor presses play.
const trailer = z.object({
 youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
 channel: z.string().trim().min(1).max(100),
 title: z.string().trim().min(1).max(200),
})
const update = z.object({
 title: z.string().trim().min(1).max(150),
 summary: z.string().trim().min(1).max(500),
 date: z.iso.date(),
 source,
 kind: z.enum(['car','bike']).optional(),
 brand: z.string().trim().min(1).max(60).optional(),
 price: z.string().trim().min(1).max(80).optional(),
 photo: photo.optional(),
 topic: z.enum(['AI','Gadgets','Telecom','Gaming','Science','Business','Policy','Mobile','Cricket','Football','Hockey','Badminton','Tennis','Chess','Motorsport','Athletics','Olympic sports','Other','OS','Apps','Developer','Security','Open source']).optional(),
})
const upcoming = z.object({
 model: z.string().trim().min(1).max(100),
 brand: z.string().trim().min(1).max(60),
 kind: z.enum(['car','bike']),
 expected: z.string().trim().min(1).max(40),
 note: z.string().trim().min(1).max(160),
 source,
})
const movie = z.object({
 title: z.string().trim().min(1).max(150),
 date: z.iso.date(),
 channel: z.enum(['theatre','ott']),
 venue: z.string().trim().min(1).max(100),
 language: z.string().trim().min(1).max(40).optional(),
 genres: z.array(z.string().trim().min(1).max(30)).max(4).optional(),
 summary: z.string().trim().min(1).max(240).optional(),
 trailer: trailer.optional(),
 source,
})
export const updatesSchema = z.object({
 mobile: z.array(update).max(100),
 tech: z.array(update).max(100).default([]),
 sports: z.array(update).max(100).default([]),
 software: z.array(update).max(100).default([]),
 automobiles: z.array(update).max(100),
 upcomingVehicles: z.array(upcoming).max(60).default([]),
 movies: z.array(movie).max(300),
})
