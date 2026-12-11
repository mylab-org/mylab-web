import type { EquipmentCreatePayloadType, EquipmentResponseType } from '@/entities/equipment'
import { axiosPost } from '@/shared/api/axios-client'
import { ENDPOINTS } from '@/shared/api/endpoint'

export const postEquipment = async (labId: number, payload: EquipmentCreatePayloadType) => {
  const response = await axiosPost<ApiResponseType<EquipmentResponseType>, EquipmentCreatePayloadType>(
    ENDPOINTS.EQUIPMENT.ROOT(labId),
    payload,
  )

  return response.data
}
