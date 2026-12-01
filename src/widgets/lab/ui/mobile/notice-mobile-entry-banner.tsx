'use client'

import { NoticeMobileBanner } from '@/entities/notice'
import { useNoticeTickerHook } from '@/features/board'

export const NoticeMobileEntryBanner = () => {
  const { items, goToNoticeBoard } = useNoticeTickerHook()

  return <NoticeMobileBanner className={'w-full'} items={items} onViewAll={goToNoticeBoard} />
}
