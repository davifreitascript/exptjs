import { mkdirSync,readFileSync,writeFileSync } from 'node:fs'
import { dirname,resolve } from 'node:path'
import { loadEnv, type Plugin } from 'vite'
import { metadata,routes } from './src/config/seo.ts'

function escape(value:string) {
  return value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
}

export function seoBuild():Plugin {
  let origin=''
  return {
    name:'expt-static-head',
    config(_, {mode}) {
      const env=loadEnv(mode,process.cwd(),'')
      const url=env.VITE_SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+env.VERCEL_PROJECT_PRODUCTION_URL:'')
      if(url) {
        const site=new URL(url)
        if(!/^https?:$/.test(site.protocol)||site.pathname!=='/') throw Error('VITE_SITE_URL must be an HTTP(S) origin')
        origin=site.origin
      }
      return {define:{'import.meta.env.VITE_SITE_URL':JSON.stringify(origin)}}
    },
    writeBundle(options) {
      const dir=resolve(options.dir??'dist')
      const base=readFileSync(resolve(dir,'index.html'),'utf8')
      function write(file:string,text:string) {
        const target=resolve(dir,file)
        mkdirSync(dirname(target),{recursive:true})
        writeFileSync(target,text)
      }
      for(const path of [...routes.map(p=>p.path),'/docs','/404']) {
        const {title,tags,canonical}=metadata(path,origin)
        const head=Object.entries(tags).map(([k,v])=>'<meta '+(k.startsWith('og:')?'property':'name')+'="'+k+'" content="'+escape(v)+'">')
        if(canonical) head.push('<link rel="canonical" href="'+escape(canonical)+'">')
        write(path==='/'?'index.html':path.slice(1)+'.html',base.replace(/<title>.*?<\/title>/,'<title>'+escape(title)+'</title>\n'+head.join('\n')))
      }
      if(origin) write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+routes.map(p=>'<url><loc>'+escape(origin+p.path)+'</loc></url>').join('\n')+'\n</urlset>')
      write('robots.txt','User-agent: *\nAllow: /\n'+(origin?'Sitemap: '+origin+'/sitemap.xml\n':''))
    }
  }
}
