import type { RentalPayloadType, RentalResponseType } from '@/entities/equipment'
import { axiosPatch } from '@/shared/api/axios-client'
import { ENDPOINTS } from '@/shared/api/endpoint'

export const patchRental = async (labId: number, equipmentId: number, rentalId: number, payload: RentalPayloadType) => {
  const response = await axiosPatch<ApiResponseType<RentalResponseType>, RentalPayloadType>(
    ENDPOINTS.EQUIPMENT.RENTAL_ID(labId, equipmentId, rentalId),
    payload,
  )

  return response.data
}
