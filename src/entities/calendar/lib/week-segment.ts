import { isDateInEvent, toDateKey } from './date'
import type { CalendarEvent } from '../model/types'

export interface WeekSegment {
  event: CalendarEvent
  startCol: number
  endCol: number
  lane: number
  isStart: boolean
  isEnd: boolean
}

export const chunkWeeks = <T>(cells: T[]) =>
  Array.from({ length: Math.ceil(cells.length / 7) }, (_, i) => cells.slice(i * 7, i * 7 + 7))

export const getWeekSegments = (week: (Date | null)[], events: CalendarEvent[]): WeekSegment[] => {
  const segments = events
    .map(event => {
      const cols = week.flatMap((date, col) => (date && isDateInEvent(date, event) ? [col] : []))
      if (cols.length === 0) return null

      const startCol = cols[0]
      const endCol = cols[cols.length - 1]

      return {
        event,
        startCol,
        endCol,
        isStart: toDateKey(week[startCol] as Date) === event.startDate,
        isEnd: toDateKey(week[endCol] as Date) === (event.endDate ?? event.startDate),
      }
    })
    .filter(segment => segment !== null)
    .sort((a, b) => a.startCol - b.startCol || b.endCol - b.startCol - (a.endCol - a.startCol))

  const laneEnds: number[] = []

  return segments.map(segment => {
    let lane = laneEnds.findIndex(end => end < segment.startCol)
    if (lane === -1) lane = laneEnds.length
    laneEnds[lane] = segment.endCol

    return { ...segment, lane }
  })
}
