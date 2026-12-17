import type { EquipmentRequestCreatePayloadType, EquipmentRequestResponseType } from '@/entities/equipment'
import { axiosPost } from '@/shared/api/axios-client'
import { ENDPOINTS } from '@/shared/api/endpoint'

export const postEquipmentRequest = async (labId: number, payload: EquipmentRequestCreatePayloadType) => {
  const response = await axiosPost<ApiResponseType<EquipmentRequestResponseType>, EquipmentRequestCreatePayloadType>(
    ENDPOINTS.EQUIPMENT.REQUESTS(labId),
    payload,
  )

  return response.data
}
