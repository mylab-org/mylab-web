import { getMonthCells, isSameDate, toDateKey, WEEK_LABEL } from '../lib/date'
import { chunkWeeks, getWeekSegments } from '../lib/week-segment'
import { CALENDAR_TYPE } from '@/shared/constant/tag'
import { cn } from '@/shared/lib'
import { Text } from '@/shared/ui/override/text'
import type { CalendarEvent } from '../model/types'

interface CalendarMonthProps {
  /** 그리드에 그릴 달 (해당 월의 1일) */
  currentDate: Date
  events: CalendarEvent[]
  /** 클릭해서 선택된 날짜. 없으면 아무 날짜도 선택되지 않은 상태 */
  selectedDate?: Date | null
  onSelectDate?: (date: Date) => void
  /** 한 칸에 보여줄 최대 일정 수 */
  maxVisibleEvents?: number
  className?: string
}

export const CalendarMonth = ({
  currentDate,
  events,
  selectedDate,
  onSelectDate,
  maxVisibleEvents = 2,
  className,
}: CalendarMonthProps) => {
  const weeks = chunkWeeks(getMonthCells(currentDate.getFullYear(), currentDate.getMonth()))
  const today = new Date()

  return (
    <div className={cn('flex flex-col gap-2.5', className)}>
      <div className={'grid grid-cols-7 text-center'}>
        {WEEK_LABEL.map(day => (
          <Text key={day} className={'text-subtle-foreground! py-1 text-[12px] font-semibold'}>
            {day}
          </Text>
        ))}
      </div>

      <div className={'flex flex-col gap-0.5'}>
        {weeks.map((week, weekIdx) => {
          const segments = getWeekSegments(week, events)
          const visibleSegments = segments.filter(segment => segment.lane < maxVisibleEvents)
          const laneCount = Math.min(Math.max(...segments.map(segment => segment.lane + 1), 0), maxVisibleEvents)

          return (
            <div key={weekIdx} className={'relative grid grid-cols-7 gap-0.5'}>
              {week.map((date, col) => {
                if (!date) return <div key={`empty-${weekIdx}-${col}`} className={'min-h-[76px] lg:min-h-[104px]'} />

                const restCount = segments.filter(
                  segment => segment.lane >= maxVisibleEvents && segment.startCol <= col && segment.endCol >= col,
                ).length
                const isToday = isSameDate(date, today)
                const isSelected = !!selectedDate && isSameDate(date, selectedDate)

                return (
                  <button
                    key={toDateKey(date)}
                    type={'button'}
                    aria-pressed={isSelected}
                    className={cn(
                      'flex min-h-[76px] cursor-pointer flex-col items-center gap-1 rounded-[10px] p-1 transition-colors lg:min-h-[104px]',
                      isSelected ? 'bg-muted' : 'hover:bg-muted',
                    )}
                    onClick={() => onSelectDate?.(date)}
                  >
                    <Text
                      className={cn(
                        'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[14px] font-semibold',
                        isSelected && 'bg-foreground text-background!',
                        isToday && !isSelected && 'bg-brand text-brand-foreground!',
                        !isSelected && !isToday && 'text-foreground',
                      )}
                    >
                      {date.getDate()}
                    </Text>
                    <div className={'flex w-full flex-col gap-0.5'}>
                      {Array.from({ length: laneCount }, (_, lane) => (
                        <span key={lane} className={'h-[18px]'} />
                      ))}
                      {restCount > 0 && (
                        <span className={'text-subtle-foreground pl-1 text-left text-[11px] font-medium'}>
                          +{restCount}건
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}

              <ul className={'pointer-events-none absolute inset-x-0 top-9 grid grid-cols-7 gap-x-0.5 gap-y-0.5'}>
                {visibleSegments.map(({ event, startCol, endCol, lane, isStart, isEnd }) => (
                  <li
                    key={`${event.key}-${weekIdx}`}
                    className={cn(
                      'flex h-[18px] min-w-0 items-center gap-1 pr-1',
                      CALENDAR_TYPE[event.type].BG,
                      isStart ? 'ml-1 rounded-l-[5px] pl-0.5' : 'pl-1',
                      isEnd ? 'mr-1 rounded-r-[5px]' : '',
                    )}
                    style={{ gridColumn: `${startCol + 1} / ${endCol + 2}`, gridRow: lane + 1 }}
                  >
                    {isStart && (
                      <span className={cn('h-3 w-[3px] shrink-0 rounded-full', CALENDAR_TYPE[event.type].DOT)} />
                    )}
                    <span className={cn('min-w-0 truncate text-[11px] font-semibold', CALENDAR_TYPE[event.type].TC)}>
                      {event.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}
