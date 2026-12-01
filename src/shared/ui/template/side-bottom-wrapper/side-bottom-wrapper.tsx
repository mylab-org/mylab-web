'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { useSideModalOverlayHost } from '@/shared/ui/template/side-wrapper/side-modal-overlay-context'

interface SideModalWrapProps {
  children: React.ReactNode
  activeBtn?: React.ReactNode
  onClose?: () => void
  isOpen: boolean
}

export const SideBottomWrapper = ({ activeBtn, children, onClose, isOpen }: SideModalWrapProps) => {
  const overlayHost = useSideModalOverlayHost()

  const handleClose = (e: React.MouseEvent<HTMLElement>) => {
    if (e.target === e.currentTarget) {
      onClose?.()
    }
  }

  const sheet = (
    <AnimatePresence>
      {isOpen && (
        <motion.section
          onClick={handleClose}
          className={'pointer-events-auto absolute inset-0 flex h-full w-full items-end overflow-hidden bg-gray-900/20'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className={'bg-card text-foreground flex w-full flex-col rounded-t-[24px] px-5 lg:px-10'}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className={'flex items-center justify-center py-2.5'}>
              <div className={'bg-muted h-2.5 w-[200px] cursor-pointer rounded-[10px]'} onClick={handleClose} />
            </div>
            {children}
            {activeBtn && activeBtn}
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  )

  // 호스트 준비 전엔 기존처럼 본문 기준 absolute (레이아웃 자리 유지)
  if (!overlayHost) {
    return (
      <div className={'pointer-events-none absolute inset-0 z-50'} aria-hidden={!isOpen}>
        {sheet}
      </div>
    )
  }

  return createPortal(sheet, overlayHost)
}
