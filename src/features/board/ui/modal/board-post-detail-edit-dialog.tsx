'use client'

import { BoardUpdateForm } from '../board-update-form'
import type { PostType } from '@/entities/board/model/types'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/shared/ui/override/dialog'

type Props = {
  open: boolean
  post: PostType
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export const BoardPostDetailEditDialog = ({ open, post, onOpenChange, onSuccess }: Props) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton className={'sm:max-w-[560px]'} onCloseAutoFocus={event => event.preventDefault()}>
        <DialogHeader>
          <DialogTitle>게시글 수정</DialogTitle>
          <DialogDescription className={'sr-only'}>게시글 제목과 내용을 수정합니다.</DialogDescription>
        </DialogHeader>
        <BoardUpdateForm post={post} onSuccess={onSuccess} />
      </DialogContent>
    </Dialog>
  )
}
