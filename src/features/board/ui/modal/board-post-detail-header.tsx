'use client'

import type { PostType } from '@/entities/board/model/types'
import { cn } from '@/shared/lib'
import { Avatar } from '@/shared/ui/override/avatar'
import { Text } from '@/shared/ui/override/text'
import type { ReactNode } from 'react'

type Props = {
  post: PostType
  categoryName?: string
  createdAtLabel: string | null
  moreMenu?: ReactNode
  className?: string
}

export const BoardPostDetailHeader = ({ post, categoryName, createdAtLabel, moreMenu, className }: Props) => {
  return (
    <div className={cn('border-border flex shrink-0 flex-col gap-3 border-b px-5 py-3.5', className)}>
      <div className={'flex items-start gap-2'}>
        <Text className={'text-foreground! min-w-0 flex-1 text-[16px] leading-snug font-bold md:text-[18px]'}>
          {post.title}
        </Text>
        {moreMenu}
      </div>
      <div className={'flex items-center gap-3'}>
        <Avatar
          src={'/test.png'}
          alt={'profile'}
          width={32}
          height={32}
          className={'shrink-0 gap-0'}
          imgClassName={'h-8 w-8 rounded-full'}
        />
        <div className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <Text className={'text-foreground! truncate text-[14px] font-semibold'}>
            {post.isAnonymous ? '익명' : post.author.name}
          </Text>
          <div className={'flex min-w-0 flex-wrap items-center gap-x-1.5'}>
            {categoryName && <Text className={'text-brand! truncate text-[12px] font-semibold'}>{categoryName}</Text>}
            {!post.isAnonymous && post.author.labName && (
              <>
                {categoryName && <Text className={'text-subtle-foreground! text-[12px]'}>·</Text>}
                <Text className={'text-subtle-foreground! truncate text-[12px]'}>{post.author.labName}</Text>
              </>
            )}
            {createdAtLabel && (
              <>
                <Text className={'text-subtle-foreground! text-[12px]'}>·</Text>
                <Text className={'text-subtle-foreground! shrink-0 text-[12px]'}>{createdAtLabel}</Text>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
