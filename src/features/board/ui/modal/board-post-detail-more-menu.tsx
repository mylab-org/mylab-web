'use client'

import { MoreHorizontal } from 'lucide-react'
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
}

export const BoardPostDetailMoreMenu = ({ onEdit, onDelete, isDeletePending }: Props) => {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        className={'text-subtle-foreground hover:bg-muted shrink-0 cursor-pointer rounded-[8px] p-1 outline-none'}
        aria-label={'더보기'}
      >
        <MoreHorizontal className={'h-5 w-5'} />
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
