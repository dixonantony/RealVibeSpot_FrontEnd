import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { resolve, sep, extname } from 'node:path'
import { createGzip } from 'node:zlib'
const root=resolve('out')
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json','.xml':'application/xml','.webmanifest':'application/manifest+json','.txt':'text/plain'}
const port=Number(process.env.PORT??4173)
createServer(async (req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
  let file=resolve(root,'.'+pathname)
  if (file!==root&&!file.startsWith(root+sep)) throw new Error('Outside export')
  const info=await stat(file)
  if(info.isDirectory()){
   if(!pathname.endsWith('/')){res.writeHead(308,{Location:pathname+'/'+new URL(req.url,'http://localhost').search});return res.end()}
   file=resolve(file,'index.html')
   await stat(file)
  }
  const type=extname(file)
  const compressed=['.html','.js','.css','.xml','.txt','.json','.webmanifest'].includes(type)&&/\bgzip\b/.test(req.headers['accept-encoding']??'')
  res.writeHead(200,{
   'Content-Type':mime[type]??'application/octet-stream',
   'Vary':'Accept-Encoding',
   ...(compressed?{'Content-Encoding':'gzip'}:{}),
   ...(pathname.startsWith('/_next/static/')?{'Cache-Control':'public, max-age=31536000, immutable'}:{}),
  })
  const stream=createReadStream(file)
  if(compressed)stream.pipe(createGzip()).pipe(res)
  else stream.pipe(res)
 }catch{
  res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'})
  const fallback=createReadStream(resolve(root,'404.html'))
  fallback.on('error',()=>res.end('Page not found'))
  fallback.pipe(res)
 }
}).listen(port,'127.0.0.1',()=>console.log('Static preview http://127.0.0.1:'+port))
