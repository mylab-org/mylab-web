'use client'

import { useRentalFormHook } from '../model/use-rental-form-hook'
import type { RentalResponseType } from '@/entities/equipment'
import { cn } from '@/shared/lib'
import { Button } from '@/shared/ui/override/button'
import { Text } from '@/shared/ui/override/text'
import { TimePicker } from '@/shared/ui/template/time-picker'

const WEEK = ['일', '월', '화', '수', '목', '금', '토']

const padTwo = (value: number) => String(value).padStart(2, '0')

/** MM/DD (요일) HH:mm */
const formatRentalDate = (date: Date) =>
  `${padTwo(date.getMonth() + 1)}/${padTwo(date.getDate())} (${WEEK[date.getDay()]}) ${padTwo(date.getHours())}:${padTwo(date.getMinutes())}`

const formatDuration = (ms: number) => {
  const totalMinutes = Math.max(Math.round(ms / 60000), 0)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours === 0) return `${minutes}분`
  return minutes === 0 ? `${hours}시간` : `${hours}시간 ${minutes}분`
}

interface SideRentalTimeProps {
  equipmentId: number
  equipmentName: string
  rental?: RentalResponseType
  onSuccess?: () => void
}

export const SideRentalTime = ({ equipmentId, equipmentName, rental, onSuccess }: SideRentalTimeProps) => {
  const {
    startAt,
    endAt,
    activeField,
    activeValue,
    isStartLocked,
    durationMs,
    isValidPeriod,
    isEditing,
    selectField,
    changeActiveValue,
    submit,
    cancel,
    isPending,
  } = useRentalFormHook({ equipmentId, rental, onSuccess })

  const fields = [
    { key: 'start' as const, label: '대여 일시', value: startAt, disabled: isStartLocked },
    { key: 'end' as const, label: '반납 일시', value: endAt, disabled: false },
  ]

  return (
    <div className={'flex flex-1 flex-col'}>
      <Text className={'pt-5 text-center text-[14px] font-bold lg:text-[18px]'}>{equipmentName}</Text>
      <div className={'flex w-full items-center justify-center lg:py-5'}>
        {fields.map(field => (
          <button
            key={field.key}
            type={'button'}
            disabled={field.disabled}
            onClick={() => selectField(field.key)}
            className={cn(
              'flex flex-1 cursor-pointer flex-col items-center justify-center gap-1.25 border-b-4 border-b-transparent pt-2.5 pb-2.5 disabled:cursor-not-allowed lg:pb-5',
              activeField === field.key && 'border-b-gray-600',
            )}
          >
            <Text className={'text-[14px] font-bold lg:text-[18px]'}>{field.label}</Text>
            <Text className={'text-muted-foreground! text-[16px] font-medium lg:text-[24px]'}>
              {formatRentalDate(field.value)}
            </Text>
          </button>
        ))}
      </div>
      <div className={'flex flex-1 items-center justify-center gap-10 p-2.5'}>
        <TimePicker key={activeField} value={activeValue} onChange={changeActiveValue} />
      </div>
      {isEditing && (
        <div className={'flex justify-end'}>
          <Button.Menu className={'text-error! font-bold'} onClick={cancel} disabled={isPending}>
            대여 취소
          </Button.Menu>
        </div>
      )}
      <Button
        className={'bg-brand text-brand-foreground mt-2.5 mb-5'}
        disabled={!isValidPeriod || isPending}
        onClick={submit}
      >
        {isValidPeriod
          ? isEditing
            ? `총 ${formatDuration(durationMs)}으로 변경`
            : `총 ${formatDuration(durationMs)} 대여`
          : durationMs <= 0
            ? '반납 일시를 대여 일시 이후로 선택해주세요'
            : '반납 일시가 이미 지났습니다'}
      </Button>
    </div>
  )
}
