import { docs } from './docs.ts'
import { pages } from './navigation.ts'
import { posts } from './posts.ts'

const descriptions = [
  'Explore ExptJS through a fictional reading list app, from a first page to reactive state.',
  'Tour the proposed ExptJS project layout and illustrative setup commands for four package managers.',
  'Configure the pages folder, public base and build output of a fictional ExptJS project.',
  'Learn how props and reactive signals work together in the ExptJS reading list example.',
  'Explore static pages, dynamic segments and internal links in the ExptJS routing guide.',
  'Plan a static build with dynamic book routes, output checks and a deployment checklist.',
  'Read the proposed interfaces for signal, defineConfig, Link and paths in ExptJS.'
]
export const routes = [
  {path:'/',title:'ExptJS — Experimental JavaScript',description:'Explore a fictional JavaScript framework through interactive examples, documentation and a simulated playground.'},
  ...pages.filter(p=>p.path!=='/docs'),
  ...docs.map((d,i)=>({...d,description:descriptions[i]})),...posts
]
export function metadata(path:string, origin:string) {
  const clean=path.replace(/\/$/,'') || '/'
  const page=routes.find(item=>item.path===(clean==='/docs'?'/docs/introduction':clean))
  const title=page?.path==='/'?page.title:(page?.title??'Page not found')+' · ExptJS'
  const description=page?.description??'This page could not be found. Return to the ExptJS documentation.'
  const canonical=page && origin?origin+page.path:''
  const tags:Record<string,string>={
    description,robots:page?'index,follow':'noindex,follow',
    'og:title':title,'og:description':description,'og:site_name':'ExptJS',
    'og:type':clean.startsWith('/blog/')?'article':'website',
    'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description
  }
  if(canonical) Object.assign(tags,{'og:url':canonical,'og:image':origin+'/social.png','twitter:image':origin+'/social.png','og:image:alt':'ExptJS — The next evolution of JavaScript.'})
  return {title,tags,canonical}
}
