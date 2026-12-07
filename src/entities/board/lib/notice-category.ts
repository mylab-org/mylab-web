/** 카테고리명이 공지인지 여부 */
export const isNoticeCategoryName = (name: string) => name.replace(/\s/g, '').includes('공지사항')
