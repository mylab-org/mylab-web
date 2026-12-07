'use client'

import { useState } from 'react'
import { NoticeMobileBanner } from '@/entities/notice'
import { NOTICE_SOURCE_TAG } from '@/entities/notice/config/const'
import type { NoticeTickerItem } from '@/entities/notice/model/types'
import { BoardPostDetailModal, useNoticeTickerHook } from '@/features/board'

export const NoticeMobileEntryBanner = () => {
  const { items, goToNoticeBoard } = useNoticeTickerHook()
  const [selectedNotice, setSelectedNotice] = useState<NoticeTickerItem | null>(null)

  return (
    <>
      <NoticeMobileBanner
        className={'w-full'}
        items={items}
        onViewAll={goToNoticeBoard}
        onItemClick={setSelectedNotice}
      />
      <BoardPostDetailModal
        open={selectedNotice !== null}
        postId={selectedNotice?.id ?? null}
        categoryName={selectedNotice ? NOTICE_SOURCE_TAG[selectedNotice.source].label : undefined}
        hideComments
        hideManageActions={selectedNotice?.source === 'service'}
        onOpenChange={open => {
          if (!open) setSelectedNotice(null)
        }}
      />
    </>
  )
}
