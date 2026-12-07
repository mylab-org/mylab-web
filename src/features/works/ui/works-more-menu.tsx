'use client'

import { useWorksMoreMenuDeleteHook } from '../model/use-works-more-menu-delete-hook'
import { EditDeleteMoreMenu } from '@/shared/ui/override/edit-delete-more-menu'
import type { QueryKey } from '@tanstack/react-query'

type DeleteConfig = {
  mutationFn: () => Promise<unknown>
  confirmMessage: string
  successMessage: string
  defaultErrorMessage: string
  invalidateQueryKeys: QueryKey[]
  onSuccess?: () => void
}

interface Props {
  onEdit: () => void
  deleteConfig: DeleteConfig
}

export const WorksMoreMenu = ({ onEdit, deleteConfig }: Props) => {
  const { handleDelete } = useWorksMoreMenuDeleteHook(deleteConfig)

  return <EditDeleteMoreMenu onEdit={onEdit} onDelete={handleDelete} />
}
