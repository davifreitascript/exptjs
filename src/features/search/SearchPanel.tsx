import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, ArrowUpRight, History } from 'lucide-react'
import { find, excerpt, type Hit } from './index'

const key = 'exptjs.search.history'
function read():string[] {
  try {
    const data:unknown=JSON.parse(localStorage.getItem(key)??'[]')
    if(Array.isArray(data)) return data.filter(v=>typeof v==='string' && v.length<=100).slice(0,5)
  } catch { /* Storage may be disabled */ }
  return []
}

export default function SearchPanel({close}:{close:()=>void}) {
  const input=useRef<HTMLInputElement>(null)
  useLayoutEffect(()=>input.current?.focus(),[])
  const list=useRef<HTMLDivElement>(null)
  const navigate=useNavigate()
  const [query,setQuery]=useState('')
  const [active,setActive]=useState(0)
  const [recent,setRecent]=useState(read)
  const hits=useMemo(()=>find(query),[query])
  useLayoutEffect(()=>{
    const el=list.current?.querySelector<HTMLElement>('[aria-selected=true]')
    if(active===0 && list.current) list.current.scrollTop=0
    else el?.scrollIntoView({block:'nearest'})
  },[active,query])
  function change(value:string) {
    setQuery(value)
    setActive(0)
    input.current?.focus()
  }
  function save(values:string[]) {
    setRecent(values)
    try {
      if(values.length) localStorage.setItem(key,JSON.stringify(values))
      else localStorage.removeItem(key)
    } catch { /* Search still works in memory */ }
  }
  function choose(hit:Hit) {
    const value=query.trim()
    if(value) save([value,...recent.filter(v=>v.toLowerCase()!==value.toLowerCase())].slice(0,5))
    close()
    navigate(hit.path)
  }
  return <div className="flex max-h-[78dvh] flex-col">
    <div className="flex items-center gap-3 border-b border-line px-4 py-3">
      <Search size={19} className="text-accent"/>
      <input ref={input} maxLength={100} className="min-w-0 flex-1 p-1" role="combobox"
        aria-label="Search pages and docs" aria-expanded="true" aria-controls="matches"
        aria-autocomplete="list" aria-activedescendant={hits.length?'hit-'+active:undefined}
        autoComplete="off" placeholder="Search pages and docs…" value={query}
        onChange={e=>change(e.target.value)} onKeyDown={e=>{
          if(e.nativeEvent.isComposing || !hits.length) return
          if(e.key==='Enter') { e.preventDefault(); choose(hits[active]) }
          if(e.key==='ArrowDown'||e.key==='ArrowUp') {
            e.preventDefault()
            setActive(i=>(i+(e.key==='ArrowDown'?1:-1)+hits.length)%hits.length)
          }
        }}/>
      <button aria-label="Close" onClick={close} className="p-2"><X size={18}/></button>
    </div>
    <div ref={list} tabIndex={0} role="region" aria-label="Browse matches" className="focus-visible:outline-offset-[-3px] min-h-0 overflow-y-auto overscroll-contain p-2">
      {!query.trim() && recent.length>0 && <div className="mb-2 border-b border-line px-2 pb-3">
        <div className="flex justify-between py-2 text-xs text-muted">Recent searches
          <button onClick={()=>{save([]);change('')}} className="hover:text-accent">Clear history</button>
        </div>
        <div className="flex flex-wrap gap-2">{recent.map(v=>
          <button key={v} onClick={()=>change(v)} className="flex max-w-full items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm hover:text-accent">
            <History size={14}/><span className="truncate">{v}</span>
          </button>)}</div>
      </div>}
      <div role="listbox" id="matches" aria-label="Search results">
        {hits.map((hit,i)=><div key={hit.path} role="presentation">
          {hits[i-1]?.group!==hit.group && <p className="px-3 py-2 font-mono text-xs tracking-wider text-muted uppercase">{hit.group}</p>}
          <div role="option" id={'hit-'+i} aria-selected={i===active} aria-label={hit.group+' / '+hit.title}
            onClick={()=>choose(hit)} onMouseMove={()=>setActive(i)}
            className="flex cursor-pointer items-center gap-3 rounded-lg border border-transparent px-3 py-2 hover:bg-surface aria-selected:border-brand/40 aria-selected:bg-brand/10">
            <div className="min-w-0 flex-1"><strong className="text-sm font-medium">{hit.title}</strong>
              {query.trim() && <p className="mt-1 line-clamp-2 text-xs leading-5 wrap-anywhere text-muted">{excerpt(hit.text,query)}</p>}
            </div><ArrowUpRight size={15} className={active===i?'text-accent':'text-muted'}/>
          </div>
        </div>)}
      </div>
      {!hits.length && <p className="p-8 text-center text-muted">No matches. Try another term.</p>}
    </div>
    <div className="flex justify-between border-t border-line p-3 text-xs text-muted">
      <span role="status">{hits.length} results</span><span>↑ ↓ Move · Enter Open · Esc Close</span>
    </div>
  </div>
}
