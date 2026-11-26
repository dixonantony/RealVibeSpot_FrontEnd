import Image from 'next/image'
import type { PhonePhoto } from '../content/india-phones'

type Props = {
 photo: PhonePhoto
 variant: 'card' | 'profile'
}

export function PhonePhotoImage({photo,variant}:Props){
 return <figure className={'phone-photo phone-photo-'+variant}>
  <Image src={photo.path} alt={photo.alt} width={600} height={800} unoptimized/>
  <figcaption className="phone-photo-credit">
   Photo by <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">{photo.creator}</a>
   {' · resized by Commons'}
   {' · '}<a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.licenseName}</a>
  </figcaption>
 </figure>
}
