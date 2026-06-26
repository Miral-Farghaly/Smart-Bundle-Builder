import { create } from 'zustand'
import type { Part, BundleState } from '../types'

const API = 'http://localhost:3001'

export const useBundleStore = create<BundleState>((set, get) => ({

  // ── data ──────────────────────────────────────────
  parts: [],
  selectedParts: {},
  past: [],
  future: [],
  isDarkMode: false,

  // ── fetch parts from json-server ──────────────────
  fetchParts: async () => {
    const res = await fetch(`${API}/parts`)
    const data: Part[] = await res.json()
    set({ parts: data })
  },

  // ── fetch saved build from json-server ────────────
  fetchBuild: async () => {
    const res = await fetch(`${API}/builds/1`)
    const data = await res.json()
    if (data.selectedParts) {
      set({ selectedParts: data.selectedParts })
    }
  },

  // ── select or deselect a part ─────────────────────
  selectPart: (part: Part) => {
    const { selectedParts, past } = get()
    const current = { ...selectedParts }

    // if already selected → deselect it
    // if not selected → select it (replacing any other part in same category)
    if (current[part.category]?.id === part.id) {
      delete current[part.category]
    } else {
      current[part.category] = part
    }

    // save current state to past before updating
    set({
      past: [...past, selectedParts],
      selectedParts: current,
      future: [],  // clear future on new action
    })

    // save to json-server
    fetch(`${API}/builds/1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 1, selectedParts: current }),
    })
  },

  // ── undo ──────────────────────────────────────────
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

    // save undone state to json-server
    fetch(`${API}/builds/1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 1, selectedParts: previous }),
    })
  },

  // ── redo ──────────────────────────────────────────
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

    // save redone state to json-server
    fetch(`${API}/builds/1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 1, selectedParts: next }),
    })
  },

  // ── dark/light mode toggle ─────────────────────────
  toggleTheme: () => {
    set((state) => ({ isDarkMode: !state.isDarkMode }))
  },

}))