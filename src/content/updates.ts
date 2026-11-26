import feed from './updates.json'
import { updatesSchema } from '../lib/updates.mjs'

export const updates = updatesSchema.parse(feed)
export type MovieRelease = typeof updates.movies[number]
export type AutomobileUpdate = typeof updates.automobiles[number]
export type UpcomingVehicle = typeof updates.upcomingVehicles[number]
export type UpdatePhoto = NonNullable<AutomobileUpdate['photo']>
export type Trailer = NonNullable<MovieRelease['trailer']>
