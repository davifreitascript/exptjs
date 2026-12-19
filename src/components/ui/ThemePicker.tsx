import { Moon, Sun, Monitor } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'

const options = [['dark', Moon], ['light', Sun], ['system', Monitor]] as const

export default function ThemePicker() {
  const { theme, choose } = useTheme()
  return (
    <div role="group" aria-label="Color theme" className="flex rounded-full border border-line bg-surface p-1">
      {options.map(([mode, Icon]) => (
        <button key={mode} title={mode === 'system' ? 'Match system' : mode + ' theme'}
          aria-label={mode + ' theme'} aria-pressed={theme === mode}
          onClick={event => choose(mode, event.currentTarget)}
          className="grid size-10 place-items-center rounded-full text-muted hover:text-ink aria-pressed:bg-ink aria-pressed:text-canvas">
          <Icon size={17} aria-hidden />
        </button>
      ))}
    </div>
  )
}
