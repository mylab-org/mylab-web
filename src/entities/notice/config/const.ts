import type { NoticeSource } from '../model/types'

export const ITEM_HEIGHT_PX = 20
export const ROLL_INTERVAL_MS = 3200

// 아래는 PC NoticeTicker 관련 상수
export const FLIP_DURATION_MS = 700
/** 로고(40px)와 맞춰 헤더 높이 증가를 막음 */
export const CARD_HEIGHT = 36
export const PRISM_DEPTH = CARD_HEIGHT / 2

export const NOTICE_SOURCE_TAG: Record<NoticeSource, { label: string; className: string }> = {
  service: {
    label: '마이랩 공지',
    className: 'bg-brand text-brand-foreground',
  },
  lab: {
    label: '연구실 공지',
    className: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
  },
}
