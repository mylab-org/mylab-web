'use client'

import { CalendarIcon, ChevronRightIcon, InfoIcon, MapPinIcon } from 'lucide-react'
import { Tooltip as TooltipPrimitive } from 'radix-ui'
import { formatEventPeriod } from '@/entities/calendar'
import type { CalendarEvent } from '@/entities/calendar'
import { cn } from '@/shared/lib'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/shared/ui/override/dialog'
import { Tag } from '@/shared/ui/override/tag'
import { Text } from '@/shared/ui/override/text'

type Props = {
  open: boolean
  event: CalendarEvent | null
  onOpenChange: (open: boolean) => void
}

type LinkedPaperPubItem = {
  id: number
  title: string
  statusStep: number
  members: string[]
}

const PAPER_PROGRESS_STEPS = ['연구 준비', '실험 진행', '초안 작성', '교수 검토', '완료'] as const

/** 퍼블용 더미 — 이후 API 연동 시 교체 */
const PUB_LINKED_PAPERS: LinkedPaperPubItem[] = [
  {
    id: 1,
    title: '트랜스포머 기반 단백질 구조 예측 연구',
    statusStep: 3,
    members: ['김연구', '이실험'],
  },
  {
    id: 2,
    title: '멀티모달 논문 초안 리뷰',
    statusStep: 4,
    members: ['박지도'],
  },
  {
    id: 3,
    title: '학회 포스터 데이터 정리',
    statusStep: 2,
    members: ['김연구', '최분석', '한데이터'],
  },
  {
    id: 4,
    title: '발표 슬라이드 초안',
    statusStep: 3,
    members: ['이실험'],
  },
  {
    id: 5,
    title: '관련 선행연구 정리',
    statusStep: 1,
    members: ['한데이터', '박지도', '김연구', '최분석'],
  },
]

const LinkedPaperProgress = ({ statusStep }: { statusStep: number }) => {
  return (
    <div className={'flex flex-wrap items-center gap-y-1'}>
      {PAPER_PROGRESS_STEPS.map((step, index) => {
        const stepNumber = index + 1
        const isActive = stepNumber === statusStep

        return (
          <div key={step} className={'flex items-center'}>
            {index > 0 && <ChevronRightIcon size={12} className={'text-muted-foreground/50 mx-1 shrink-0'} />}
            <span
              className={cn(
                'whitespace-nowrap',
                isActive ? 'text-brand text-[13px] font-bold' : 'text-muted-foreground text-[12px] font-medium',
              )}
            >
              {step}
            </span>
          </div>
        )
      })}
    </div>
  )
}

const LinkedPaperMembers = ({ members }: { members: string[] }) => {
  if (members.length === 0) return null

  const [representative, ...rest] = members
  const restCount = rest.length

  return (
    <div className={'text-foreground flex shrink-0 items-center gap-1 text-[13px] font-semibold'}>
      <span className={'max-w-[6.5rem] truncate'}>{representative}</span>
      {restCount > 0 && (
        <>
          <span className={'whitespace-nowrap'}>외 {restCount}명</span>
          <TooltipPrimitive.Provider delayDuration={150}>
            <TooltipPrimitive.Root>
              <TooltipPrimitive.Trigger asChild>
                <span
                  className={'inline-flex'}
                  onClick={event => event.stopPropagation()}
                  onPointerDown={event => event.stopPropagation()}
                >
                  <InfoIcon
                    size={14}
                    className={'text-muted-foreground/80 hover:text-foreground cursor-default transition-colors'}
                    aria-label={'나머지 참여 인원'}
                  />
                </span>
              </TooltipPrimitive.Trigger>
              <TooltipPrimitive.Portal>
                <TooltipPrimitive.Content
                  side={'bottom'}
                  align={'start'}
                  sideOffset={6}
                  collisionPadding={12}
                  className={
                    'bg-foreground text-background z-[60] max-w-[240px] rounded-[8px] px-2.5 py-1.5 text-[12px] leading-relaxed font-medium break-keep shadow-md'
                  }
                >
                  {rest.join(', ')}
                </TooltipPrimitive.Content>
              </TooltipPrimitive.Portal>
            </TooltipPrimitive.Root>
          </TooltipPrimitive.Provider>
        </>
      )}
    </div>
  )
}

const LinkedPaperCard = ({ paper }: { paper: LinkedPaperPubItem }) => {
  return (
    <button
      type={'button'}
      className={
        'border-border bg-card hover:border-brand/60 flex w-full flex-col gap-3 rounded-[14px] border px-4 py-3.5 text-left transition-colors'
      }
    >
      <Text className={'text-foreground! line-clamp-2 text-[14px] font-semibold'}>{paper.title}</Text>
      <LinkedPaperProgress statusStep={paper.statusStep} />
      <LinkedPaperMembers members={paper.members} />
    </button>
  )
}

/** 학회 일정 상세 모달 (퍼블) */
export const CalendarScheduleDetailModal = ({ open, event, onOpenChange }: Props) => {
  const linkedPapers = PUB_LINKED_PAPERS

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        className={'flex h-[min(720px,85vh)] max-h-[85vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-[1000px]'}
      >
        <DialogHeader className={'border-border shrink-0 border-b px-6 pt-6 pb-4'}>
          <DialogTitle className={'pr-8 text-left'}>{event?.title ?? '일정 상세'}</DialogTitle>
          <DialogDescription className={'sr-only'}>학회 일정 상세 정보입니다.</DialogDescription>
        </DialogHeader>

        {event && (
          <div className={'flex min-h-0 flex-1 flex-col'}>
            <div className={'border-border shrink-0 border-b px-6 py-4'}>
              <div className={'flex flex-col gap-3'}>
                <div className={'flex flex-col gap-2'}>
                  <div className={'text-muted-foreground flex items-center gap-1.5'}>
                    <CalendarIcon size={14} className={'shrink-0'} />
                    <Text className={'text-muted-foreground! text-[14px] font-medium'}>{formatEventPeriod(event)}</Text>
                  </div>
                  {event.place && (
                    <div className={'text-muted-foreground flex items-center gap-1.5'}>
                      <MapPinIcon size={14} className={'shrink-0'} />
                      <Text className={'text-muted-foreground! text-[14px] font-medium'}>{event.place}</Text>
                    </div>
                  )}
                </div>

                {event.members.length > 0 && (
                  <div className={'flex flex-col gap-2'}>
                    <Text className={'text-foreground! text-[12px] font-semibold'}>참가 인원</Text>
                    <ul className={'flex flex-wrap items-center gap-1.25'}>
                      {event.members.map(member => (
                        <li key={member}>
                          <Tag.CalendarMember name={member} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className={'flex shrink-0 items-baseline gap-2 px-6 pt-5 pb-2'}>
              <Text className={'text-foreground! text-[15px] font-bold'}>해당 학회와 연결된 논문 업무</Text>
              <Text className={'text-subtle-foreground! text-[13px] font-medium'}>{linkedPapers.length}</Text>
            </div>

            <div className={'min-h-0 flex-1 overflow-y-auto px-6 pb-6'}>
              {linkedPapers.length === 0 ? (
                <div
                  className={
                    'border-border flex items-center justify-center rounded-[12px] border border-dashed px-4 py-12'
                  }
                >
                  <Text className={'text-subtle-foreground! text-[13px]'}>아직 연결된 논문 업무가 없습니다</Text>
                </div>
              ) : (
                <div className={'grid grid-cols-1 gap-3 md:grid-cols-2'}>
                  {linkedPapers.map(paper => (
                    <LinkedPaperCard key={paper.id} paper={paper} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
