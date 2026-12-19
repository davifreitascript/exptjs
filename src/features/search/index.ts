import { posts } from '@/config/posts'
import files from 'virtual:articles'
import Fuse from 'fuse.js'
import Slugger from 'github-slugger'
import { links } from '@/config/navigation'
import { docs } from '@/config/docs'

export type Hit = { title:string; path:string; text:string; group:string }
const pages: Hit[] = links.map(p=>({
  title:p.title, path:p.path, text:p.description,
  group:p.path.startsWith('/docs/')?'Documentation':'Pages'
}))
const sections = docs.flatMap(doc=>{
  const slugger = new Slugger()
  const [intro,...parts] = files[doc.slug+'.mdx'].split(/^## /m)
  const page = pages.find(p=>p.path===doc.path)!
  page.text = intro.trim()
  return parts.map(part=>{
    const [title,...lines] = part.split('\n')
    const text = lines.join(' ').replace(/`{3}\w*|<PackageManager[^>]*\/>|`/g,'').replace(/\s+/g,' ').trim()
    return { title, path:doc.path+'#'+slugger.slug(title), text, group:doc.title }
  })
})
const blog = posts.map(p=>({title:p.title,path:p.path,group:'Blog',text:[p.description,...p.sections.flat()].join(' ')}))
const engine = new Fuse([...pages,...blog,...sections], {
  keys:[{name:'title',weight:3},{name:'text',weight:1}],
  ignoreLocation:true, threshold:.32, includeScore:true, ignoreFieldNorm:true
})

export function find(query:string):Hit[] {
  const q = query.trim().toLowerCase()
  if(!q) return pages
  const ranked = engine.search(q).map(({item,score})=>({
    item, rank:item.title.toLowerCase()===q ? -2 :
      item.title.toLowerCase().includes(q) ? -1 : score ?? 1
  })).sort((a,b)=>a.rank-b.rank).slice(0,24)
  const groups = new Map<string,Hit[]>()
  for(const {item} of ranked) {
    const list = groups.get(item.group) ?? []
    list.push(item)
    groups.set(item.group,list)
  }
  return [...groups.values()].flat()
}

export function excerpt(text:string, query:string) {
  const offset=text.toLowerCase().indexOf(query.trim().toLowerCase())
  const start=Math.max(0,offset-32)
  return (start?'…':'')+text.slice(start,start+115)+(text.length>start+115?'…':'')
}
