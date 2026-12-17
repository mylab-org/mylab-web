'use client'

import { useState } from 'react'
import { patchEquipmentRequestsStatus } from '../api/patch-equipment-requests-status'
import type { EquipmentRequestReviewPayloadType } from '@/entities/equipment'
import { useUsersMeHook } from '@/entities/user'
import { useApiMutation } from '@/shared/model/use-api-mutation'

export const useEquipmentRequestReviewHook = (requestIds: number[]) => {
  const { lab } = useUsersMeHook()
  const labId = lab?.labId

  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const checkedIds = selectedIds.filter(id => requestIds.includes(id))
  const isAllChecked = requestIds.length > 0 && checkedIds.length === requestIds.length

  const patchStatusMutation = useApiMutation({
    mutationFn: (payload: EquipmentRequestReviewPayloadType) => patchEquipmentRequestsStatus(labId as number, payload),
    successMessage: '처리되었습니다.',
    defaultErrorMessage: '처리에 실패했습니다.',
    invalidateQueryKeys: [['equipment']],
    onSuccess: () => setSelectedIds([]),
  })

  const toggle = (requestId: number) =>
    setSelectedIds(prev => (prev.includes(requestId) ? prev.filter(id => id !== requestId) : [...prev, requestId]))

  const toggleAll = () => setSelectedIds(isAllChecked ? [] : requestIds)

  const review = (status: EquipmentRequestReviewPayloadType['status']) => {
    if (labId === undefined || checkedIds.length === 0) return
    patchStatusMutation.mutate({ requestIds: checkedIds, status })
  }

  return {
    checkedIds,
    isAllChecked,
    toggle,
    toggleAll,
    approve: () => review('APPROVED'),
    reject: () => review('REJECTED'),
    isPending: patchStatusMutation.isPending,
  }
}
