import type { EquipmentRequestReviewPayloadType } from '@/entities/equipment'
import { axiosPatch } from '@/shared/api/axios-client'
import { ENDPOINTS } from '@/shared/api/endpoint'

export const patchEquipmentRequestsStatus = async (labId: number, payload: EquipmentRequestReviewPayloadType) => {
  const response = await axiosPatch<ApiResponseType<{ updatedCount: number }>, EquipmentRequestReviewPayloadType>(
    ENDPOINTS.EQUIPMENT.REQUEST_STATUS(labId),
    payload,
  )

  return response.data
}
