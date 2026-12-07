'use client'

import { BoardPostDetailCommentsParts } from './board-post-detail-comments'
import type { PostType } from '@/entities/board/model/types'
import { cn } from '@/shared/lib'
import { Text } from '@/shared/ui/override/text'
import type { ReactNode } from 'react'

type Props = {
  post: PostType
  hideComments?: boolean
  likeActions: ReactNode
  onCommentAdded: () => void
}

export const BoardPostDetailContent = ({ post, hideComments = false, likeActions, onCommentAdded }: Props) => {
  if (hideComments) {
    return (
      <div className={'flex min-h-0 flex-1 flex-col'}>
        <div className={'bg-muted/30 min-h-0 flex-1 overflow-y-auto px-5 py-4'}>
          <Text className={'text-foreground! text-[14px] leading-6 font-normal whitespace-pre-wrap md:text-[15px]'}>
            {post.content}
          </Text>
        </div>
        <div className={'border-border bg-card shrink-0 border-t px-4 py-3'}>{likeActions}</div>
      </div>
    )
  }

  return (
    <BoardPostDetailCommentsParts post={post} onCommentAdded={onCommentAdded} actions={likeActions}>
      {({ renderList, composer }) => (
        <div
          className={cn(
            'grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto]',
            'md:grid-cols-[minmax(0,1fr)_380px] md:grid-rows-[minmax(0,1fr)_auto]',
          )}
        >
          <div className={cn('min-h-0 overflow-y-auto', 'md:border-border md:col-start-1 md:row-span-2 md:border-r')}>
            <div className={'bg-muted/30 px-5 py-4'}>
              <Text className={'text-foreground! text-[14px] leading-6 font-normal whitespace-pre-wrap md:text-[15px]'}>
                {post.content}
              </Text>
            </div>
            <div className={'border-border border-t md:hidden'}>{renderList()}</div>
          </div>

          <div className={'border-border hidden min-h-0 overflow-y-auto md:col-start-2 md:row-start-1 md:block'}>
            {renderList()}
          </div>

          <div className={'min-h-0 md:col-start-2 md:row-start-2'}>{composer}</div>
        </div>
      )}
    </BoardPostDetailCommentsParts>
  )
}
