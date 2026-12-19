import { useState } from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'

function parse(code:string) {
  const match=code.trim().match(/^import\s*\{\s*(Counter|Progress|Rating)\s*\}\s*from\s*['"]expt\/ui['"];?\s*export\s+default\s+function\s+App\s*\(\s*\)\s*\{\s*return\s*\(\s*<\1\s+label="([^"\n]{1,60})"\s+color="(#[a-fA-F0-9]{6})"\s+initial=\{(\d{1,4})\}\s+step=\{(\d{1,3})\}\s*\/>\s*\);?\s*\}$/)
  if (!match) return null
  const [,name,label,color,start,by]=match
  const max=name==='Rating'?5:name==='Progress'?100:9999
  if (+start>max || +by<1 || +by>max) return null
  return {name,label,color,initial:+start,step:+by,max}
}

export default function Preview({code}:{code:string}) {
  const config=parse(code)
  const [value,set]=useState(config?.initial??0)
  if (!config) return <p role="alert" className="max-w-sm p-5 text-sm leading-6">Check the template. Use a short label, a six-digit hex color and whole numbers. Step must be positive. The limits are 5 for ratings, 100 for progress and 9999 for counters.</p>
  const {name,label,color,initial,step,max}=config
  return <div className="w-full max-w-xs rounded-2xl border border-line bg-canvas p-4 text-center shadow-xl shadow-black/5">
    <div className="mx-auto mb-5 h-1 w-10 rounded" style={{background:color}}/>
    <p className="font-medium wrap-anywhere">{label}</p>
    <output className="my-4 block text-4xl font-bold tracking-tight tabular-nums">{value}{name==='Progress'?'%':name==='Rating'?' / 5':''}</output>
    {name==='Progress' && <div className="mb-5 h-2 overflow-hidden rounded bg-line"><div className="h-full motion-safe:transition-[width]" style={{background:color,width:value+'%'}}/></div>}
    {name==='Rating' && <div aria-hidden className="mb-5 text-2xl" style={{color}}>{'★'.repeat(value)}{'☆'.repeat(5-value)}</div>}
    <div className="flex justify-center gap-2">
      <button aria-label="Decrease" disabled={!value} onClick={()=>set(Math.max(0,value-step))}><Minus/></button>
      <button aria-label="Reset preview" onClick={()=>set(initial)}><RotateCcw/></button>
      <button aria-label="Increase" disabled={value===max} onClick={()=>set(Math.min(max,value+step))}><Plus/></button>
    </div>
  </div>
}
