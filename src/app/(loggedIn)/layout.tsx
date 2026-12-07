import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import { headers } from 'next/headers'
import { prefetchNoticeTickerServer } from '@/entities/board/model/prefetch-notice-ticker-server'
import { getUsersMeServer } from '@/entities/user/api/get-users-me-server'
import type { UsersMeResponseType } from '@/entities/user/model/types'
import { QUERY_KEYS } from '@/shared/api/query-key'
import { SideWrapper } from '@/shared/ui/template/side-wrapper'
import { PageFooter } from '@/widgets/layout/footer'
import { MobileHeader, PcHeader } from '@/widgets/layout/header'
import { MobileBottomBar, PageGnb } from '@/widgets/layout/menu'

export default async function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const h = await headers()
  const ua = h.get('user-agent') ?? ''

  const queryClient = new QueryClient()
  await queryClient.prefetchQuery({
    queryKey: QUERY_KEYS.USERS.ROOT,
    queryFn: getUsersMeServer,
  })

  const me = queryClient.getQueryData<UsersMeResponseType>(QUERY_KEYS.USERS.ROOT)
  const labId = me?.lab?.labId
  if (labId !== undefined) {
    await prefetchNoticeTickerServer(queryClient, labId).catch(() => undefined)
  }

  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) {
    return (
      <HydrationBoundary state={dehydrate(queryClient)}>
        <div className={'bg-canvas flex w-full flex-1 flex-col overflow-auto pb-[75px]'}>
          <MobileHeader />
          <main className={'scrollbar-hidden flex flex-1 flex-col gap-[10px] pb-[20px]'}>{children}</main>
          <PageFooter />
          <SideWrapper />
        </div>
        <MobileBottomBar />
      </HydrationBoundary>
    )
  } else {
    return (
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PageGnb />
        <div className={'bg-canvas relative flex flex-1 flex-col gap-[20px] py-[30px] pr-[20px] pl-[100px]'}>
          <PcHeader />
          {children}
          <PageFooter />
          <SideWrapper />
        </div>
      </HydrationBoundary>
    )
  }
}
