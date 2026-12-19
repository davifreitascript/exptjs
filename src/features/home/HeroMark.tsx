import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import LogoIcon from '@/components/brand/LogoIcon'

const Scene = lazy(() => import('@/components/brand/Logo3D'))

function Still() {
  return <div className="still"><LogoIcon /></div>
}

class Fallback extends Component<{children: ReactNode}> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <Still /> : this.props.children }
}

export default function HeroMark() {
  const frame = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [optional,offer]=useState(false)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      const capable=!preference.matches && !!window.WebGL2RenderingContext
      const light=matchMedia('(pointer: coarse), (max-width: 820px)').matches ||
        (navigator as Navigator & {connection?:{saveData:boolean}}).connection?.saveData
      offer(Boolean(capable && light))
      setEnabled(Boolean(capable && !light))
    }
    update()
    preference.addEventListener('change', update)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(frame.current!)
    return () => {
      preference.removeEventListener('change', update)
      observer.disconnect()
    }
  }, [])
  return (
    <div ref={frame} className="mark relative order-first mx-auto aspect-square w-[min(64vw,18rem)] lg:order-last lg:w-full">
      <div className="grid-fade absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="h-full"><Fallback>
        <Suspense fallback={<Still />}>
          {enabled ? <Scene visible={visible} /> : <Still />}
        </Suspense>
      </Fallback></div>
      {optional && !enabled && <button onClick={()=>setEnabled(true)} className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 rounded-full border border-line bg-surface px-4 py-2 text-xs">View 3D</button>}
    </div>
  )
}
