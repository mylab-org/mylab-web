'use client'

import { NoticeMobileBanner } from '@/entities/notice'
import { useNoticeBoardPathHook } from '@/features/board'

export const NoticeMobileEntryBanner = () => {
  const { goToNoticeBoard, canGoToNoticeBoard } = useNoticeBoardPathHook()

  return <NoticeMobileBanner className={'w-full'} onViewAll={goToNoticeBoard} canViewAll={canGoToNoticeBoard} />
}
