import { useId } from 'react'

export default function LogoIcon({ compact = false }: { compact?: boolean }) {
  const id = useId()
  const fill = (name: string) => `url(#${id}-${name})`
  return (
    <svg aria-hidden="true" viewBox="0 0 420 320" className="w-[1.24em] shrink-0">
      {compact ? (
        <path fill="var(--brand)" d="M0 0h138l72 82 72-82h138L284 160l136 160H282l-72-82-72 82H0l136-160Z"/>
      ) : (
        <>
          <defs>
            <linearGradient id={id+'-top'} x2="95%" y2="60%">
              <stop stopColor="#ffb323"/><stop offset="1" stopColor="#ff6400"/>
            </linearGradient>
            <linearGradient id={id+'-shadow'} x2="85%" y2="95%">
              <stop stopColor="#ff7200"/><stop offset=".52" stopColor="#cc3900"/><stop offset="1" stopColor="#591400"/>
            </linearGradient>
            <linearGradient id={id+'-front'} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop stopColor="#ff5200"/><stop offset=".64" stopColor="#ff7900"/><stop offset="1" stopColor="#ff5b00"/>
            </linearGradient>
          </defs>
          <g data-fold="back">
            <path fill={fill('shadow')} d="M0 0h138l91 78-95 110Z"/>
            <path fill={fill('top')} d="M0 0h138l91 78-49 46Z"/>
            <path fill="#b53300" d="M124 200l97-70 95 57 92 133H257Z"/>
            <path fill={fill('shadow')} transform="rotate(180 308 252)" d="M208 184h151l79 78-42 54Z"/>
            <path fill={fill('front')} d="M191 187h125l92 133Z"/>
          </g>
          <g data-fold="front">
            <path fill={fill('shadow')} d="M220 187 420 0 316 187Z"/>
            <path fill={fill('front')} d="M0 320 90 186l78-44-60 90L291 0h129L310 134l-92 70-87 116Z"/>
            <path fill="#ffb01c" d="M291 0h12l-63 65Z"/>
          </g>
        </>
      )}
    </svg>
  )
}
