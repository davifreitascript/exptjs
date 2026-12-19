import { useEffect, useRef, useState } from 'react'
import { Maximize, Minimize, RotateCcw, CodeXml, Eye } from 'lucide-react'
import { lazy, Suspense } from 'react'
import Preview from '@/features/playground/Preview'
import {examples,source} from '@/features/playground/examples'
import '@/features/playground/play.css'

const Editor=lazy(()=>import('@/features/playground/Editor'))
export default function Playground() {
  const [advanced,enable]=useState(()=>!matchMedia('(pointer: coarse), (max-width:820px)').matches)
  const [index,select]=useState(()=>Math.max(0,examples.findIndex(item=>item.name===new URLSearchParams(window.location.search).get('example'))))
  const [drafts,save]=useState(()=>examples.map(source))
  const [revision,reset]=useState(0)
  const [split,resize]=useState(54)
  const [full,expand]=useState(false)
  const region=useRef<HTMLElement>(null)
  const panels=useRef<HTMLDivElement>(null)
  const update=(value:string)=>save(old=>old.map((s,i)=>i===index?value:s))
  const clamp=(n:number)=>resize(Math.max(32,Math.min(68,Math.round(n))))
  useEffect(()=>{
    const sync=()=>expand(document.fullscreenElement===region.current)
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')expand(false)}
    document.addEventListener('fullscreenchange',sync)
    window.addEventListener('keydown',escape)
    return ()=>{document.removeEventListener('fullscreenchange',sync);window.removeEventListener('keydown',escape)}
  },[])
  async function toggle(){
    if(document.fullscreenElement) await document.exitFullscreen()
    else if(full) expand(false)
    else try {await region.current!.requestFullscreen()} catch {expand(true)}
  }
  return <main ref={region} className={'lab '+(full?'expanded':'')}>
    <div className="flex flex-wrap items-center gap-3">
      <h1 className="mr-auto text-3xl font-bold tracking-tight">Playground<span className="text-accent">.</span></h1>
      <select aria-label="Example" value={index} onChange={e=>select(+e.target.value)}>
        {examples.map((item,i)=><option value={i} key={item.name}>{item.name}</option>)}
      </select>
      <button className="tool" onClick={()=>{update(source(examples[index]));reset(n=>n+1)}}><RotateCcw/> Restore</button>
      <button className="tool" aria-label={full?'Exit fullscreen':'Fullscreen'} onClick={toggle}>{full?<Minimize/>:<Maximize/>}</button>
    </div>
    <p className="my-4 text-sm text-muted">Simulated preview. Edit label, color, initial or step in place. JavaScript is not executed.</p>
    <div ref={panels} className="panels" style={{gridTemplateColumns:split+'fr 14px '+(100-split)+'fr'}}>
      <section>
        <h2><CodeXml className="text-accent"/>App.expt {!advanced && <button className="text-accent" onClick={()=>enable(true)}>Load Monaco</button>} {drafts[index]!==source(examples[index]) && <span className="text-accent">• Edited</span>}</h2>
        {advanced ? <Suspense fallback={<p className="p-5">Loading Monaco…</p>}><Editor key={index+'-'+revision} value={drafts[index]} change={update}/></Suspense> :
          <textarea className="w-full flex-1 resize-none bg-surface p-3 font-mono text-base focus-visible:outline-offset-[-3px]" spellCheck={false} aria-label="ExptJS example" value={drafts[index]} onChange={e=>update(e.target.value)}/>}
      </section>
      <div role="separator" tabIndex={0} aria-label="Editor width" aria-orientation="vertical"
        aria-valuemin={32} aria-valuemax={68} aria-valuenow={split}
        onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();clamp(split+(e.key==='ArrowLeft'?-3:3))}}}
        onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={e=>{
          if(!e.currentTarget.hasPointerCapture(e.pointerId))return
          const box=panels.current!.getBoundingClientRect()
          clamp(100*(e.clientX-box.left)/box.width)
        }}/>
      <section>
        <h2><Eye/>Preview</h2>
        <div className="relative isolate grid flex-1 place-items-center overflow-auto p-4">
          <div className="grid-fade absolute inset-0 -z-10"/>
          <Preview key={revision+':'+drafts[index]} code={drafts[index]}/>
        </div>
      </section>
    </div>
  </main>
}
