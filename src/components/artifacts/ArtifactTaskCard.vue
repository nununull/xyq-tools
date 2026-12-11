<script setup lang="ts">
import { computed } from 'vue'
import { ExternalLink } from 'lucide-vue-next'
import GuideContents from '@/components/guides/GuideContents.vue'
import GuideImageGallery from '@/components/guides/GuideImageGallery.vue'
import GuideStageList from '@/components/guides/GuideStageList.vue'
import { getGuideImageCollection } from '@/data/guideImages'
import type { ArtifactTask } from '@/types/artifactGuide'
import type { DungeonStage } from '@/types/dungeonGuide'

const props = defineProps<{ task: ArtifactTask; stages: readonly DungeonStage[] }>()
const verdictLabels = { recommended: '建议接', conditional: '看条件', skip: '建议跳过' }
const costLabels = { none: '无固定材料', low: '材料轻', medium: '材料中等', high: '材料重' }

/** 目录和正文共用同一组小节定位。 */
const articleStages = computed(() => props.stages.map((stage, index) => ({
  ...stage,
  id: props.task.id + '-stage-' + (index + 1),
})))

/** 同一原文只显示一次，另保留材料和社区口碑的资料来源。 */
const sources = computed(() => {
  const archiveSources = getGuideImageCollection('artifacts', props.task.id)?.sources ?? []
  return [...new Map([...props.task.sources, ...archiveSources].map((item) => [item.url, item])).values()]
})
</script>

<template>
  <article
    class="guide-article artifact-article"
    aria-labelledby="artifact-task-title"
  >
    <header class="guide-article-header">
      <h2 id="artifact-task-title">
        {{ task.name }}
      </h2>
      <span>{{ task.series === 'start' ? '神器·起' : '神器·转' }}</span>
      <p>{{ verdictLabels[task.verdict] }} · {{ task.verdictNote }}</p>
    </header>

    <section
      class="guide-preparation"
      aria-labelledby="artifact-material-heading"
    >
      <h3 id="artifact-material-heading">
        开打前准备
      </h3>
      <p class="artifact-meta">
        {{ costLabels[task.materialCost] }} · 参考星级 {{ task.suggestedStars }}
      </p>
      <ul>
        <li
          v-for="material in task.materials"
          :key="material.name"
        >
          <strong>{{ material.name }}</strong>
          {{ material.detail }}
        </li>
      </ul>
    </section>

    <GuideContents :entries="articleStages" />
    <GuideImageGallery
      scope="artifacts"
      :guide-id="task.id"
      :title="task.name"
      gallery-label="完整配图"
    >
      <template #article="{ images, openPreview }">
        <GuideStageList
          :stages="articleStages"
          :images="images"
          @preview="openPreview"
        />
      </template>
    </GuideImageGallery>

    <section
      class="guide-preparation"
      aria-labelledby="artifact-notes-heading"
    >
      <h3 id="artifact-notes-heading">
        注意事项
      </h3>
      <ul>
        <li
          v-for="item in task.cautions"
          :key="item"
        >
          {{ item }}
        </li>
      </ul>
      <p class="artifact-meta">
        {{ task.communitySummary }}
      </p>
    </section>

    <footer
      class="guide-source"
      aria-label="参考资料"
    >
      <a
        v-for="source in sources"
        :key="source.url"
        :href="source.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ source.label }} <ExternalLink
          :size="13"
          aria-hidden="true"
        />
      </a>
    </footer>
  </article>
</template>

<style scoped>
.artifact-meta {
  margin: 0.5rem 0 0;
  color: var(--text-muted);
  font-size: 0.875rem;
  line-height: 1.65;
}

.guide-source {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
}
</style>
