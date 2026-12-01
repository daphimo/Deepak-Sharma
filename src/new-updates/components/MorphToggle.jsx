import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'

export function MorphToggle() {
  const boundsRef = useRef(null)
  const draggedRef = useRef(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const onMorphPage = pathname.endsWith('/morph')

  return (
    <div ref={boundsRef} className="pointer-events-none fixed inset-0 z-[1000]">
      <motion.button
        type="button"
        className="pointer-events-auto absolute right-[max(12px,env(safe-area-inset-right))] top-[max(12px,env(safe-area-inset-top))] flex size-[68px] touch-none select-none flex-col items-center justify-center gap-0.5 rounded-full border border-white/25 bg-[#c6ff3d] p-0 text-[9px] font-semibold uppercase tracking-[.08em] text-[#10110f] shadow-[0_12px_38px_#0007] [cursor:grab] sm:right-[max(18px,env(safe-area-inset-right))] sm:top-[max(18px,env(safe-area-inset-top))] sm:size-[88px] sm:text-[11px] [&_i]:text-lg [&_i]:not-italic"
        drag
        dragConstraints={boundsRef}
        dragElastic={0.08}
        dragMomentum={false}
        whileDrag={{ scale: 1.08, cursor: 'grabbing' }}
        onDragStart={() => { draggedRef.current = false }}
        onDrag={(_, info) => {
          if (Math.abs(info.offset.x) + Math.abs(info.offset.y) > 6) draggedRef.current = true
        }}
        onClick={() => {
          if (draggedRef.current) {
            draggedRef.current = false
            return
          }
          navigate(onMorphPage ? '/new-updates' : '/new-updates/morph')
        }}
        aria-label={onMorphPage ? 'Return to the vertical showcase' : 'Open the morph page'}
      >
        <span>{onMorphPage ? 'Back' : 'Morph'}</span>
        <i aria-hidden="true">{onMorphPage ? '←' : '↗'}</i>
      </motion.button>
    </div>
  )
}
