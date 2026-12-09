'use client'

import { CalendarRegisterContent } from '../ui/side/calendar-register-content'
import type { CalendarEvent, CalendarType } from '@/entities/calendar'
import type { LabsMembersResponseType } from '@/entities/labs/model/types'
import { CALENDAR_TYPE } from '@/shared/constant/tag'
import { useSideModalStore } from '@/shared/store'

/** 일정 수정 사이드 모달 (퍼블 — 등록 폼 UI 재사용, API 미연결) */
export const useCalendarEditModal = (members: LabsMembersResponseType[]) => {
  const openSideModal = useSideModalStore(state => state.openSideModal)
  const closeSideModal = useSideModalStore(state => state.closeSideModal)

  const openEditModal = (event: CalendarEvent) => {
    const type: CalendarType = event.type
    const Content = () => (
      <CalendarRegisterContent members={members} initialType={type} onRegistered={closeSideModal} lockType />
    )

    openSideModal(Content, `${CALENDAR_TYPE[type].NAME} 수정하기`)
  }

  return { openEditModal }
}
