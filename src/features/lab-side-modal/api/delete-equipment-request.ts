import { axiosDelete } from '@/shared/api/axios-client'
import { ENDPOINTS } from '@/shared/api/endpoint'

export const deleteEquipmentRequest = async (labId: number, requestId: number) => {
  const response = await axiosDelete<ApiResponseType<{ message: string }>>(
    ENDPOINTS.EQUIPMENT.REQUEST_ID(labId, requestId),
  )

  return response.data
}
