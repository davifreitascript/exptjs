import { useEffect, useRef } from 'react'
import './motion.css'

export function useHomeMotion() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const main = root.current!
    const fine = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const elements = main.querySelectorAll<HTMLElement>('.sections > section, .feature, .chart-fill')
    // Keep content visible if the observer is unavailable or slow to start.
    const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('arrived')
        observer.unobserve(entry.target)
      }
    }, {rootMargin:'0px 0px 0px 0px'})
    elements.forEach(element => observer?.observe(element))

    let frame = 0
    let active: HTMLElement | null = null
    let x = 0, y = 0
    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      active?.style.removeProperty('--px')
      active?.style.removeProperty('--py')
      active = null
    }
    function paint() {
      frame = 0
      if (!active) return
      const rect = active.getBoundingClientRect()
      const magnet = active.matches('a')
      const dx = (x - rect.left) / rect.width
      const dy = (y - rect.top) / rect.height
      active.style.setProperty('--px', magnet ? (dx-.5)*10+'px' : dx*100+'%')
      active.style.setProperty('--py', magnet ? (dy-.5)*8+'px' : dy*100+'%')
    }
    function move(event: PointerEvent) {
      if (!fine.matches || event.pointerType === 'touch') return
      const item = (event.target as Element).closest<HTMLElement>('.feature, a')
      if (item !== active) reset()
      if (!item) return
      active = item
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(paint)
    }
    main.addEventListener('pointermove', move)
    main.addEventListener('pointerleave', reset)
    window.addEventListener('scroll',reset,{passive:true})
    fine.addEventListener('change',reset)
    return () => {
      observer?.disconnect()
      reset()
      main.removeEventListener('pointermove',move)
      main.removeEventListener('pointerleave',reset)
      window.removeEventListener('scroll',reset)
      fine.removeEventListener('change',reset)
    }
  },[])
  return root
}
