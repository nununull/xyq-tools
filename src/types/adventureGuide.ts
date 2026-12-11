import type { DungeonStage } from '@/types/dungeonGuide'
import type { GuideFigures } from '@/types/guideImage'

export interface AdventurePath {
  id: string
  label?: string
  steps: readonly string[]
  note?: string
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
