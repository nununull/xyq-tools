import type { DungeonStage } from '@/types/dungeonGuide'
import type { GuideFigures } from '@/types/guideImage'

export interface AdventurePath {
  id: string
  label?: string
  condition?: string
  steps: readonly (string | { choice: string })[]
  note?: string
  warning?: string
  figures?: GuideFigures
}

export interface AdventureEnding {
  id: string
  title: string
  paths: readonly AdventurePath[]
}

export interface AdventureGuide {
  id: string
  title: string
  summary: string
  introduction: readonly DungeonStage[]
  sourceUrls: readonly string[]
  endings: readonly AdventureEnding[]
}
