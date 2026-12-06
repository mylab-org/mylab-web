'use client'

import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { deleteBoardItem } from '../api/delete-board-item'
import { deleteBoardLike } from '../api/delete-board-like'
import { postBoardLike } from '../api/post-board-like'
import { getBoardDetail } from '@/entities/board/api/get-board-detail'
import type { PostType } from '@/entities/board/model/types'
import { QUERY_KEYS } from '@/shared/api/query-key'
import { formatRelativeDate } from '@/shared/lib/format'
import { useApiMutation } from '@/shared/model/use-api-mutation'
import { useConfirmStore } from '@/shared/store'

type Props = {
  open: boolean
  postId: number | null
  onOpenChange: (open: boolean) => void
}

export const formatSafeRelativeDate = (value?: string) => {
  if (!value) return null
  try {
    return formatRelativeDate(value)
  } catch {
    return null
  }
}

export const useBoardPostDetailModalHook = ({ open, postId, onOpenChange }: Props) => {
  const queryClient = useQueryClient()
  const onOpenConfirm = useConfirmStore(state => state.onOpenConfirm)
  const isConfirmOpen = useConfirmStore(state => state.isConfirm)
  const detailQueryKey = QUERY_KEYS.BOARD.DETAIL(postId ?? 0)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const ignoreDetailCloseRef = useRef(false)

  const handleDetailOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && (ignoreDetailCloseRef.current || isEditOpen || isConfirmOpen)) return
    onOpenChange(nextOpen)
  }

  const handleEditOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      ignoreDetailCloseRef.current = true
      setIsEditOpen(false)
      window.setTimeout(() => {
        ignoreDetailCloseRef.current = false
      }, 0)
      return
    }
    setIsEditOpen(true)
  }

  const openEdit = () => {
    ignoreDetailCloseRef.current = true
    window.setTimeout(() => {
      setIsEditOpen(true)
      ignoreDetailCloseRef.current = false
    }, 0)
  }

  const {
    data: post,
    isPending,
    isError,
  } = useQuery({
    queryKey: detailQueryKey,
    queryFn: () => getBoardDetail(postId as number),
    enabled: open && postId !== null,
  })

  const deletePostMutation = useApiMutation({
    mutationFn: deleteBoardItem,
    defaultErrorMessage: '게시물 삭제에 실패했습니다.',
    successMessage: '게시물이 삭제되었습니다.',
    onSuccess: (_data, pid) => {
      queryClient.removeQueries({ queryKey: QUERY_KEYS.BOARD.DETAIL(pid) })
      onOpenChange(false)
    },
  })

  const setDetailLike = (isLiked: boolean) => {
    queryClient.setQueryData<PostType>(detailQueryKey, prev =>
      prev
        ? {
            ...prev,
            isLiked,
            likeCount: Math.max(0, prev.likeCount + (isLiked ? 1 : -1)),
          }
        : prev,
    )
  }

  const postLikeMutation = useApiMutation({
    mutationFn: postBoardLike,
    onMutate: async (pid: number) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.BOARD.DETAIL(pid) })
      setDetailLike(true)
    },
    onError: (_error, pid) => {
      queryClient.setQueryData<PostType>(QUERY_KEYS.BOARD.DETAIL(pid), prev =>
        prev
          ? {
              ...prev,
              isLiked: false,
              likeCount: Math.max(0, prev.likeCount - 1),
            }
          : prev,
      )
    },
  })

  const deleteLikeMutation = useApiMutation({
    mutationFn: deleteBoardLike,
    onMutate: async (pid: number) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.BOARD.DETAIL(pid) })
      setDetailLike(false)
    },
    onError: (_error, pid) => {
      queryClient.setQueryData<PostType>(QUERY_KEYS.BOARD.DETAIL(pid), prev =>
        prev
          ? {
              ...prev,
              isLiked: true,
              likeCount: prev.likeCount + 1,
            }
          : prev,
      )
    },
  })

  const isLikePending = postLikeMutation.isPending || deleteLikeMutation.isPending

  const handleToggleLike = () => {
    if (!post || isLikePending) return
    if (post.isLiked) deleteLikeMutation.mutate(post.id)
    else postLikeMutation.mutate(post.id)
  }

  const handleCommentAdded = () => {
    queryClient.setQueryData<PostType>(detailQueryKey, prev =>
      prev ? { ...prev, commentCount: prev.commentCount + 1 } : prev,
    )
  }

  const handleDeletePost = () => {
    if (!post || deletePostMutation.isPending) return
    onOpenConfirm('게시글을 삭제하시겠습니까?', () => deletePostMutation.mutate(post.id))
  }

  const handleEditSuccess = () => {
    handleEditOpenChange(false)
    void queryClient.invalidateQueries({ queryKey: detailQueryKey })
  }

  return {
    post,
    isPending,
    isError,
    isEditOpen,
    isConfirmOpen,
    isLikePending,
    isDeletePending: deletePostMutation.isPending,
    createdAtLabel: formatSafeRelativeDate(post?.createdAt),
    handleDetailOpenChange,
    handleEditOpenChange,
    openEdit,
    handleToggleLike,
    handleCommentAdded,
    handleDeletePost,
    handleEditSuccess,
  }
}
