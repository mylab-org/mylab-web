'use client'

import { useEffect, useState } from 'react'
import { NoticeSourceTag } from './notice-source-tag'
import { ITEM_HEIGHT_PX, ROLL_INTERVAL_MS } from '../config/const'
import { CARD_SHADOW } from '@/shared/constant/skeleton'
import { cn } from '@/shared/lib'
import { Text } from '@/shared/ui/override/text'
import type { NoticeSource, NoticeTickerItem } from '../model/types'

type Props = {
  className?: string
  items: NoticeTickerItem[]
  onViewAll?: (source: NoticeSource) => void
  onItemClick?: (item: NoticeTickerItem) => void
}

export const NoticeMobileBanner = ({ className, items, onViewAll, onItemClick }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    setActiveIndex(0)
  }, [items.length])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reduceMotion || items.length <= 1) return

    const timer = window.setInterval(() => {
      setActiveIndex(prev => (prev + 1) % items.length)
    }, ROLL_INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [reduceMotion, items.length])

  if (items.length === 0) return null

  const current = items[activeIndex]

  return (
    <div
      className={cn('bg-card flex items-center gap-2 rounded-[10px] px-4 py-2.5', CARD_SHADOW, className)}
      aria-live={'polite'}
      aria-label={'공지사항'}
    >
      {current && <NoticeSourceTag source={current.source} />}

      <button
        type={'button'}
        className={cn('relative min-w-0 flex-1 overflow-hidden text-left', onItemClick && 'cursor-pointer')}
        style={{ height: ITEM_HEIGHT_PX }}
        onClick={() => {
          if (current) onItemClick?.(current)
        }}
      >
        <ul
          className={cn('flex flex-col', !reduceMotion && 'transition-transform duration-500 ease-out')}
          style={{
            transform: reduceMotion ? undefined : `translateY(-${activeIndex * ITEM_HEIGHT_PX}px)`,
          }}
        >
          {(reduceMotion && current ? [current] : items).map(notice => (
            <li
              key={`${notice.source}-${notice.id}`}
              className={'flex items-center'}
              style={{ height: ITEM_HEIGHT_PX }}
            >
              <Text className={'text-foreground! line-clamp-1 text-[13px] font-medium'}>{notice.title}</Text>
            </li>
          ))}
        </ul>
      </button>

      <button
        type={'button'}
        disabled={!onViewAll || !current}
        onClick={e => {
          e.stopPropagation()
          if (current) onViewAll?.(current.source)
        }}
        className={
          'text-subtle-foreground shrink-0 text-[12px] font-medium whitespace-nowrap disabled:cursor-default disabled:opacity-50'
        }
      >
        전체보기
      </button>
    </div>
  )
}
