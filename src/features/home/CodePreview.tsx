import { useEffect, useRef, useState } from 'react'
import { Copy, RotateCcw } from 'lucide-react'

const source = `import { signal } from 'expt'

const count = signal(0)

export default function Counter() {
  return (
    <button onClick={() => count.set(count() + 1)}>
      Clicks: {count()}
    </button>
  )
}`

export default function CodePreview() {
  const panel = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(0)
  const [length, setLength] = useState(source.length)
  const [status,setStatus] = useState('Copy')
  const [run,setRun] = useState(0)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number
    const stop = () => { clearInterval(timer); setLength(source.length) }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (motion.matches) return
      let i = 0
      setLength(0)
      timer = window.setInterval(() => {
        i += 3
        if (i >= source.length) stop()
        else setLength(i)
      },32)
    }, { threshold: .15 })
    observer.observe(panel.current!)
    motion.addEventListener('change',stop)
    return () => { observer.disconnect(); clearInterval(timer); motion.removeEventListener('change',stop) }
  },[run])
  useEffect(() => {
    if (status==='Copy') return
    const id = setTimeout(()=>setStatus('Copy'),2000)
    return ()=>clearTimeout(id)
  }, [status])
  async function copy() {
    try { await navigator.clipboard.writeText(source); setStatus('Copied') }
    catch { setStatus('Select manually') }
  }
  return <div ref={panel} className="mt-8 grid overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-[3fr_2fr]">
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3 font-mono text-xs">
        <span className="mr-auto">Counter.expt</span>
        <button onClick={()=>setRun(run+1)} aria-label="Replay typing" className="p-2 hover:text-accent motion-reduce:hidden"><RotateCcw size={16}/></button>
        <button className="flex items-center gap-2 hover:text-accent" onClick={copy} aria-live="polite"><Copy size={15}/>{status}</button>
      </div>
      <pre tabIndex={0} className="min-h-80 overflow-x-auto p-5 text-xs leading-7 sm:text-sm sm:leading-7"><code>
        <span className="sr-only select-none">{source}</span>
        <span aria-hidden>{source.slice(0,length).split(/(\b(?:import|from|const|export|default|function|return|signal)\b)/).map((token,i)=>
          <span key={i} className={i%2?'text-accent':''}>{token}</span>)}</span>
      </code></pre>
    </div>
    <div className="relative grid min-h-56 place-items-center border-t border-line bg-canvas lg:border-t-0 lg:border-l">
      <div className="grid-fade absolute inset-0 opacity-60"/>
      <span className="absolute top-5 left-5 font-mono text-xs text-muted">Interactive preview</span>
      <button className="relative rounded-xl bg-ink px-6 py-3 font-mono text-canvas motion-safe:transition-transform active:scale-95" onClick={()=>setCount(count+1)}>Clicks: {count}</button>
      <button className="absolute bottom-5 text-sm text-muted hover:text-accent" onClick={()=>setCount(0)}>Reset</button>
    </div>
  </div>
}
