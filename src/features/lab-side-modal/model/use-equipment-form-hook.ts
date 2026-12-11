'use client'

import { useForm } from 'react-hook-form'
import { postEquipment } from '../api/post-equipment'
import { useUsersMeHook } from '@/entities/user'
import { useApiMutation } from '@/shared/model/use-api-mutation'

type EquipmentFormValues = {
  name: string
}

const DEFAULT_VALUES: EquipmentFormValues = { name: '' }

export const useEquipmentFormHook = (onSuccess?: () => void) => {
  const { lab } = useUsersMeHook()
  const labId = lab?.labId

  const {
    register,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<EquipmentFormValues>({ defaultValues: DEFAULT_VALUES, mode: 'onChange' })

  const postEquipmentMutation = useApiMutation({
    mutationFn: (payload: Parameters<typeof postEquipment>[1]) => postEquipment(labId as number, payload),
    successMessage: '비품이 등록되었습니다.',
    defaultErrorMessage: '비품 등록에 실패했습니다.',
    invalidateQueryKeys: [['equipment']],
    onSuccess: () => {
      reset(DEFAULT_VALUES)
      onSuccess?.()
    },
  })

  const onSubmit = handleSubmit(values => {
    if (labId === undefined) return
    postEquipmentMutation.mutate({ name: values.name.trim() })
  })

  return { register, onSubmit, isValid, isPending: postEquipmentMutation.isPending }
}
