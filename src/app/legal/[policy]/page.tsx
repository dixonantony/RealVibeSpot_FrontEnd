import { notFound } from 'next/navigation'
import { Policy } from '../../../components/policy'
import { policies } from '../../../lib/policies'
export const dynamicParams=false
export function generateStaticParams(){return Object.keys(policies).filter(id=>id!=='about'&&id!=='contact').map(policy=>({policy}))}
type Props={params:Promise<{policy:keyof typeof policies}>}
export async function generateMetadata({params}:Props){const {policy}=await params;return {title:policies[policy]?.[0],description:policies[policy]?.[1],robots:{index:false,follow:true}}}
export default async function Legal({params}:Props){const {policy}=await params;if(!Object.hasOwn(policies,policy))notFound();return <Policy id={policy}/>}
