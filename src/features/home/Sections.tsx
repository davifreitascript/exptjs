import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Boxes, Braces, Command, Layers, Route, Zap } from 'lucide-react'
import CodePreview from './CodePreview'
import './sections.css'

const features = [
  [Zap, 'Hot updates', 'Change a component without losing the state of your page.', 'save → refresh'],
  [Route, 'File routing', 'Turn a folder of pages into routes.', 'pages/blog → /blog'],
  [Layers, 'Scoped styles', 'Keep styles local to each component.', '<style scoped>'],
  [Braces, 'Reactive signals', 'Update only the parts of the view that read a changed value.', 'signal(0) → 1'],
] as const
const tools = [
  [Command,'CLI','Create projects and run local builds.'],
  [Boxes,'Devtools','Inspect component state and trace updates.'],
  [Layers,'Adapters','Prepare builds for different hosting platforms.'],
] as const
const metrics = [
  {name:'Cold start', values:[140,260,480], unit:'ms'},
  {name:'Hot update', values:[8,15,27], unit:'ms'},
  {name:'Bundle size', values:[32,87,164], unit:'KB'},
]

export default function Sections() {
  const [index,select] = useState(0)
  const metric = metrics[index]
  return <div className="sections mx-auto max-w-[1440px] px-[6vw]">
    <section>
      <p className="label">01 / Framework</p>
      <h2>Built around the edit loop.</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-5">
        {features.map(([Icon,title,body,code],i)=>
          <article key={title} className={'feature '+(i===0||i===3?'md:col-span-3':'md:col-span-2')}>
            <Icon className="text-accent" size={26}/>
            <h3>{title}</h3><p>{body}</p>
            <code className="mt-8 block text-sm text-accent">{code}</code>
          </article>)}
      </div>
    </section>
    <section>
      <p className="label">02 / Components</p>
      <h2>One click, one update.</h2>
      <p className="mt-4 text-muted">Try the counter to see how this fictional API would work.</p>
      <CodePreview />
    </section>
    <section className="grid items-center gap-10 lg:grid-cols-[2fr_3fr]">
      <div><p className="label">03 / Performance</p><h2>From demo to dashboard.</h2>
      <p className="mt-5 max-w-sm text-muted">Simulated data for three example projects. All values are illustrative.</p></div>
      <div className="rounded-2xl border border-line bg-surface p-5 sm:p-8">
        <div className="flex flex-wrap gap-2">{metrics.map((m,i)=>
          <button className="rounded-lg border border-line px-3 py-2 text-sm aria-pressed:bg-ink aria-pressed:text-canvas" key={m.name} aria-pressed={index===i} onClick={()=>select(i)}>{m.name}</button>)}</div>
        <div aria-live="polite">{['Counter','Blog','Dashboard'].map((name,i)=>
          <div key={name} className="mt-7">
            <div className="mb-2 flex justify-between text-sm">{name}<span className="font-mono">{metric.values[i]} {metric.unit}</span></div>
            <div className="h-3 rounded bg-canvas"><div className="chart-fill h-full rounded bg-linear-to-r from-orange-700 to-orange-400" style={{'--fraction':metric.values[i]/Math.max(...metric.values)} as CSSProperties}/></div>
          </div>)}</div>
      </div>
    </section>
    <section>
      <p className="label">04 / Ecosystem</p><h2>Tools for every step.</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{tools.map(([Icon,name,body])=>
        <article className="feature" key={name}><Icon className="text-accent"/><h3>Expt {name}</h3><p>{body}</p></article>)}</div>
    </section>
    <section className="cta text-center">
      <h2>Explore ExptJS.</h2>
      <Link className="mt-8 inline-flex items-center gap-3 rounded-xl bg-ink px-6 py-4 font-semibold text-canvas hover:opacity-85" to="/about">About the project <ArrowRight size={18}/></Link>
    </section>
  </div>
}
