'use client'

import { useEquipmentRequestFormHook } from '../model/use-equipment-request-form-hook'
import { Button } from '@/shared/ui/override/button'
import { Input } from '@/shared/ui/override/input'

interface SideRequestPostProps {
  onSuccess?: () => void
}

export const SideRequestPost = ({ onSuccess }: SideRequestPostProps) => {
  const { register, onSubmit, isValid, isPending } = useEquipmentRequestFormHook(onSuccess)

  return (
    <div className={'flex flex-1 flex-col'}>
      <form id={'equipment-request-form'} onSubmit={onSubmit} className={'flex flex-1 flex-col gap-2.5 py-5'}>
        <Input placeholder={'비품 이름'} {...register('name', { required: true, validate: v => v.trim() !== '' })} />
        <div className={'flex flex-1 items-center gap-5'}>
          <Input
            placeholder={'가격'}
            type={'number'}
            inputMode={'numeric'}
            min={0}
            className={'w-full'}
            {...register('price', { required: true, min: 0 })}
          />
          <Input
            placeholder={'개수'}
            type={'number'}
            inputMode={'numeric'}
            min={1}
            className={'w-full'}
            {...register('quantity', { required: true, min: 1 })}
          />
        </div>
        <Input placeholder={'구매 링크'} type={'url'} {...register('purchaseLink')} />
      </form>
      <Button
        type={'submit'}
        form={'equipment-request-form'}
        className={'mt-2.5 mb-5'}
        disabled={!isValid || isPending}
      >
        비품 신청하기
      </Button>
    </div>
  )
}
