import { create } from 'zustand'
import type { Part, BundleState } from '../types'

const API = 'http://localhost:3001'

export const useBundleStore = create<BundleState>((set, get) => ({

  parts: [],
  selectedParts: {},
  past: [],
  future: [],
  isDarkMode: false,

  fetchParts: async () => {
    const res = await fetch(`${API}/parts`)
    const data: Part[] = await res.json()
    set({ parts: data })
  },

  fetchBuild: async () => {
    const res = await fetch(`${API}/builds/1`)
    const data = await res.json()
    if (data.selectedParts) {
      set({ selectedParts: data.selectedParts })
    }
  },

  selectPart: (part: Part) => {
    const { selectedParts, past } = get()
    const current = { ...selectedParts }

    if (current[part.category]?.id === part.id) {
      delete current[part.category]
    } else {
      current[part.category] = part
    }

    set({
      past: [...past, selectedParts],
      selectedParts: current,
      future: [],    //didnt maintaim change after the lastundo
    })

    fetch(`${API}/builds/1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 1, selectedParts: current }),
    })
  },

  undo: () => {
    const { past, selectedParts, future } = get()
    if (past.length === 0) return

    const previous = past[past.length - 1]
    const newPast = past.slice(0, -1)

    set({
      past: newPast,
      selectedParts: previous,
      future: [selectedParts, ...future],
    })

    fetch(`${API}/builds/1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 1, selectedParts: previous }),
    })
  },

  redo: () => {
    const { past, selectedParts, future } = get()
    if (future.length === 0) return

    const next = future[0]
    const newFuture = future.slice(1)

    set({
      past: [...past, selectedParts],
      selectedParts: next,
      future: newFuture,
    })

    fetch(`${API}/builds/1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 1, selectedParts: next }),
    })
  },

  toggleTheme: () => {
    set((state) => ({ isDarkMode: !state.isDarkMode }))
  },

}))