import { axiosDelete } from '@/shared/api/axios-client'
import { ENDPOINTS } from '@/shared/api/endpoint'

export const deleteRental = async (labId: number, equipmentId: number, rentalId: number) => {
  const response = await axiosDelete<ApiResponseType<{ message: string }>>(
    ENDPOINTS.EQUIPMENT.RENTAL_ID(labId, equipmentId, rentalId),
  )

  return response.data
}
