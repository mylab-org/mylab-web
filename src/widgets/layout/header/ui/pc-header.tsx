'use client'

import { Image } from 'next/dist/client/image-component'
import { useState } from 'react'
import { AlarmWrapper } from '@/entities/alarm'
import { NoticeTicker } from '@/entities/notice'
import { NOTICE_SOURCE_TAG } from '@/entities/notice/config/const'
import type { NoticeTickerItem } from '@/entities/notice/model/types'
import { BoardPostDetailModal, useNoticeTickerHook } from '@/features/board'

export const PcHeader = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [selectedNotice, setSelectedNotice] = useState<NoticeTickerItem | null>(null)
  const { items, goToNoticeBoard } = useNoticeTickerHook()

  return (
    <header className={'relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-10 gap-y-3'}>
      <div className={'col-start-1 row-start-1 flex shrink-0 cursor-pointer items-center gap-[10px]'}>
        <Image src={'/Mylab_Logo.png'} alt={'로고'} width={40} height={40} />
        <h1 className={'text-foreground text-[28px] leading-none font-extrabold md:text-[32px]'}>
          My<span className={'text-brand'}>Lab</span>
        </h1>
      </div>

      <NoticeTicker
        className={'col-span-3 row-start-2 min-w-0 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:mx-2'}
        items={items}
        onViewAll={goToNoticeBoard}
        onItemClick={setSelectedNotice}
      />

      <div className={'col-start-3 row-start-1 shrink-0'}>
        <Image
          className={'cursor-pointer'}
          src={'/icon/icon_main_alarm.svg'}
          alt={'알림'}
          width={35}
          height={35}
          onClick={() => setIsOpen(prev => !prev)}
        />
      </div>
      <AlarmWrapper isOpen={isOpen} onClose={() => setIsOpen(false)} />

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
    </header>
  )
}
