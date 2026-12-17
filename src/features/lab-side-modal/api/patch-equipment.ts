import type { EquipmentUpdatePayloadType } from '@/entities/equipment'
import { axiosPatch } from '@/shared/api/axios-client'
import { ENDPOINTS } from '@/shared/api/endpoint'

export const patchEquipment = async (labId: number, equipmentId: number, payload: EquipmentUpdatePayloadType) => {
  const response = await axiosPatch<ApiResponseType<{ message: string }>, EquipmentUpdatePayloadType>(
    ENDPOINTS.EQUIPMENT.EQUIPMENT_ID(labId, equipmentId),
    payload,
  )

  return response.data
}
