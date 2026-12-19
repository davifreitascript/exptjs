import { Link } from 'react-router-dom'
import Logo from '@/components/brand/Logo'
import { pages } from '@/config/navigation'

export default function Footer() {
  return <footer className="border-t border-line">
    <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-8 px-[6vw] py-14 md:grid-cols-[2fr_1fr_1fr]">
      <div className="col-span-2 md:col-span-1">
        <Link to="/" className="inline-flex text-2xl"><Logo compact /></Link>
        <p className="mt-4 max-w-xs text-sm text-muted">A fictional JavaScript framework created for a frontend portfolio.</p>
      </div>
      {['Develop','Project'].map((title,i) => <nav key={title} aria-label={title} className="flex flex-col items-start gap-3 text-sm">
        <strong>{title}</strong>
        {pages.filter(p => ['/docs','/playground','/changelog'].includes(p.path) === (i===0)).map(p =>
          <Link className="text-muted hover:text-accent" key={p.path} to={p.path}>{p.title}</Link>)}
      </nav>)}
    </div>
  </footer>
}
