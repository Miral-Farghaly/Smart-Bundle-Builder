export interface Part {
  id: string
  name: string
  price: number
  category: string
  incompatibleWith: string[]
}


////////////
export interface Build {
  id: number
  selectedParts: Record<string, Part>
}

/////////////////
export interface BundleState {
  parts: Part[]
  selectedParts: Record<string, Part>
  past: Record<string, Part>[]
  future: Record<string, Part>[]
  isDarkMode: boolean
  fetchParts: () => Promise<void>
  fetchBuild: () => Promise<void>
  selectPart: (part: Part) => void
  undo: () => void
  redo: () => void
  toggleTheme: () => void
}