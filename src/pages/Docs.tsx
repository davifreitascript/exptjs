import { useLayoutEffect, useState, useRef, type ComponentProps, type ComponentType } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Copy } from 'lucide-react'
import { docs } from '@/config/docs'
import '@/features/docs/docs.css'

const files = import.meta.glob<{default:ComponentType<{components:object}>}>('../content/docs/*.mdx',{eager:true})
const managers = ['npm','pnpm','yarn','bun']

function Code({children,...props}:ComponentProps<'pre'>) {
  const ref = useRef<HTMLPreElement>(null)
  const [label,set] = useState('Copy')
  async function copy() {
    try { await navigator.clipboard.writeText(ref.current!.textContent); set('Copied') }
    catch { set('Select manually') }
    setTimeout(()=>set('Copy'),1800)
  }
  return <div className="snippet">
    <button onClick={copy} aria-live="polite"><Copy size={14}/>{label}</button>
    <pre {...props} tabIndex={0} ref={ref}>{children}</pre>
  </div>
}

function Side() {
  return <nav aria-label="Documentation">
    {Array.from(new Set(docs.map(d=>d.group))).map(group=>
      <details key={group} open>
        <summary>{group}<ChevronDown size={15}/></summary>
        {docs.filter(d=>d.group===group).map(d=><NavLink key={d.path} to={d.path}>{d.title}</NavLink>)}
      </details>)}
  </nav>
}

export default function Docs({index}:{index:number}) {
  const location = useLocation()
  const doc = docs[index]
  const Article = files['../content/docs/'+doc.slug+'.mdx'].default
  const article = useRef<HTMLElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const [items,setItems] = useState<HTMLElement[]>([])
  const [active,setActive] = useState('')
  const [manager,select] = useState(()=>{
    try { const saved = localStorage.getItem('exptjs.pm'); if(saved && managers.includes(saved)) return saved } catch { /* private mode */ }
    return 'npm'
  })
  useLayoutEffect(()=>{
    const node = article.current!
    const headings = Array.from(node.querySelectorAll('h2'))
    setItems(headings)
    function update() {
      const rect = node.getBoundingClientRect()
      const ratio = Math.min(1,Math.max(0,(105-rect.top)/Math.max(1,rect.height-innerHeight+105)))
      progress.current!.style.transform = 'scaleX('+ratio+')'
      const current = headings.filter(h=>h.getBoundingClientRect().top<=145).pop()
      setActive((window.scrollY+innerHeight>=document.documentElement.scrollHeight-2 ? headings.at(-1) : current ?? headings[0])?.id ?? '')
    }
    function jump() {
      if (!window.location.hash) window.scrollTo(0,0)
      headings.find(h=>'#'+h.id===window.location.hash)?.scrollIntoView()
      update()
    }
    const id=requestAnimationFrame(jump)
    window.addEventListener('hashchange',jump)
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    return ()=>{
      cancelAnimationFrame(id)
      window.removeEventListener('hashchange',jump)
      window.removeEventListener('scroll',update)
      window.removeEventListener('resize',update)
    }
  },[index,location.key])
  const toc = <nav aria-label="On this page">{items.map(h=>
    <a key={h.id} href={'#'+h.id} aria-current={active===h.id?'location':undefined}>{h.textContent}</a>)}</nav>
  const components = {
    pre:Code,
    PackageManager: ({task}:{task?:string})=>{
      const command = task ? manager+' run '+task : manager+' create expt@latest reading-list'
      return <div className="my-5">
        <div className="flex flex-wrap gap-1">{managers.map(m=>
          <button className="rounded-md px-2 py-2 text-sm text-muted aria-pressed:bg-surface aria-pressed:text-accent" key={m} aria-pressed={manager===m}
            onClick={()=>{select(m);try{localStorage.setItem('exptjs.pm',m)}catch{/* private mode */}}}>{m}</button>)}</div>
        <Code># {command}</Code>
      </div>
    }
  }
  return <main className="reader">
    <div ref={progress} className="fixed top-[72px] left-0 z-40 h-0.5 w-full origin-left scale-x-0 bg-brand"/>
    <aside aria-label="Article directory" className="tree"><Side/></aside>
    <div className="min-w-0">
      <details className="mobile-tree"><summary>Documentation <ChevronDown size={16}/></summary><Side/></details>
      <article ref={article}>
        <span className="font-mono text-xs tracking-widest text-accent uppercase">{doc.group} / ExptJS</span>
        <h1>{doc.title}</h1>
        <details className="mobile-toc"><summary>On this page <ChevronDown size={16}/></summary>{toc}</details>
        <Article components={components}/>
      </article>
      <nav aria-label="Article navigation" className="mt-14 flex justify-between gap-3 border-t border-line pt-6">
        {[index-1,index+1].map(i=>docs[i] && <Link key={i} to={docs[i].path} className={i>index?'ml-auto text-right':''}>
          <span className="mb-1 block text-xs text-muted">{i<index?'← Previous':'Next →'}</span>
          <span className="text-accent">{docs[i].title}</span>
        </Link>)}
      </nav>
    </div>
    <aside aria-label="Article outline" className="toc"><strong>On this page</strong>{toc}</aside>
  </main>
}
