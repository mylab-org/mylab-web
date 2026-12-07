'use client'

import { Ellipsis } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/override/dropdown-menu'

type Props = {
  onEdit: () => void
  onDelete: () => void
  isDeletePending?: boolean
  /** 접근성 라벨 */
  ariaLabel?: string
}

/**
 * 수정/삭제 더보기 메뉴.
 * Confirm 등 다른 Dialog와 겹칠 때 pointer-events 잠김을 피하려고 modal={false}.
 */
export const EditDeleteMoreMenu = ({ onEdit, onDelete, isDeletePending, ariaLabel = '더보기' }: Props) => {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        className={'text-muted-foreground hover:bg-muted shrink-0 cursor-pointer rounded-[8px] p-1 outline-none'}
        aria-label={ariaLabel}
      >
        <Ellipsis strokeWidth={2} className={'size-5'} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={'end'}>
        <DropdownMenuItem onSelect={onEdit}>수정</DropdownMenuItem>
        <DropdownMenuItem variant={'destructive'} onSelect={onDelete} disabled={isDeletePending}>
          삭제
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
