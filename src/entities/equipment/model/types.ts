export type EquipmentRequestStatusType = 'PENDING' | 'APPROVED' | 'REJECTED'

export type RentalResponseType = {
  rentalId: number
  equipmentId: number
  equipmentName: string
  userId: number
  userName: string
  startAt: string
  endAt: string
}

export type EquipmentResponseType = {
  equipmentId: number
  name: string
  imageUrl: string | null
  isRentable: boolean
  rentals: RentalResponseType[]
}

export type EquipmentRequestResponseType = {
  requestId: number
  name: string
  price: number
  quantity: number
  purchaseLink: string | null
  status: EquipmentRequestStatusType
  requesterId: number
  requesterName: string
  reviewedAt: string | null
  createdAt: string
}

export type EquipmentCreatePayloadType = {
  name: string
  imageUrl?: string
}

export type EquipmentUpdatePayloadType = {
  name?: string
  imageUrl?: string
  isRentable?: boolean
}

export type RentalPayloadType = {
  startAt: string
  endAt: string
}

export type EquipmentRequestCreatePayloadType = {
  name: string
  price: number
  quantity: number
  purchaseLink?: string
}

export type EquipmentRequestReviewPayloadType = {
  requestIds: number[]
  status: Exclude<EquipmentRequestStatusType, 'PENDING'>
}
