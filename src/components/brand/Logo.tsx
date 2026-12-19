import LogoIcon from './LogoIcon'

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-[0.14em] font-bold leading-none tracking-[-0.055em]">
      <LogoIcon compact={compact} />
      ExptJS
    </span>
  )
}
