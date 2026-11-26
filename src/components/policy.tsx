import { operator } from '../lib/config'
import { policies } from '../lib/policies'
import Link from 'next/link'
export function Policy({id}:{id:keyof typeof policies}){
 const [title,text]=policies[id]
 return <><div className="page-intro"><p className="eyebrow"><Link href="/">Home</Link> / About and policies</p><h1>{title}</h1></div>
 <div className="article-copy"><p className="demo">{id==='about'?'Phase 1 preview':'Draft policy template'}</p><p>{text}</p>
 {id!=='about'&&<dl className="specs">
  <div><dt>Operator</dt><dd>{operator.name??'Pending owner confirmation'}</dd></div>
  {id==='contact'&&<div><dt>Business address</dt><dd>{operator.address??'Pending owner confirmation'}</dd></div>}
  <div><dt>Contact</dt><dd>{(()=>{const email=id==='privacy'?operator.privacy:id==='removal'?operator.grievance:operator.contact;return <a href={'mailto:'+email}>{email}</a>})()}</dd></div>
  <div><dt>Effective date</dt><dd>{operator.effective??'Pending legal review'}</dd></div>
  {id==='terms'&&<div><dt>Applicable jurisdiction</dt><dd>{operator.jurisdiction??'Pending legal review'}</dd></div>}
  {id==='privacy'&&<div><dt>Retention and analytics</dt><dd>{operator.retention??'Browser preferences persist until cleared.'} {operator.analytics??'No analytics integration.'}</dd></div>}
  {id==='advertising'&&<div><dt>Advertising partners</dt><dd>{operator.advertising??'None configured'}</dd></div>}
  {id==='affiliate'&&<div><dt>Affiliate partners</dt><dd>{operator.affiliates??'None configured'}</dd></div>}
 </dl>}</div></>
}