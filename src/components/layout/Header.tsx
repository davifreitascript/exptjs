import { lazy, Suspense } from 'react'
import { flushSync } from 'react-dom'
import { useLayoutEffect, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Search, X, ArrowUpRight } from 'lucide-react'
import Logo from '@/components/brand/Logo'
import ThemePicker from '@/components/ui/ThemePicker'
import { links, pages } from '@/config/navigation'

const SearchPanel=lazy(()=>import('@/features/search/SearchPanel'))
export default function Header() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [search, setSearch] = useState(false)
  const [raised, setRaised] = useState(false)
  const location = useLocation()

  function open(isSearch: boolean) {
    flushSync(() => { setSearch(isSearch) })
    dialog.current?.showModal()
    if (isSearch) dialog.current?.querySelector('input')?.focus()
  }

  useLayoutEffect(() => {
    dialog.current?.close()
  }, [location])

  useEffect(() => {
    const scroll = () => setRaised(window.scrollY > 8)
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        open(true)
      }
    }
    scroll()
    window.addEventListener('scroll', scroll, {passive:true})
    window.addEventListener('keydown', shortcut)
    return () => {
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('keydown', shortcut)
    }
  }, [])

  return (
    <header className={'sticky top-0 z-30 border-b border-line backdrop-blur-xl motion-safe:transition-colors ' +
      (raised ? 'bg-canvas/90 shadow-sm' : 'bg-canvas/70')}>
      <div className="mx-auto flex h-18 max-w-[1480px] items-center gap-1 px-2 sm:gap-4 sm:px-[4vw]">
        <Link to="/" aria-label="ExptJS home" className="mr-auto flex text-lg sm:text-2xl lg:mr-6"><Logo compact /></Link>
        <nav aria-label="Main" className="mr-auto hidden h-full gap-7 lg:flex">
          {pages.slice(0,4).map(p => <NavLink className="nav-item" key={p.path} to={p.path}>{p.title}</NavLink>)}
        </nav>
        <button aria-keyshortcuts="Control+K Meta+K" aria-haspopup="dialog" onClick={() => open(true)}
          className="flex h-10 items-center justify-center gap-2 rounded-xl px-2 text-sm text-muted hover:text-ink sm:border sm:border-line sm:bg-surface sm:px-3">
          <Search size={18}/><span className="sr-only sm:not-sr-only">Search</span>
          <kbd className="ml-4 hidden rounded border border-line px-1.5 text-xs sm:inline">Ctrl K</kbd>
        </button>
        <ThemePicker />
        <button className="grid size-10 place-items-center lg:hidden" aria-haspopup="dialog" aria-label="Menu" onClick={() => open(false)}><Menu size={21}/></button>
      </div>
      <dialog ref={dialog} onClose={()=>{if(!dialog.current?.open) setSearch(false)}} aria-label={search ? 'Search pages' : 'Navigation'}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}
        className="fixed inset-x-0 top-[10dvh] mx-auto max-h-[80dvh] w-[min(92vw,32rem)] rounded-2xl border border-line bg-canvas text-ink shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm">
        {search ? <Suspense fallback={<p className="p-5">Loading search…</p>}><SearchPanel close={()=>dialog.current?.close()}/></Suspense> : <div>
          <div className="flex items-center gap-3 border-b border-line p-4">
            <strong className="flex-1">Navigation</strong>
            <button className="grid size-9 place-items-center rounded-lg hover:bg-surface" aria-label="Close" onClick={() => dialog.current?.close()}><X size={18}/></button>
          </div>
          <nav aria-label="Pages" className="p-2">
            {links.filter(p=>!p.path.startsWith("/docs/")).map(p => <NavLink key={p.path} to={p.path} onClick={() => dialog.current?.close()}
              className="flex items-center justify-between rounded-lg px-4 py-3 hover:bg-surface aria-[current=page]:text-accent">
              {p.title}<ArrowUpRight size={16}/>
            </NavLink>)}
          </nav>
        </div>}
      </dialog>
    </header>
  )
}
