'use client'

import { useState } from 'react'
import { deleteEquipments } from '../api/delete-equipments'
import { patchEquipment } from '../api/patch-equipment'
import type { EquipmentResponseType } from '@/entities/equipment'
import { useUsersMeHook } from '@/entities/user'
import { useApiMutation } from '@/shared/model/use-api-mutation'
import { useConfirmStore } from '@/shared/store'

export const useEquipmentManageHook = (equipmentIds: number[]) => {
  const { lab } = useUsersMeHook()
  const labId = lab?.labId
  const onOpenConfirm = useConfirmStore(state => state.onOpenConfirm)

  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const checkedIds = selectedIds.filter(id => equipmentIds.includes(id))
  const isAllChecked = equipmentIds.length > 0 && checkedIds.length === equipmentIds.length

  const deleteMutation = useApiMutation({
    mutationFn: (ids: number[]) => deleteEquipments(labId as number, ids),
    successMessage: '비품이 삭제되었습니다.',
    defaultErrorMessage: '비품 삭제에 실패했습니다.',
    invalidateQueryKeys: [['equipment']],
    onSuccess: () => setSelectedIds([]),
  })

  const toggleRentableMutation = useApiMutation({
    mutationFn: (equipment: EquipmentResponseType) =>
      patchEquipment(labId as number, equipment.equipmentId, { isRentable: !equipment.isRentable }),
    defaultErrorMessage: '대여 설정 변경에 실패했습니다.',
    invalidateQueryKeys: [['equipment']],
  })

  const toggle = (equipmentId: number) =>
    setSelectedIds(prev =>
      prev.includes(equipmentId) ? prev.filter(id => id !== equipmentId) : [...prev, equipmentId],
    )

  const toggleAll = () => setSelectedIds(isAllChecked ? [] : equipmentIds)

  const deleteSelected = () => {
    if (labId === undefined || checkedIds.length === 0) return
    onOpenConfirm(`선택한 비품 ${checkedIds.length}개를 삭제하시겠습니까?`, () => deleteMutation.mutate(checkedIds))
  }

  const toggleRentable = (equipment: EquipmentResponseType) => {
    if (labId === undefined || toggleRentableMutation.isPending) return
    toggleRentableMutation.mutate(equipment)
  }

  return {
    checkedIds,
    isAllChecked,
    toggle,
    toggleAll,
    deleteSelected,
    toggleRentable,
    isDeleting: deleteMutation.isPending,
  }
}
