export const QUERY_KEYS = {
  USERS: {
    ROOT: ['users', 'detail'],
    POSTS: ['users', 'posts'],
    COMMENTED_POSTS: ['users', 'commented-posts'],
    IN_PROGRESS: ['users', 'in-progress'],
  },
  AUTH: {
    VERIFY_EMAIL: ['auth', 'verify-email'],
  },
  LABS: {
    CHK_VALIDATE: (code: string) => ['labs', 'invite-codes', 'chk-validate', code],
    MEMBERS: (labId: number) => ['labs', 'members', labId],
    DETAIL: (labId: number) => ['labs', 'detail', labId],
    LINKS: (labId: number) => ['labs', 'links', labId],
  },
  BOARD: {
    CATEGORY: (labId: number) => ['board', 'category', labId],
    LIST: (categoryId: number) => ['board', 'list', categoryId],
    TICKER: (categoryId: number) => ['board', 'list', 'ticker', categoryId],
    DETAIL: (pid: number) => ['board', 'detail', pid],
  },
  COMMENT: {
    LIST: (pid: number) => ['comment', 'list', pid],
  },
  PAPER: {
    LIST: (labId: number) => ['paper', 'list', labId],
    DETAIL: (labId: number, paperId: number) => ['paper', 'detail', labId, paperId],
  },
  TASK: {
    LIST: ['task', 'list'],
    WORKS_ALL_LIST: (labId: number) => ['task', 'works-all-list', labId],
  },
  EQUIPMENT: {
    LIST: (labId: number) => ['equipment', 'list', labId],
    MY_RENTALS: (labId: number) => ['equipment', 'my-rentals', labId],
    MY_RENTAL_HISTORY: (labId: number) => ['equipment', 'my-rental-history', labId],
    REQUESTS: (labId: number, status?: string) => ['equipment', 'requests', labId, status ?? 'ALL'],
    MY_REQUESTS: (labId: number, status?: string) => ['equipment', 'my-requests', labId, status ?? 'ALL'],
  },
  CALENDAR: {
    MONTHLY: (labId: number, year: number, month: number) => ['calendar', 'monthly', labId, year, month],
    RANGE: (labId: number, from: string, to: string) => ['calendar', 'range', labId, from, to],
  },
}
