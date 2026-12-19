import { metadata } from './config/seo'
import { Blog, Post, About, Showcase, Changelog, Missing } from '@/pages/Project'
import { posts } from '@/config/posts'
import { lazy, Suspense } from "react"
import { docs } from "@/config/docs"
import { Navigate } from "react-router-dom"
import Footer from "@/components/layout/Footer"
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useLayoutEffect, useRef } from 'react'
import Header from '@/components/layout/Header'

import Home from '@/pages/Home'

const Playground = lazy(() => import("@/pages/Playground"))
const Docs = lazy(() => import("@/pages/Docs"))
function Layout() {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)
  useLayoutEffect(() => {
    const {title,tags,canonical}=metadata(pathname,import.meta.env.VITE_SITE_URL||'')
    document.title=title
    document.head.querySelectorAll('meta[property^="og:"],meta[name^="twitter:"],meta[name="description"],meta[name="robots"],link[rel="canonical"]').forEach(el=>el.remove())
    for(const [key,value] of Object.entries(tags)) {
      const meta=document.createElement('meta')
      meta.setAttribute(key.startsWith('og:')?'property':'name',key)
      meta.content=value
      document.head.append(meta)
    }
    if(canonical) {
      const link=document.createElement('link')
      link.rel='canonical'
      link.href=canonical
      document.head.append(link)
    }
    window.scrollTo(0, 0)
    if (previousPath.current !== pathname) document.getElementById('content')?.focus({preventScroll:true})
    previousPath.current = pathname
  }, [pathname])
  return (
    <div className="flex min-h-dvh flex-col">
      <a className="skip-link" href="#content">Skip to content</a>
      <Header />
      <div key={pathname} id="content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/playground" element={<Suspense fallback={<p className="p-8">Loading editor…</p>}><Playground /></Suspense>} />
          <Route path="/docs" element={<Navigate replace to="/docs/introduction" />} />
          {docs.map((doc,index) => <Route key={doc.slug} path={doc.path} element={<Suspense fallback={<p className="p-8">Loading article…</p>}><Docs index={index}/></Suspense>} />)}
          <Route path="/blog" element={<Blog/>}/>
          {posts.map(post=><Route key={post.path} path={post.path} element={<Post post={post}/>}/>)}
          <Route path="/about" element={<About/>}/>
          <Route path="/changelog" element={<Changelog/>}/>
          <Route path="/showcase" element={<Showcase/>}/>
          <Route path="*" element={<Missing/>}/>
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default function App() {
  return <BrowserRouter><Layout /></BrowserRouter>
}
