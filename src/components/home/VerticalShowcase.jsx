import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { BookOpen, BriefcaseBusiness, Code2, House, Mail } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import RouteErrorBoundary from '../RouteErrorBoundary'
import { subscribeToPortfolioPreloaderComplete } from '../../lib/portfolio-preloader-lifecycle'
import { Keyboard, Mousewheel } from 'swiper/modules'
import { Swiper, SwiperSlide, useSwiperSlide } from 'swiper/react'
import 'swiper/css'

const RobotHeroDemo = lazy(() => import('./sections/RobotHeroDemo'))
const ContactSlide = lazy(() => import('./sections/ContactSlide'))
const OrbitalHeroDemo = lazy(() => import('./sections/OrbitalHeroDemo'))
const StackFeatureSection = lazy(() => import('./sections/StackFeatureSection'))
const WorkSlide = lazy(() => import('./sections/WorkSlide'))

const slides = [
  { label: 'Introduction', Slide: RobotHeroDemo },
  { label: 'Projects', Slide: WorkSlide },
  { label: 'Knowledge', Slide: OrbitalHeroDemo },
  { label: 'Technologies', Slide: StackFeatureSection },
  { label: 'Contact', Slide: ContactSlide },
]
const sectionNavigation = [
  { label: 'Introduction', Icon: House, slide: 0 },
  { label: 'Projects', Icon: BriefcaseBusiness, slide: 1 },
  { label: 'Knowledge', Icon: BookOpen, slide: 2 },
  { label: 'Technologies', Icon: Code2, slide: 3 },
  { label: 'Contact', Icon: Mail, slide: 4 },
]

function ShowcaseSlide({ Slide, keepMounted = false }) {
  const { isActive, isPrev, isNext } = useSwiperSlide()
  if (!keepMounted && !isActive && !isPrev && !isNext) return null
  return <RouteErrorBoundary resetKey={Slide}>
    <Suspense fallback={<div className="h-full min-h-full w-full bg-[#0b0c0b]" aria-hidden="true" />}>
      <Slide embedded isActive={isActive} />
    </Suspense>
  </RouteErrorBoundary>
}

export default function VerticalShowcase() {
  const swiperRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [preloaderComplete, setPreloaderComplete] = useState(false)
  const [mobileViewport, setMobileViewport] = useState(() => typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 760px)').matches)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined
    const media = window.matchMedia('(max-width: 760px)')
    const update = () => setMobileViewport(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => subscribeToPortfolioPreloaderComplete(() => setPreloaderComplete(true)), [])

  useEffect(() => {
    const pendingSlide = Number(sessionStorage.getItem('portfolio:slide'))
    if (Number.isInteger(pendingSlide) && pendingSlide > 0) {
      swiperRef.current?.slideTo(pendingSlide, 0)
      sessionStorage.removeItem('portfolio:slide')
    }
    const navigate = (event) => {
      const index = event.detail?.index
      if (Number.isInteger(index)) swiperRef.current?.slideTo(index)
    }
    window.addEventListener('portfolio:navigate', navigate)
    return () => window.removeEventListener('portfolio:navigate', navigate)
  }, [])

  useEffect(() => {
    const previous = document.body.style.overflow
    if (!mobileViewport) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [mobileViewport])

  return (
    <main className={`relative isolate h-dvh min-h-svh w-full overflow-hidden bg-[#0b0c0b]${preloaderComplete ? ' is-opening-complete' : ''}`}>
      <Swiper
        role="region"
        onSwiper={(swiper) => { swiperRef.current = swiper }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.activeIndex)
          window.dispatchEvent(new CustomEvent('portfolio:sectionchange', { detail: { index: swiper.activeIndex } }))
        }}
        className="relative z-10 h-full w-full overflow-hidden bg-transparent"
        direction="vertical"
        slidesPerView={1}
        allowTouchMove={mobileViewport}
        touchStartPreventDefault={false}
        touchAngle={45}
        threshold={6}
        speed={reduceMotion ? 0 : 850}
        modules={[Mousewheel, Keyboard]}
        mousewheel={{ forceToAxis: true, releaseOnEdges: false, thresholdDelta: 18, thresholdTime: 450 }}
        keyboard={{ enabled: true, onlyInViewport: true }}
        resistanceRatio={0}
        aria-label="Portfolio sections"
      >
        {slides.map(({ label, Slide, keepMounted }) => (
          <SwiperSlide key={label} aria-label={label} className="flex h-full min-h-svh w-full items-stretch justify-stretch overflow-hidden bg-transparent [&>*]:h-full [&>*]:min-h-0 [&>*]:min-w-0 [&>*]:w-full">
            <ShowcaseSlide Slide={Slide} keepMounted={keepMounted} />
          </SwiperSlide>
        ))}
      </Swiper>
      <nav className="absolute right-[clamp(10px,2vw,28px)] top-1/2 z-[60] flex w-max -translate-y-1/2 flex-col items-end gap-2 max-[760px]:right-2 max-[760px]:gap-[5px]" aria-label="Portfolio slides">
        {sectionNavigation.map(({ label, Icon, slide: slideIndex }, index) => {
          const active = slideIndex === activeIndex
          return (
            <button
              key={label}
              type="button"
              className={`group flex h-[42px] min-w-[42px] items-center justify-end rounded-sm border px-[11px] text-right shadow-[0_4px_18px_#0004] transition-[opacity,background-color,border-color,color] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d] max-[760px]:h-10 max-[760px]:min-w-10 max-[760px]:px-2.5${active ? ' border-[#c6ff3d] bg-[#c6ff3d] text-[#10110f] opacity-100' : ' border-white/20 bg-[#111b] text-white opacity-55 hover:border-[#c6ff3d]/45 hover:bg-[#1a1c17] hover:opacity-95'}`}
              aria-label={`${String(index + 1).padStart(2, '0')} ${label}`}
              aria-current={active ? 'step' : undefined}
              onClick={() => swiperRef.current?.slideTo(slideIndex)}
            >
              <span className="max-w-0 overflow-hidden text-[9px] uppercase leading-none tracking-[.12em] opacity-0 transition-[max-width,margin-right,opacity] duration-300 group-focus-visible:max-w-[140px] group-focus-visible:mr-2 group-focus-visible:opacity-100 max-[760px]:text-[8px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:max-w-[140px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:mr-2 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100" aria-hidden="true">{label}</span>
              <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" strokeWidth={1.7} />
            </button>
          )
        })}
      </nav>
    </main>
  )
}
