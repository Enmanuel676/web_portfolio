import type { RefObject } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'

import { LiquidGlass } from './LiquidGlass'
import { GlassIconButton } from './GlassIconButton'

const EASE = [0.23, 1, 0.32, 1] as const

export type GlassTone = 'dark' | 'light'

export type DraggableGlassPlayerProps = {
  tone?: GlassTone
  tint?: number
  blur?: number
  distortion?: number
  radius?: number
  cover: string
  coverAlt: string
  title: string
  artist: string
  elapsed: string
  remaining: string
  /** 0–100 */
  progress: number
  playing: boolean
  onTogglePlay: () => void
  onPrev?: () => void
  onNext?: () => void
  /** ref of the area the card can be dragged within */
  constraints?: RefObject<HTMLElement | null>
  /** hint shown under the card; pass null to hide */
  hint?: string | null
}

/**
 * DraggableGlassPlayer — the reusable draggable widget: a liquid-glass
 * music-player card. Drag it to watch the background bend through it.
 */
export function DraggableGlassPlayer({
  tone = 'dark',
  tint,
  blur,
  distortion,
  radius = 28,
  cover,
  coverAlt,
  title,
  artist,
  elapsed,
  remaining,
  progress,
  playing,
  onTogglePlay,
  onPrev,
  onNext,
  constraints,
  hint = 'Arrastra la tarjeta para ver el efecto',
}: DraggableGlassPlayerProps) {
  const reduce = useReducedMotion()
  const ink = tone === 'dark' ? 'text-white' : 'text-neutral-900'
  const inkMuted = tone === 'dark' ? 'text-white/75' : 'text-neutral-700'

  return (
    <>
      <motion.div
        drag
        dragConstraints={constraints}
        dragElastic={0.08}
        dragMomentum={false}
        whileDrag={reduce ? undefined : { scale: 1.02 }}
        transition={{ duration: 0.2, ease: EASE }}
        className="w-full cursor-grab touch-none select-none active:cursor-grabbing"
      >
        <LiquidGlass tone={tone} tint={tint} blur={blur} distortion={distortion} radius={radius} className={`p-5 ${ink}`}>
          <div className="flex items-center gap-4">
            <img
              src={cover}
              alt={coverAlt}
              draggable={false}
              className="h-16 w-16 shrink-0 rounded-2xl object-cover"
              style={{ objectPosition: '30% 60%' }}
            />
            <div className="min-w-0">
              <p className="truncate text-[17px] font-semibold leading-tight">{title}</p>
              <p className={`truncate text-sm ${inkMuted}`}>{artist}</p>
            </div>
          </div>

          <div className="mt-5">
            <div
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progreso de reproducción"
              className={`h-1.5 overflow-hidden rounded-full ${tone === 'dark' ? 'bg-white/25' : 'bg-neutral-900/15'}`}
            >
              <div
                className={`h-full rounded-full ${tone === 'dark' ? 'bg-white' : 'bg-neutral-900'}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className={`mt-1.5 flex justify-between text-[11px] tabular-nums ${inkMuted}`}>
              <span>{elapsed}</span>
              <span>{remaining}</span>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-center gap-6 sm:gap-8">
            <GlassIconButton label="Anterior" reduce={reduce} tone={tone} onClick={onPrev}>
              <SkipBack className="h-6 w-6" fill="currentColor" />
            </GlassIconButton>
            <GlassIconButton
              label={playing ? 'Pausar' : 'Reproducir'}
              reduce={reduce}
              large
              tone={tone}
              pressed={playing}
              onClick={onTogglePlay}
            >
              {playing ? <Pause className="h-8 w-8" fill="currentColor" /> : <Play className="h-8 w-8" fill="currentColor" />}
            </GlassIconButton>
            <GlassIconButton label="Siguiente" reduce={reduce} tone={tone} onClick={onNext}>
              <SkipForward className="h-6 w-6" fill="currentColor" />
            </GlassIconButton>
          </div>
        </LiquidGlass>
      </motion.div>
      {hint && <p className={`mt-3 text-center text-xs drop-shadow-sm ${inkMuted}`}>{hint}</p>}
    </>
  )
}
