import { Avatar } from '@/shared/ui/override/avatar'
import { Text } from '@/shared/ui/override/text'
import type { PostType } from '../model/types'
import type { ReactNode } from 'react'

type Props = {
  post: PostType
  moreMenu?: ReactNode
}

export const BoardItem = ({ post, moreMenu }: Props) => {
  return (
    <div className={'flex flex-col gap-1'}>
      <div className={'flex items-start gap-2'}>
        <h4 className={'min-w-0 flex-1 text-[16px] font-bold lg:text-[18px]'}>{post.title}</h4>
        {moreMenu}
      </div>
      <Avatar
        src={'/test.png'}
        alt={'profile'}
        width={16}
        height={16}
        className={'gap-1.25'}
        imgClassName={'h-4 w-4 rounded-full lg:h-5 lg:w-5'}
      >
        <Text className={'text-[10px] font-medium text-gray-400! lg:text-[12px]'}>
          {post.author.name} 님이 남긴 글 {!post.isAnonymous && `· ${post.author.labName}`}
        </Text>
      </Avatar>

      <Text className={'mt-2 min-h-[30px] text-[12px] font-normal whitespace-pre-wrap lg:text-[14px]'}>
        {post.content}
      </Text>
    </div>
  )
}
