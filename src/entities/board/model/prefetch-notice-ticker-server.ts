import { getBoardCategoryServer } from '../api/get-board-category-server'
import { getBoardListServer } from '../api/get-board-list-server'
import { isNoticeCategoryName } from '../lib/notice-category'
import { QUERY_KEYS } from '@/shared/api/query-key'
import type { BoardCategoryResponseType } from './types'
import type { QueryClient } from '@tanstack/react-query'

/** 공지 티커/배너용 카테고리·목록을 서버에서 prefetch */
export const prefetchNoticeTickerServer = async (queryClient: QueryClient, labId: number) => {
  await queryClient.prefetchQuery({
    queryKey: QUERY_KEYS.BOARD.CATEGORY(labId),
    queryFn: () => getBoardCategoryServer(labId),
  })

  const boardCategory = queryClient.getQueryData<BoardCategoryResponseType>(QUERY_KEYS.BOARD.CATEGORY(labId))
  if (!boardCategory) return

  const serviceNotice = boardCategory.service.find(menu => isNoticeCategoryName(menu.category_name))
  const labNotice = boardCategory.lab.find(menu => isNoticeCategoryName(menu.category_name))
  const serviceCategoryId = serviceNotice ? Number(serviceNotice.category_id) : undefined
  const labCategoryId = labNotice ? Number(labNotice.category_id) : undefined

  await Promise.all([
    serviceCategoryId !== undefined &&
      Number.isFinite(serviceCategoryId) &&
      queryClient.prefetchQuery({
        queryKey: QUERY_KEYS.BOARD.TICKER(serviceCategoryId),
        queryFn: () => getBoardListServer(serviceCategoryId),
      }),
    labCategoryId !== undefined &&
      Number.isFinite(labCategoryId) &&
      queryClient.prefetchQuery({
        queryKey: QUERY_KEYS.BOARD.TICKER(labCategoryId),
        queryFn: () => getBoardListServer(labCategoryId),
      }),
  ])
}
