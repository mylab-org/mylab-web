'use client'

import { X } from 'lucide-react'
import { BoardPostDetailContent } from './board-post-detail-content'
import { BoardPostDetailEditDialog } from './board-post-detail-edit-dialog'
import { BoardPostDetailHeader } from './board-post-detail-header'
import { BoardPostDetailLikeActions } from './board-post-detail-like-actions'
import { useBoardPostDetailModalHook } from '../../model/use-board-post-detail-modal-hook'
import { cn } from '@/shared/lib'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/override/dialog'
import { EditDeleteMoreMenu } from '@/shared/ui/override/edit-delete-more-menu'
import { Text } from '@/shared/ui/override/text'
import { DialogPortal } from '@/shared/ui/shadcn/dialog'

type Props = {
  open: boolean
  postId: number | null
  categoryName?: string
  /** 공지 등 댓글 비허용 게시글 */
  hideComments?: boolean
  /** 마이랩 공지 등 수정·삭제 비허용 */
  hideManageActions?: boolean
  onOpenChange: (open: boolean) => void
}

export const BoardPostDetailModal = ({
  open,
  postId,
  categoryName,
  hideComments = false,
  hideManageActions = false,
  onOpenChange,
}: Props) => {
  const {
    post,
    isPending,
    isError,
    isEditOpen,
    isConfirmOpen,
    isLikePending,
    isDeletePending,
    createdAtLabel,
    handleDetailOpenChange,
    handleEditOpenChange,
    openEdit,
    handleToggleLike,
    handleCommentAdded,
    handleDeletePost,
    handleEditSuccess,
  } = useBoardPostDetailModalHook({ open, postId, onOpenChange })

  const moreMenu =
    post?.isMine && !hideManageActions ? (
      <EditDeleteMoreMenu onEdit={openEdit} onDelete={handleDeletePost} isDeletePending={isDeletePending} />
    ) : undefined

  const likeActions = post ? (
    <BoardPostDetailLikeActions
      post={post}
      hideComments={hideComments}
      isLikePending={isLikePending}
      onToggleLike={handleToggleLike}
    />
  ) : null

  return (
    <>
      <Dialog open={open} onOpenChange={handleDetailOpenChange}>
        <DialogPortal>
          <DialogClose asChild>
            <button
              type={'button'}
              aria-label={'닫기'}
              className={cn(
                'fixed top-2 right-2 z-[60] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full',
                'text-black transition-colors',
              )}
            >
              <X className={'h-5 w-5'} />
            </button>
          </DialogClose>
        </DialogPortal>

        <DialogContent
          showCloseButton={false}
          className={'flex h-[min(720px,85vh)] max-h-[85vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-[920px]'}
          onPointerDownOutside={event => {
            const target = event.target
            if (target instanceof Element && target.closest('[data-slot="dropdown-menu-content"]')) {
              event.preventDefault()
              return
            }
            if (isEditOpen || isConfirmOpen) {
              event.preventDefault()
            }
          }}
          onInteractOutside={event => {
            const target = event.target
            if (target instanceof Node && !target.isConnected) {
              event.preventDefault()
              return
            }
            if (target instanceof Element && target.closest('[data-slot="dropdown-menu-content"]')) {
              event.preventDefault()
              return
            }
            if (isEditOpen || isConfirmOpen) {
              event.preventDefault()
            }
          }}
        >
          <DialogHeader className={'sr-only'}>
            <DialogTitle>{post?.title ?? '게시글 상세'}</DialogTitle>
            <DialogDescription>게시글 상세 내용입니다.</DialogDescription>
          </DialogHeader>

          {isPending && (
            <div className={'px-5 py-8'}>
              <Text className={'text-subtle-foreground! text-[13px]'}>불러오는 중...</Text>
            </div>
          )}
          {isError && (
            <div className={'px-5 py-8'}>
              <Text className={'text-error! text-[13px]'}>게시글을 불러오지 못했습니다.</Text>
            </div>
          )}

          {post && (
            <>
              <BoardPostDetailHeader
                post={post}
                categoryName={categoryName}
                createdAtLabel={createdAtLabel}
                moreMenu={moreMenu}
              />
              <BoardPostDetailContent
                post={post}
                hideComments={hideComments}
                likeActions={likeActions}
                onCommentAdded={handleCommentAdded}
              />
            </>
          )}
        </DialogContent>
      </Dialog>

      {post && (
        <BoardPostDetailEditDialog
          open={isEditOpen}
          post={post}
          onOpenChange={handleEditOpenChange}
          onSuccess={handleEditSuccess}
        />
      )}
    </>
  )
}
