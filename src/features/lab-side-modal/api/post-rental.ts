import type { RentalPayloadType, RentalResponseType } from '@/entities/equipment'
import { axiosPost } from '@/shared/api/axios-client'
import { ENDPOINTS } from '@/shared/api/endpoint'

export const postRental = async (labId: number, equipmentId: number, payload: RentalPayloadType) => {
  const response = await axiosPost<ApiResponseType<RentalResponseType>, RentalPayloadType>(
    ENDPOINTS.EQUIPMENT.RENTALS(labId, equipmentId),
    payload,
  )

  return response.data
}
