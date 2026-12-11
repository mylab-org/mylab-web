import { axiosDelete } from '@/shared/api/axios-client'
import { ENDPOINTS } from '@/shared/api/endpoint'

export const deleteEquipments = async (labId: number, equipmentIds: number[]) => {
  const response = await axiosDelete<ApiResponseType<{ message: string }>, { equipmentIds: number[] }>(
    ENDPOINTS.EQUIPMENT.ROOT(labId),
    { body: { equipmentIds } },
  )

  return response.data
}
