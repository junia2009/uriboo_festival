// Run with Playwright installed to regenerate the PNGs from icon.svg.
// Alternatively set CHROMIUM to a local Chromium binary.
import {chromium} from 'playwright'
import {readFile,writeFile} from 'node:fs/promises'
const svg=await readFile(new URL('icon.svg',import.meta.url),'utf8')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM})
try{
 const page=await browser.newPage()
 for(const size of [32,180,192,512,'maskable']){
  const png=await page.evaluate(async ({svg,size})=>{
   const n=size==='maskable'?512:size
   const source=size==='maskable'?svg.replace('<circle cx="264"','<g transform="translate(64 64) scale(.75)"><circle cx="264"').replace('</svg>','</g></svg>'):svg
   const image=new Image()
   image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(source.replace('width="512" height="512"','width="1536" height="1536"'))
   await image.decode()
   const canvas=document.createElement('canvas')
   canvas.width=canvas.height=n
   const ctx=canvas.getContext('2d',{alpha:false})
   ctx.imageSmoothingQuality='high'
   ctx.drawImage(image,0,0,n,n)
   return canvas.toDataURL().split(',')[1]
  },{svg,size})
  await writeFile(new URL('../icon-'+size+'.png',import.meta.url),Buffer.from(png,'base64'))
 }
}finally{await browser.close()}
