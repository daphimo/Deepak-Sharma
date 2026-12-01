import { lazy, Suspense, useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { MorphToggle } from './components/MorphToggle'
import './new-updates.css'

const VerticalShowcase = lazy(() => import('./pages/VerticalShowcase'))
const ScrollMorphDemo = lazy(() => import('./components/ui/scroll-morph-demo'))
const ProjectsReelPage = lazy(() => import('./pages/ProjectsReelPage'))

function Metadata() {
  const { pathname } = useLocation()
  const original = useRef({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
  })

  useEffect(() => {
    const isMorph = pathname.endsWith('/morph')
    document.title = `${isMorph ? 'Morph experiment' : 'Interactive portfolio'} — Deepak Sharma`
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      'Deepak Sharma — Senior Shopify and frontend developer crafting thoughtful, high-performing digital experiences.',
    )
  }, [pathname])

  useEffect(() => () => {
    document.title = original.current.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', original.current.description)
  }, [])

  return null
}

export default function NewUpdatesApp() {
  return (
    <div className="new-updates-shell min-h-dvh min-w-[320px] overflow-x-hidden bg-[#0b0c0b] font-sans text-[#f1efe8] [color-scheme:dark] [font-synthesis:none] [text-rendering:optimizeLegibility] [&_*]:box-border [&_a]:cursor-pointer [&_a]:text-inherit [&_a]:no-underline [&_button]:cursor-pointer [&_button]:text-inherit [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-[1.4] [&_svg]:w-[1.1em] [&_::selection]:bg-[#c6ff3d] [&_::selection]:text-[#10110f] [&_:focus-visible]:outline [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-[#ff654d] [&_:focus-visible]:outline-offset-1">
      <Metadata />
      <Suspense fallback={<main className="grid h-dvh w-full place-items-center bg-[#0b0c0b] text-sm text-white/55">Loading experience…</main>}>
        <Routes>
          <Route index element={<VerticalShowcase />} />
          <Route path="projects" element={<ProjectsReelPage />} />
          <Route path="morph" element={<main className="min-h-dvh w-full overflow-x-hidden bg-[#0b0c0b]"><ScrollMorphDemo /></main>} />
          <Route path="*" element={<Navigate to="/new-updates" replace />} />
        </Routes>
      </Suspense>
      <MorphToggle />
    </div>
  )
}
