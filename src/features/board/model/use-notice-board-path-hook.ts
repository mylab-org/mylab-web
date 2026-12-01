'use client'

import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { getBoardCategory } from '@/entities/board/api/get-board-category'
import { useUsersMeHook } from '@/entities/user'
import { QUERY_KEYS } from '@/shared/api/query-key'
import { BASE_PATHS } from '@/shared/constant/routes'

const isNoticeName = (name: string) => name.replace(/\s/g, '').includes('공지')

/** 상단 공지 전체보기 → 연구실 공지 우선, 없으면 마이랩(공유) 공지 */
export const useNoticeBoardPathHook = () => {
  const router = useRouter()
  const { me } = useUsersMeHook()
  const labId = me?.lab?.labId

  const { data: boardCategory } = useQuery({
    queryKey: QUERY_KEYS.BOARD.CATEGORY(labId ?? 0),
    queryFn: () => getBoardCategory(labId ?? 0),
    enabled: labId !== undefined,
  })

  const labNotice = boardCategory?.lab.find(menu => isNoticeName(menu.category_name))
  const serviceNotice = boardCategory?.service.find(menu => isNoticeName(menu.category_name))
  const noticeCategoryId = labNotice?.category_id ?? serviceNotice?.category_id

  const goToNoticeBoard = () => {
    if (!noticeCategoryId) return
    router.push(`${BASE_PATHS.BOARD}/${noticeCategoryId}`)
  }

  return {
    noticeCategoryId,
    goToNoticeBoard,
    canGoToNoticeBoard: noticeCategoryId !== undefined,
  }
}
