import { lazy, Suspense, useEffect } from 'react'
import { Keyboard, Mousewheel, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide, useSwiperSlide } from 'swiper/react'
import { Link } from 'react-router-dom'
import 'swiper/css'
import 'swiper/css/pagination'

const RobotHeroDemo = lazy(() => import('../components/ui/robot-hero-demo'))
const LunarGravityCard = lazy(() => import('../components/ui/lunar-gravity-card'))
const OrbitalHeroDemo = lazy(() => import('../components/ui/orbital-hero-demo'))
const StackFeatureSection = lazy(() => import('../components/ui/stack-feature-section'))
const ImageStreamDemo = lazy(() => import('../components/ui/image-stream-demo'))

const slides = [
  ['Introduction', RobotHeroDemo],
  ['Lunar', LunarGravityCard],
  ['Orbital', OrbitalHeroDemo],
  ['Stack', StackFeatureSection],
  ['Stream', ImageStreamDemo],
]

function ShowcaseSlide({ Slide }) {
  const { isActive, isPrev, isNext } = useSwiperSlide()
  if (!isActive && !isPrev && !isNext) return null
  return <Suspense fallback={<div className="h-full min-h-full w-full bg-[#0b0c0b]" aria-label="Loading section" />}><Slide embedded isActive={isActive} /></Suspense>
}

export default function VerticalShowcase() {
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [])

  return (
    <main className="h-dvh min-h-svh w-full">
      <Swiper
        className="h-full w-full overflow-hidden bg-[#0b0c0b]"
        direction="vertical"
        slidesPerView={1}
        speed={850}
        modules={[Mousewheel, Keyboard, Pagination]}
        mousewheel={{ forceToAxis: true, releaseOnEdges: false, thresholdDelta: 18, thresholdTime: 450 }}
        keyboard={{ enabled: true, onlyInViewport: true }}
        pagination={{
          clickable: true,
          renderBullet: (index, className) => `<button class="${className}" type="button"><span>${slides[index][0]}</span></button>`,
        }}
        resistanceRatio={0}
        aria-label="Portfolio sections"
      >
        {slides.map(([label, Slide]) => (
          <SwiperSlide key={label} aria-label={label} className="flex h-full min-h-svh w-full items-stretch justify-stretch overflow-hidden [&>*]:h-full [&>*]:min-h-0 [&>*]:min-w-0 [&>*]:w-full">
            <ShowcaseSlide Slide={Slide} />
          </SwiperSlide>
        ))}
      </Swiper>
      <Link className="fixed right-[max(12px,env(safe-area-inset-right))] bottom-[max(12px,env(safe-area-inset-bottom))] z-[900] inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-white/15 bg-[#0d0e0cde] py-0 pl-3.5 pr-2.5 text-[9px] uppercase tracking-[.1em] text-[#f1efe8] shadow-xl backdrop-blur-md transition hover:-translate-y-1 hover:border-white/40 hover:bg-[#141612] sm:right-[max(24px,env(safe-area-inset-right))] sm:bottom-[max(24px,env(safe-area-inset-bottom))] sm:min-h-[54px] sm:pl-5 sm:pr-[18px] sm:text-[11px]">
        <span className="text-white/55">Explore</span> Projects
        <i aria-hidden="true" className="ml-1.5 grid size-[26px] place-items-center rounded-full bg-[#c6ff3d] text-sm not-italic text-[#111] transition group-hover:rotate-45">↗</i>
      </Link>
    </main>
  )
}
