const sharp = require('sharp')
const fs = require('node:fs/promises')
async function main(input) {
  const {width,height} = await sharp(input).metadata()
  await fs.mkdir('public/media', {recursive:true})
  for(const [i,name] of ['chip','fold','audio','laptop','watch','desk'].entries()) {
    const x = i % 3, y = Math.floor(i / 3)
    const left = Math.round(width*x/3), top = Math.round(height*y/2)
    const crop = sharp(input).extract({ left, top, width:Math.round(width*(x+1)/3)-left, height:Math.round(height*(y+1)/2)-top })
    await crop.clone().webp({quality:88}).toFile('public/media/'+name+'.webp')
    await crop.clone().resize({width:360,withoutEnlargement:true}).webp({quality:84}).toFile('public/media/'+name+'-small.webp')
  }
}
main(process.argv[2]).catch(error=>{ console.error(error); process.exitCode=1 })