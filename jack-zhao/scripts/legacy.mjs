// Preserve previously shared Pages links after moving to the account root.
import {mkdirSync,writeFileSync,readdirSync} from 'node:fs'
import {dirname} from 'node:path'
const old='unbelievable9.github.io/'
function redirect(path,to){
  const file='dist/'+path
  const href=encodeURI('/'+to)
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,`<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="${href}"><meta http-equiv="refresh" content="0;url=${href}"><a href="${href}">Continue to Jack Zhao</a>`)
}
for(const path of readdirSync('dist',{recursive:true})){
  if(path.endsWith('index.html')&&!path.startsWith(old))redirect(old+path,path.slice(0,-10))
}
for(const folder of ['archives','categories','tags','page']){
  for(const path of readdirSync('../'+folder,{recursive:true})){
    if(path.endsWith('index.html')){
      redirect(folder+'/'+path,'writing/')
      redirect(old+folder+'/'+path,'writing/')
    }
  }
}
