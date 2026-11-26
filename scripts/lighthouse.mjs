import { spawn } from 'node:child_process'
import { mkdir,writeFile } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from '@playwright/test'
import lighthouse from 'lighthouse'

const origin='http://127.0.0.1:4174'
const server=spawn(process.execPath,['scripts/preview.mjs'],{env:{...process.env,PORT:'4174'},stdio:'inherit'})
let chrome
try{
 for(let i=0;i<50;i++){
  if(await fetch(origin).then(r=>r.ok,()=>false))break
  if(i===49)throw new Error('Static preview did not start')
  await delay(200)
 }
 const port=Number(process.env.CHROME_DEBUG_PORT??9222)
 chrome=await chromium.launch({args:['--remote-debugging-port='+port],timeout:20000})
 await mkdir('lighthouse-results',{recursive:true})
 for(const [name,route] of [['home','/'],['article','/news/the-quiet-revolution-inside-your-next-computer/'],['deals','/deals/']]){
  const result=await lighthouse(origin+route,{port,logLevel:'error',output:'html'})
  if(!result)throw new Error('Lighthouse returned no result')
  await writeFile('lighthouse-results/'+name+'.html',result.report)
  const {categories,audits}=result.lhr
  const summary={scores:Object.fromEntries(Object.entries(categories).map(([key,category])=>[key,Math.round(category.score*100)])),
   lcp:audits['largest-contentful-paint']?.numericValue,cls:audits['cumulative-layout-shift']?.numericValue,
   tbt:audits['total-blocking-time']?.numericValue}
  await writeFile('lighthouse-results/'+name+'.json',JSON.stringify(summary,null,2))
  console.log(name,summary)
 }
}finally{
 await chrome?.close()
 server.kill()
}
