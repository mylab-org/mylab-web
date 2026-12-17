'use client'

import { useState } from 'react'
import { deleteRental } from '../api/delete-rental'
import { patchRental } from '../api/patch-rental'
import { postRental } from '../api/post-rental'
import type { RentalPayloadType, RentalResponseType } from '@/entities/equipment'
import { useUsersMeHook } from '@/entities/user'
import { useApiMutation } from '@/shared/model/use-api-mutation'
import { useConfirmStore } from '@/shared/store'

type RentalField = 'start' | 'end'

const TEN_MINUTES_MS = 10 * 60 * 1000
const HOUR_MS = 60 * 60 * 1000

const nextTenMinutes = () => new Date(Math.ceil(Date.now() / TEN_MINUTES_MS) * TEN_MINUTES_MS)

interface UseRentalFormHookParams {
  equipmentId: number
  rental?: RentalResponseType
  onSuccess?: () => void
}

export const useRentalFormHook = ({ equipmentId, rental, onSuccess }: UseRentalFormHookParams) => {
  const { lab } = useUsersMeHook()
  const labId = lab?.labId
  const onOpenConfirm = useConfirmStore(state => state.onOpenConfirm)

  const [startAt, setStartAt] = useState<Date>(() => (rental ? new Date(rental.startAt) : nextTenMinutes()))
  const [endAt, setEndAt] = useState<Date>(() =>
    rental ? new Date(rental.endAt) : new Date(nextTenMinutes().getTime() + HOUR_MS),
  )

  const isStartLocked = rental !== undefined && new Date(rental.startAt).getTime() <= Date.now()
  const [activeField, setActiveField] = useState<RentalField>(isStartLocked ? 'end' : 'start')

  const durationMs = endAt.getTime() - startAt.getTime()
  const isValidPeriod = durationMs > 0 && endAt.getTime() > Date.now()

  const saveMutation = useApiMutation({
    mutationFn: (payload: RentalPayloadType) =>
      rental
        ? patchRental(labId as number, equipmentId, rental.rentalId, payload)
        : postRental(labId as number, equipmentId, payload),
    successMessage: rental ? '대여 시간이 변경되었습니다.' : '대여가 완료되었습니다.',
    defaultErrorMessage: rental ? '대여 시간 변경에 실패했습니다.' : '대여에 실패했습니다.',
    invalidateQueryKeys: [['equipment']],
    onSuccess,
  })

  const cancelMutation = useApiMutation({
    mutationFn: () => deleteRental(labId as number, equipmentId, (rental as RentalResponseType).rentalId),
    successMessage: '대여가 취소되었습니다.',
    defaultErrorMessage: '대여 취소에 실패했습니다.',
    invalidateQueryKeys: [['equipment']],
    onSuccess,
  })

  const selectField = (field: RentalField) => {
    if (field === 'start' && isStartLocked) return
    setActiveField(field)
  }

  const changeActiveValue = (value: Date) => (activeField === 'start' ? setStartAt(value) : setEndAt(value))

  const submit = () => {
    if (labId === undefined || !isValidPeriod) return
    saveMutation.mutate({ startAt: startAt.toISOString(), endAt: endAt.toISOString() })
  }

  const cancel = () => {
    if (labId === undefined || !rental) return
    onOpenConfirm('대여를 취소하시겠습니까?', () => cancelMutation.mutate())
  }

  return {
    startAt,
    endAt,
    activeField,
    activeValue: activeField === 'start' ? startAt : endAt,
    isStartLocked,
    durationMs,
    isValidPeriod,
    isEditing: rental !== undefined,
    selectField,
    changeActiveValue,
    submit,
    cancel,
    isPending: saveMutation.isPending || cancelMutation.isPending,
  }
}
