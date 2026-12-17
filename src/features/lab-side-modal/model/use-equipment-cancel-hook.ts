'use client'

import { deleteEquipmentRequest } from '../api/delete-equipment-request'
import { deleteRental } from '../api/delete-rental'
import type { RentalResponseType } from '@/entities/equipment'
import { useUsersMeHook } from '@/entities/user'
import { useApiMutation } from '@/shared/model/use-api-mutation'
import { useConfirmStore } from '@/shared/store'

export const useEquipmentRequestCancelHook = () => {
  const { lab } = useUsersMeHook()
  const labId = lab?.labId
  const onOpenConfirm = useConfirmStore(state => state.onOpenConfirm)

  const cancelMutation = useApiMutation({
    mutationFn: (requestId: number) => deleteEquipmentRequest(labId as number, requestId),
    successMessage: '신청이 취소되었습니다.',
    defaultErrorMessage: '신청 취소에 실패했습니다.',
    invalidateQueryKeys: [['equipment']],
  })

  const cancelRequest = (requestId: number) => {
    if (labId === undefined) return
    onOpenConfirm('비품 신청을 취소하시겠습니까?', () => cancelMutation.mutate(requestId))
  }

  return { cancelRequest, isCanceling: cancelMutation.isPending }
}

export const useRentalCancelHook = () => {
  const { lab } = useUsersMeHook()
  const labId = lab?.labId
  const onOpenConfirm = useConfirmStore(state => state.onOpenConfirm)

  const cancelMutation = useApiMutation({
    mutationFn: (rental: RentalResponseType) => deleteRental(labId as number, rental.equipmentId, rental.rentalId),
    successMessage: '대여가 취소되었습니다.',
    defaultErrorMessage: '대여 취소에 실패했습니다.',
    invalidateQueryKeys: [['equipment']],
  })

  const cancelRental = (rental: RentalResponseType) => {
    if (labId === undefined) return
    onOpenConfirm(`${rental.userName}님의 대여를 취소하시겠습니까?`, () => cancelMutation.mutate(rental))
  }

  return { cancelRental, isCanceling: cancelMutation.isPending }
}
