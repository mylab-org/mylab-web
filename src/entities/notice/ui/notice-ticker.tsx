'use client'

import { useEffect, useState } from 'react'
import { NoticeSourceTag } from './notice-source-tag'
import { CARD_HEIGHT, FLIP_DURATION_MS, PRISM_DEPTH, ROLL_INTERVAL_MS } from '../config/const'
import { CARD_SHADOW } from '@/shared/constant/skeleton'
import { cn } from '@/shared/lib'
import { Text } from '@/shared/ui/override/text'
import type { NoticeSource, NoticeTickerItem } from '../model/types'

const NoticeFace = ({ item, onClick }: { item: NoticeTickerItem; onClick?: (item: NoticeTickerItem) => void }) => (
  <button
    type={'button'}
    className={cn(
      'flex h-full w-full items-center gap-2 px-3 text-left group-hover:pr-16',
      onClick && 'cursor-pointer',
    )}
    onClick={() => onClick?.(item)}
  >
    <NoticeSourceTag source={item.source} />
    <Text className={'text-foreground! line-clamp-1 text-[13px] font-semibold md:text-[14px]'}>{item.title}</Text>
  </button>
)

const ViewAllOverlay = ({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) => (
  <div
    className={
      'from-card via-card/95 pointer-events-none absolute inset-y-0 right-0 z-30 flex items-center bg-gradient-to-l to-transparent pl-6 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100'
    }
  >
    <button
      type={'button'}
      disabled={disabled}
      onClick={e => {
        e.stopPropagation()
        onClick()
      }}
      className={
        'text-subtle-foreground hover:text-foreground cursor-pointer px-3 text-[12px] font-medium whitespace-nowrap disabled:cursor-default disabled:opacity-50'
      }
    >
      전체보기
    </button>
  </div>
)

type Props = {
  className?: string
  items: NoticeTickerItem[]
  onViewAll?: (source: NoticeSource) => void
  onItemClick?: (item: NoticeTickerItem) => void
}

export const NoticeTicker = ({ className, items, onViewAll, onItemClick }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    setActiveIndex(0)
    setIsFlipping(false)
  }, [items.length])

  const current = items[activeIndex]
  const next = items[(activeIndex + 1) % items.length]

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reduceMotion || isPaused || isFlipping || items.length <= 1) return

    const timer = window.setTimeout(() => {
      setIsFlipping(true)
    }, ROLL_INTERVAL_MS)

    return () => window.clearTimeout(timer)
  }, [activeIndex, isPaused, isFlipping, reduceMotion, items.length])

  useEffect(() => {
    if (!isFlipping) return

    const timer = window.setTimeout(() => {
      setActiveIndex(prev => (prev + 1) % items.length)
      setIsFlipping(false)
    }, FLIP_DURATION_MS)

    return () => window.clearTimeout(timer)
  }, [isFlipping, items.length])

  if (items.length === 0 || !current) return null

  const handleViewAll = () => {
    if (!current) return
    onViewAll?.(current.source)
  }

  if (reduceMotion) {
    return (
      <div className={cn('flex h-10 min-w-0 flex-1 items-center justify-center', className)} aria-label={'공지사항'}>
        <div
          className={'border-border bg-card group relative w-full max-w-md overflow-hidden rounded-[8px] border'}
          style={{ height: CARD_HEIGHT }}
        >
          <NoticeFace item={current} onClick={onItemClick} />
          <ViewAllOverlay onClick={handleViewAll} disabled={!onViewAll} />
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn('flex h-10 min-w-0 flex-1 items-center justify-center', className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-live={'polite'}
      aria-label={'공지사항'}
    >
      <div
        className={'group relative w-full'}
        style={{
          height: CARD_HEIGHT,
          perspective: '1100px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          className={'relative h-full w-full'}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipping ? 'rotateX(90deg)' : 'rotateX(0deg)',
            transition: isFlipping ? `transform ${FLIP_DURATION_MS}ms cubic-bezier(0.4, 0.0, 0.2, 1)` : 'none',
          }}
        >
          <div
            className={cn('bg-card absolute inset-0 overflow-hidden rounded-[8px]', CARD_SHADOW)}
            style={{
              backfaceVisibility: 'hidden',
              transform: `rotateX(0deg) translateZ(${PRISM_DEPTH}px)`,
            }}
          >
            <div
              style={{
                height: '100%',
                opacity: isFlipping ? 0 : 1,
                transition: isFlipping ? `opacity ${Math.round(FLIP_DURATION_MS * 0.4)}ms ease-out` : 'none',
              }}
            >
              <NoticeFace item={current} onClick={onItemClick} />
            </div>
          </div>

          <div
            aria-hidden
            className={'bg-muted absolute inset-x-0 top-0 rounded-[8px]'}
            style={{
              height: PRISM_DEPTH * 2,
              backfaceVisibility: 'hidden',
              transform: `rotateX(90deg) translateZ(${PRISM_DEPTH}px)`,
              transformOrigin: 'center top',
            }}
          />

          <div
            className={cn('bg-card absolute inset-0 overflow-hidden rounded-[8px]', CARD_SHADOW)}
            style={{
              backfaceVisibility: 'hidden',
              transform: `rotateX(-90deg) translateZ(${PRISM_DEPTH}px)`,
            }}
          >
            {next && <NoticeFace item={next} />}
          </div>
        </div>

        <ViewAllOverlay onClick={handleViewAll} disabled={!onViewAll} />
      </div>
    </div>
  )
}
