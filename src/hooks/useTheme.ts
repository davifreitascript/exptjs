import { useState } from 'react'
import { flushSync } from 'react-dom'

type Theme = 'dark' | 'light' | 'system'
const root = document.documentElement

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    (root.dataset.theme as Theme) || 'dark')

  function choose(next: Theme, button: HTMLButtonElement) {
    if (next === theme) return
    const apply = () => {
      root.dataset.theme = next
      try { localStorage.setItem('exptjs.theme', next) } catch { /* Storage disabled */ }
      flushSync(() => setTheme(next))
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply()
      return
    }
    const rect = button.getBoundingClientRect()
    root.style.setProperty('--x', rect.x + rect.width / 2 + 'px')
    root.style.setProperty('--y', rect.y + rect.height / 2 + 'px')
    root.classList.add('theme-change')
    const transition = document.startViewTransition(apply)
    transition.finished.finally(() => {
      if (!document.activeViewTransition) root.classList.remove('theme-change')
    })
  }
  return { theme, choose }
}
