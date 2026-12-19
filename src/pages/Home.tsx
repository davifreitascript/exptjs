import { useHomeMotion } from '@/animations/useHomeMotion'
import Sections from "@/features/home/Sections"
import { ArrowRight, SquareTerminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroMark from '@/features/home/HeroMark'

export default function Home() {
  const root = useHomeMotion()
  return (
    <main ref={root} className="home min-w-0">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-[6vw] py-10 lg:grid-cols-2 lg:py-20">
        <section className="text-center lg:text-left">
          <p className="flex items-center justify-center gap-3 font-mono text-xs tracking-widest uppercase lg:justify-start">
            <span className="h-px w-8 bg-brand" /> ExptJS <span className="text-muted">/</span> v1.0.0
          </p>
          <h1 className="my-6 text-[clamp(2.65rem,8.5vw,5rem)] leading-[1.02] font-bold tracking-[-.065em] lg:text-[clamp(4rem,6.35vw,6.2rem)]">
            The next<br/> evolution of<br/> <span className="text-accent">JavaScript.</span>
          </h1>
          <p className="mx-auto max-w-md text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            An experimental frontend framework for building fast, expressive web experiences.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold lg:justify-start">
            <Link to="/docs" className="group flex h-12 items-center gap-3 rounded-xl bg-[#ff7026] px-5 text-black hover:bg-[#ff884a]">
              Get started <ArrowRight size={17} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"/>
            </Link>
            <Link to="/playground" className="flex h-12 items-center gap-2 rounded-xl border border-line bg-surface px-4 hover:border-accent">
              <SquareTerminal size={17}/> Playground
            </Link>
          </div>
        </section>
        <HeroMark />
      </div>
      <Sections />
    </main>
  )
}
