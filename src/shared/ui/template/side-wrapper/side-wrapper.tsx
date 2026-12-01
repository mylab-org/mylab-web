'use client'

import { Image } from 'next/dist/client/image-component'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { useEffect, useState } from 'react'
import { SideModalOverlayContext } from './side-modal-overlay-context'
import { useSideModalStore } from '@/shared/store'
import { Dialog, DialogClose, DialogOverlay, DialogPortal, DialogTitle } from '@/shared/ui/shadcn/dialog'

export const SideWrapper = () => {
  const isSideOpen = useSideModalStore(state => state.isSideOpen)
  const closeSideModal = useSideModalStore(state => state.closeSideModal)
  const Content = useSideModalStore(state => state.selectedContent)
  const Title = useSideModalStore(state => state.sideTitle)
  const [overlayHost, setOverlayHost] = useState<HTMLElement | null>(null)

  useEffect(() => {
    return () => closeSideModal()
  }, [])

  const handleOpenChange = (open: boolean) => {
    if (!open) closeSideModal()
  }

  return (
    <Dialog open={isSideOpen} onOpenChange={handleOpenChange}>
      <DialogPortal>
        <DialogOverlay
          className={
            'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 duration-200 supports-backdrop-filter:backdrop-blur-none'
          }
        />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          // 클릭 처리 중에 닫혀 DOM에서 사라진 요소(Confirm·Alert 버튼 등)는 바깥 클릭으로 보지 않음
          onInteractOutside={e => {
            if (e.target instanceof Node && !e.target.isConnected) e.preventDefault()
          }}
          className={
            // transition-none: 리사이즈로 PC↔모바일 레이아웃이 바뀔 때 width/transform 보간 방지
            'bg-card text-foreground fixed z-50 flex flex-col overflow-hidden shadow-lg transition-none outline-none ' +
            'data-[state=closed]:animate-out data-[state=open]:animate-in ' +
            // mobile: 풀스크린 + 열림/닫힘 fade
            'inset-y-0 right-0 h-dvh w-full rounded-none ' +
            'max-lg:data-[state=closed]:fade-out-0 max-lg:data-[state=open]:fade-in-0 max-lg:duration-200 ' +
            // desktop: 중앙 모달 + 열림/닫힘 zoom/fade
            'lg:inset-auto lg:top-1/2 lg:left-1/2 lg:h-[calc(100dvh-2rem)] lg:max-h-[calc(100dvh-2rem)] lg:w-[calc(100%-2rem)] lg:max-w-[1000px] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rounded-[20px] ' +
            'lg:data-[state=closed]:fade-out-0 lg:data-[state=closed]:zoom-out-95 lg:data-[state=open]:fade-in-0 lg:data-[state=open]:zoom-in-95 lg:duration-200'
          }
        >
          <SideModalOverlayContext.Provider value={overlayHost}>
            <div className={'flex shrink-0 items-center justify-between px-5 py-5 lg:px-6'}>
              <DialogTitle asChild>
                <h3 className={'font-pretendard text-[18px] leading-8 font-bold! lg:text-[24px]'}>{Title}</h3>
              </DialogTitle>
              <DialogClose className={'text-muted-foreground block shrink-0 cursor-pointer'}>
                <Image src={'icon/x.svg'} alt={''} width={36} height={36} className={'block dark:invert'} />
              </DialogClose>
            </div>
            <div className={'relative flex min-h-0 flex-1 flex-col overflow-y-auto'}>{Content && <Content />}</div>
            {/* 하단 시트 오버레이 호스트 — fixed 모달 박스 기준, 헤더 포함 전체 덮음 */}
            <div ref={setOverlayHost} className={'pointer-events-none absolute inset-0 z-50'} />
          </SideModalOverlayContext.Provider>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}
