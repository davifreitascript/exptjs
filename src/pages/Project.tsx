import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { posts } from '@/config/posts'
import LogoIcon from '@/components/brand/LogoIcon'
import './project.css'

function Heading({label,title,body}:{label:string;title:string;body:string}) {
  return <><p className="eyebrow">{label}</p><h1>{title}</h1><p className="lead">{body}</p></>
}

export function Blog() {
  return <main className="project">
    <Heading label="ExptJS / Journal" title="Blog" body="Notes on the design of ExptJS and the decisions behind its examples."/>
    {posts.map((post,i)=><Link key={post.path} to={post.path} className="story group">
      <div aria-hidden className={'print art'+i}><span>{['{  }','/ : /','X'][i]}</span></div>
      <div><p className="eyebrow">{post.category} · {post.date}</p><h2>{post.title}</h2><p>{post.description}</p></div>
      <ArrowUpRight className="hidden group-hover:text-accent sm:block"/>
    </Link>)}
  </main>
}

export function Post({post}:{post:typeof posts[number]}) {
  return <main className="project narrow">
    <Link to="/blog" className="inline-block mb-12 text-muted hover:text-accent">← All posts</Link>
    <article>
      <Heading label={post.category+' / '+post.date} title={post.title} body={post.description}/>
      {post.sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    </article>
    <Link className="forward" to={post.link}>{post.action} <ArrowRight size={17}/></Link>
  </main>
}

const releases = [
  ['1.0.0','Dec 12, 2026','A complete reading list','The starter now connects book cards, nested routes and static output. The API reference collects the proposed contracts for signals, configuration and links.','/docs/api'],
  ['0.9.0','Nov 20, 2026','Static routes','Dynamic pages can describe their published URLs with paths(). The build reports duplicate slugs before producing the output directory.','/docs/build'],
  ['0.6.0','Oct 8, 2026','Component signals','A component can now keep its own state. The reading list example uses a separate read flag for each book.','/docs/components']
]
export function Changelog() {
  return <main className="project">
    <Heading label="ExptJS / Releases" title="Changelog" body="A fictional release history for the framework concept."/>
    {releases.map(([version,date,title,body,path])=><div className="release" key={version}>
      <div><strong className="font-mono text-accent">v{version}</strong><p>{date}</p></div>
      <div><h2>{title}</h2><p>{body}</p><Link className="forward" to={path}>Related guide <ArrowRight size={16}/></Link></div>
    </div>)}
  </main>
}

function Demo({index}:{index:number}) {
  const [value,set]=useState(0)
  if(index===0) return <div>{['The Odyssey','The Time Machine','Little Women'].map((title,i)=>
    <label key={title} className="flex gap-3 py-2"><input type="checkbox" checked={!!(value & 1<<i)} onChange={()=>set(value^(1<<i))}/>{title}</label>)}
    <output>{value.toString(2).split('1').length-1} / 3 books read</output></div>
  if(index===1) return <div>
    <strong className="text-4xl">{value}%</strong>
    <div className="my-5 h-2 overflow-hidden rounded bg-line"><div className="h-full bg-brand motion-safe:transition-[width]" style={{width:value+'%'}}/></div>
    <button onClick={()=>set(value===100?0:value+20)}>{value===100?'Start over':'Finish a lesson'}</button>
  </div>
  return <div><div className="flex gap-1">{[1,2,3,4,5].map(i=>
    <button key={i} aria-label={'Rate '+i} aria-pressed={value===i} onClick={()=>set(i)} className={i<=value?'text-accent':'text-muted'}>★</button>)}</div>
    <output>{value?value+' out of 5':'Choose a rating'}</output></div>
}

export function Showcase() {
  return <main className="project">
    <Heading label="ExptJS / Examples" title="Showcase" body="Three interactive concept projects. Try each example right here."/>
    <div className="grid gap-5 lg:grid-cols-3">
      {['Pocket shelf','Study tracker','Book reviews'].map((title,i)=><section className="demo" key={title}>
        <div className="sample"><Demo index={i}/></div>
        <div className="p-6"><p className="eyebrow">0{i+1} / {['Library','Learning','Feedback'][i]}</p>
          <h2>{title}</h2><p>{['Mark books as read and watch the total change.','Complete five lessons to reach your goal.','Select a star to rate your latest read.'][i]}</p>
          <Link className="forward" to={'/playground?example='+['Counter','Progress','Rating'][i]}>Open starter <ArrowUpRight size={17}/></Link>
        </div>
      </section>)}
    </div>
  </main>
}

export function About() {
  return <main className="project narrow">
    <div className="mb-10 text-7xl"><LogoIcon/></div>
    <Heading label="ExptJS / About" title="A framework on paper." body="ExptJS is a portfolio project exploring how developers learn a tool through its website."/>
    <section><h2>It started with the docs</h2><p>The first question was how a visitor could move from a striking landing page to a quiet place to read. The folded X ties the two together. On the home page it reacts to the pointer. In the header it becomes a small, still landmark.</p></section>
    <section><h2>One example, seven chapters</h2><p>A reading list runs through the guides. A single book becomes a component, gets its own URL and eventually becomes a static page. Each chapter builds on a familiar object.</p></section>
    <section><h2>What actually runs?</h2><p>React powers this site. The documentation uses MDX, and the playground uses Monaco with simulated previews. The ExptJS compiler, releases and performance figures are fictional. There is no package to install.</p></section>
    <Link to="/docs" className="forward">Start reading <ArrowRight size={17}/></Link>
  </main>
}

export function Missing() {
  return <main className="project text-center">
    <div aria-hidden className="lost">4<span><LogoIcon/></span>4</div>
    <h1>Page not found</h1><p>Check the address or choose a starting point.</p>
    <div className="flex flex-wrap justify-center gap-6"><Link className="forward" to="/">← Home</Link><Link className="forward" to="/docs">Documentation →</Link></div>
  </main>
}
