'use client'

import { useMemo, useRef, useState } from 'react'
import { Wheel } from '@/shared/ui/wheel'

const WEEK = ['일', '월', '화', '수', '목', '금', '토']
const DAY_COUNT = 30

/* ---------- 데이터 생성 ---------- */
function createDays() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return Array.from({ length: DAY_COUNT }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    return d
  })
}

const toDateLabel = (d: Date, i: number) => {
  const w = WEEK[d.getDay()]
  if (i === 0) return `오늘 (${w})`
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${m}/${day}(${w})`
}

const createHours = () => Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))
const createMinutes = () => Array.from({ length: 6 }, (_, i) => String(i * 10).padStart(2, '0'))

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

interface TimePickerProps {
  value?: Date
  onChange?: (value: Date) => void
}

/* ---------- 메인 컴포넌트 ---------- */
export const TimePicker = ({ value, onChange }: TimePickerProps) => {
  const days = useMemo(() => createDays(), [])
  const dates = useMemo(() => days.map(toDateLabel), [days])
  const hours = useMemo(() => createHours(), [])
  const minutes = useMemo(() => createMinutes(), [])

  const [initial] = useState(() => value ?? new Date())
  const initialDayIndex = Math.max(
    days.findIndex(d => isSameDay(d, initial)),
    0,
  )

  const selectedRef = useRef({
    dayIndex: initialDayIndex,
    hour: initial.getHours(),
    minute: Math.floor(initial.getMinutes() / 10) * 10,
  })

  const emit = (next: Partial<typeof selectedRef.current>) => {
    selectedRef.current = { ...selectedRef.current, ...next }
    const { dayIndex, hour, minute } = selectedRef.current
    const result = new Date(days[dayIndex])
    result.setHours(hour, minute, 0, 0)
    onChange?.(result)
  }

  return (
    <div className="bg-card flex items-center justify-center gap-7">
      <Wheel
        items={dates}
        width="w-[160px]"
        initialIndex={initialDayIndex}
        onChange={label => emit({ dayIndex: dates.indexOf(label) })}
      />
      <Wheel
        items={hours}
        width="w-[70px]"
        initialIndex={initial.getHours()}
        onChange={h => emit({ hour: Number(h) })}
      />
      <div className="text-foreground/80 pb-1 text-[26px] font-semibold">:</div>
      <Wheel
        items={minutes}
        width="w-[70px]"
        initialIndex={Math.floor(initial.getMinutes() / 10)}
        onChange={m => emit({ minute: Number(m) })}
      />
    </div>
  )
}
