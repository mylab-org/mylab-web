'use client'

import { useQuery } from '@tanstack/react-query'
import { type ReactNode, useCallback, useState } from 'react'
import type { PostType } from '@/entities/board/model/types'
import { CommentItem } from '@/entities/comment'
import { getCommentList } from '@/entities/comment/api/get-comment-list'
import type { CommentType } from '@/entities/comment/model/types'
import { CommentAddForm, CommentUpdateForm, type CommentReplyTargetType } from '@/features/comment'
import { deleteCommentItem } from '@/features/comment/api/delete-comment-item'
import { QUERY_KEYS } from '@/shared/api/query-key'
import { useApiMutation } from '@/shared/model/use-api-mutation'
import { Text } from '@/shared/ui/override/text'

type Props = {
  post: PostType
  onCommentAdded: () => void
  actions: ReactNode
  children: (parts: { renderList: () => ReactNode; composer: ReactNode }) => ReactNode
}

export const BoardPostDetailCommentsParts = ({ post, onCommentAdded, actions, children }: Props) => {
  const postId = post.id
  const { data: comments = [] } = useQuery({
    queryKey: QUERY_KEYS.COMMENT.LIST(postId),
    queryFn: () => getCommentList(postId),
    enabled: Number.isFinite(postId),
  })

  const deleteCommentMutation = useApiMutation({
    mutationFn: deleteCommentItem,
    invalidateQueryKeys: [QUERY_KEYS.COMMENT.LIST(postId)],
    defaultErrorMessage: '댓글 삭제에 실패했습니다.',
    successMessage: '댓글이 삭제되었습니다.',
  })

  const [replyTarget, setReplyTarget] = useState<CommentReplyTargetType | null>(null)
  const clearReplyTarget = useCallback(() => setReplyTarget(null), [])
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null)

  const toggleEditComment = (commentId: number) => {
    setEditingCommentId(prev => (prev === commentId ? null : commentId))
  }

  const closeEditComment = () => setEditingCommentId(null)

  const isWriterComment = (target: CommentType) =>
    post.isMine && target.isMine && post.isAnonymous === target.isAnonymous

  const renderList = () => (
    <div className={'flex flex-col gap-1 px-4 py-3'}>
      {comments.length === 0 && (
        <Text className={'text-subtle-foreground! py-6 text-center text-[12px]'}>아직 댓글이 없습니다.</Text>
      )}
      {comments.map(comment => (
        <div key={comment.cid} className={'flex flex-col gap-1'}>
          <CommentItem
            isWriter={isWriterComment(comment)}
            comment={comment}
            replyFn={() =>
              setReplyTarget({ parentId: comment.cid, name: comment.author.name, isAnonymous: comment.isAnonymous })
            }
            updateFn={() => toggleEditComment(comment.cid)}
            isEditing={editingCommentId === comment.cid}
            updateForm={<CommentUpdateForm postId={postId} comment={comment} onClose={closeEditComment} />}
            deleteFn={() => deleteCommentMutation.mutate(comment.cid)}
            isDeletePending={deleteCommentMutation.isPending}
          />
          {comment.replies.length > 0 && (
            <div className={'bg-muted flex flex-col gap-2.5 rounded-[12px] px-4 py-2.5'}>
              {comment.replies.map(reply => (
                <CommentItem
                  isWriter={isWriterComment(reply)}
                  key={reply.cid}
                  comment={reply}
                  replyFn={() =>
                    setReplyTarget({
                      parentId: comment.cid,
                      name: reply.author.name,
                      isAnonymous: reply.isAnonymous,
                    })
                  }
                  updateFn={() => toggleEditComment(reply.cid)}
                  isEditing={editingCommentId === reply.cid}
                  updateForm={
                    <CommentUpdateForm
                      postId={postId}
                      parentId={comment.cid}
                      onClose={closeEditComment}
                      comment={reply}
                    />
                  }
                  deleteFn={() => deleteCommentMutation.mutate(reply.cid)}
                  isDeletePending={deleteCommentMutation.isPending}
                />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )

  const composer = (
    <div className={'border-border bg-card flex shrink-0 flex-col gap-2.5 border-t px-4 py-3'}>
      {actions}
      <CommentAddForm
        postId={postId}
        replyTarget={replyTarget}
        onClearReplyTarget={clearReplyTarget}
        onSuccess={onCommentAdded}
      />
    </div>
  )

  return <>{children({ renderList, composer })}</>
}
