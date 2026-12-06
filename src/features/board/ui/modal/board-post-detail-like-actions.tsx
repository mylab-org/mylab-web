'use client'

import clsx from 'clsx'
import { Heart, MessageCircle } from 'lucide-react'
import type { PostType } from '@/entities/board/model/types'
import { Text } from '@/shared/ui/override/text'

type Props = {
  post: PostType
  hideComments?: boolean
  isLikePending?: boolean
  onToggleLike: () => void
}

export const BoardPostDetailLikeActions = ({ post, hideComments = false, isLikePending, onToggleLike }: Props) => {
  return (
    <div className={'flex items-center gap-5'}>
      <button
        type={'button'}
        onClick={onToggleLike}
        disabled={isLikePending}
        className={'flex cursor-pointer items-center gap-1.5 disabled:cursor-not-allowed disabled:opacity-60'}
      >
        <Heart className={clsx('h-5 w-5', post.isLiked ? 'fill-red-500 text-red-500' : 'text-slate-400')} />
        <Text className={'text-[13px] text-slate-500'}>{post.likeCount}</Text>
      </button>
      {!hideComments && (
        <span className={'flex items-center gap-1.5'}>
          <MessageCircle className={'h-5 w-5 text-slate-400'} />
          <Text className={'text-[13px] text-slate-500'}>{post.commentCount}</Text>
        </span>
      )}
    </div>
  )
}
