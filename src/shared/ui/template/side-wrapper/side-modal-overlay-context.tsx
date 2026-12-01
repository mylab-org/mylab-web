'use client'

import { createContext, useContext } from 'react'

export const SideModalOverlayContext = createContext<HTMLElement | null>(null)

export const useSideModalOverlayHost = () => useContext(SideModalOverlayContext)
