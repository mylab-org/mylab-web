import { NOTICE_SOURCE_TAG } from '../config/const'
import { cn } from '@/shared/lib'
import type { NoticeSource } from '../model/types'

type Props = {
  source: NoticeSource
  className?: string
}

export const NoticeSourceTag = ({ source, className }: Props) => {
  const { label, className: toneClassName } = NOTICE_SOURCE_TAG[source]

  return (
    <span
      className={cn('shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide', toneClassName, className)}
    >
      {label}
    </span>
  )
}
