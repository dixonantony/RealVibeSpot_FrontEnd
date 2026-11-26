import { readdir,readFile,stat } from 'node:fs/promises'
import { join,resolve,sep } from 'node:path'

const root=resolve('out')
const files=(await readdir(root,{recursive:true})).filter(file=>file.endsWith('.html'))
const destinations=new Set()
for(const file of files) {
 const html=await readFile(join(root,file),'utf8')
 for(const match of html.matchAll(/\b(?:href|src)="(\/[^"#?]*)/g)) {
  if(!match[1].startsWith('//'))destinations.add(match[1])
 }
 if(!html.includes('noindex')) throw Error('Demo page lacks noindex: '+file)
}
for(const url of destinations) {
 const file=resolve(root,'.'+decodeURIComponent(url),...(url.endsWith('/')?['index.html']:[]))
 if(!file.startsWith(root+sep)||!await stat(file).then(s=>s.isFile(),()=>false)) throw Error('Missing export target: '+url)
}
const sitemap=await readFile(join(root,'sitemap.xml'),'utf8')
const feed=await readFile(join(root,'feed.xml'),'utf8')
if(sitemap.includes('<loc>')||feed.includes('<item>')) throw Error('Sample entries escaped into syndication')
console.log(files.length+' HTML files and '+destinations.size+' local targets verified')
