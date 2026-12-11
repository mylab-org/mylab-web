'use client'

import { useForm } from 'react-hook-form'
import { postEquipmentRequest } from '../api/post-equipment-request'
import { useUsersMeHook } from '@/entities/user'
import { useApiMutation } from '@/shared/model/use-api-mutation'

type EquipmentRequestFormValues = {
  name: string
  price: string
  quantity: string
  purchaseLink: string
}

const DEFAULT_VALUES: EquipmentRequestFormValues = {
  name: '',
  price: '',
  quantity: '',
  purchaseLink: '',
}

export const useEquipmentRequestFormHook = (onSuccess?: () => void) => {
  const { lab } = useUsersMeHook()
  const labId = lab?.labId

  const {
    register,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<EquipmentRequestFormValues>({ defaultValues: DEFAULT_VALUES, mode: 'onChange' })

  const postEquipmentRequestMutation = useApiMutation({
    mutationFn: (payload: Parameters<typeof postEquipmentRequest>[1]) => postEquipmentRequest(labId as number, payload),
    successMessage: '비품 신청이 완료되었습니다.',
    defaultErrorMessage: '비품 신청에 실패했습니다.',
    invalidateQueryKeys: [['equipment']],
    onSuccess: () => {
      reset(DEFAULT_VALUES)
      onSuccess?.()
    },
  })

  const onSubmit = handleSubmit(values => {
    if (labId === undefined) return

    const purchaseLink = values.purchaseLink.trim()

    postEquipmentRequestMutation.mutate({
      name: values.name.trim(),
      price: Number(values.price),
      quantity: Number(values.quantity),
      ...(purchaseLink ? { purchaseLink } : {}),
    })
  })

  return { register, onSubmit, isValid, isPending: postEquipmentRequestMutation.isPending }
}

export type { EquipmentRequestFormValues }
