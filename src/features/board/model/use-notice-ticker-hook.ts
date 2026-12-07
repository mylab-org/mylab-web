'use client'

import { useQueries, useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { getBoardCategory } from '@/entities/board/api/get-board-category'
import { getBoardList } from '@/entities/board/api/get-board-list'
import { isNoticeCategoryName } from '@/entities/board/lib/notice-category'
import type { NoticeSource, NoticeTickerItem } from '@/entities/notice/model/types'
import { useUsersMeHook } from '@/entities/user'
import { QUERY_KEYS } from '@/shared/api/query-key'
import { BASE_PATHS } from '@/shared/constant/routes'

const TICKER_LIMIT = 8

export const useNoticeTickerHook = () => {
  const router = useRouter()
  const { me } = useUsersMeHook()
  const labId = me?.lab?.labId

  const { data: boardCategory } = useQuery({
    queryKey: QUERY_KEYS.BOARD.CATEGORY(labId ?? 0),
    queryFn: () => getBoardCategory(labId ?? 0),
    enabled: labId !== undefined,
  })

  const serviceNotice = boardCategory?.service.find(menu => isNoticeCategoryName(menu.category_name))
  const labNotice = boardCategory?.lab.find(menu => isNoticeCategoryName(menu.category_name))
  const serviceCategoryId = serviceNotice ? Number(serviceNotice.category_id) : undefined
  const labCategoryId = labNotice ? Number(labNotice.category_id) : undefined

  const noticeQueries = useQueries({
    queries: [
      {
        queryKey: QUERY_KEYS.BOARD.TICKER(serviceCategoryId ?? -1),
        queryFn: () => getBoardList(serviceCategoryId!),
        enabled: serviceCategoryId !== undefined && Number.isFinite(serviceCategoryId),
      },
      {
        queryKey: QUERY_KEYS.BOARD.TICKER(labCategoryId ?? -2),
        queryFn: () => getBoardList(labCategoryId!),
        enabled: labCategoryId !== undefined && Number.isFinite(labCategoryId),
      },
    ],
  })

  const [serviceListQuery, labListQuery] = noticeQueries

  const items: NoticeTickerItem[] = (() => {
    const serviceItems: NoticeTickerItem[] =
      serviceListQuery.data?.posts.map(post => ({
        id: post.id,
        title: post.title,
        source: 'service' as const,
        createdAt: post.createdAt,
        categoryId: serviceCategoryId!,
      })) ?? []

    const labItems: NoticeTickerItem[] =
      labListQuery.data?.posts.map(post => ({
        id: post.id,
        title: post.title,
        source: 'lab' as const,
        createdAt: post.createdAt,
        categoryId: labCategoryId!,
      })) ?? []

    return [...serviceItems, ...labItems]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, TICKER_LIMIT)
  })()

  const goToNoticeBoard = (source: NoticeSource) => {
    const categoryId = source === 'lab' ? labCategoryId : serviceCategoryId
    if (categoryId === undefined) return
    router.push(`${BASE_PATHS.BOARD}/${categoryId}`)
  }

  return {
    items,
    isLoading: serviceListQuery.isLoading || labListQuery.isLoading,
    goToNoticeBoard,
    canGoToNoticeBoard: (source: NoticeSource) =>
      source === 'lab' ? labCategoryId !== undefined : serviceCategoryId !== undefined,
    serviceCategoryId,
    labCategoryId,
  }
}
