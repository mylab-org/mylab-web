export type NoticeSource = 'service' | 'lab'

export type NoticeTickerItem = {
  id: number
  title: string
  source: NoticeSource
  createdAt: string
  categoryId: number
}
