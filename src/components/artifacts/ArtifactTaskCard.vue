<script setup lang="ts">
import { computed } from 'vue'
import { ExternalLink, PackageOpen } from 'lucide-vue-next'
import GuideContents from '@/components/guides/GuideContents.vue'
import GuideImageGallery from '@/components/guides/GuideImageGallery.vue'
import GuideOriginalLink from '@/components/guides/GuideOriginalLink.vue'
import GuideStageList from '@/components/guides/GuideStageList.vue'
import { getGuideImageCollection } from '@/data/guideImages'
import { getDashiArticleUrl, XIAOJINJIN_ARTIFACT_ARTICLES } from '@/data/xiaojinjinGuides'
import type { ArtifactTask } from '@/types/artifactGuide'
import type { DungeonStage } from '@/types/dungeonGuide'

const props = defineProps<{ task: ArtifactTask; stages: readonly DungeonStage[] }>()
const verdictLabels = { recommended: '建议接', conditional: '看条件', skip: '建议跳过' }
const costLabels = { none: '无固定材料', low: '材料轻', medium: '材料中等', high: '材料重' }

/** 按任务查找小金金的网易大神原帖。 */
const originalUrl = computed(() => {
  const articleId = XIAOJINJIN_ARTIFACT_ARTICLES[props.task.id]
  return articleId ? getDashiArticleUrl(articleId) : null
})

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
      <GuideOriginalLink
        v-if="originalUrl"
        :href="originalUrl"
      />
    </header>

    <section
      class="artifact-materials"
      :class="{ 'artifact-materials--none': task.materialCost === 'none' }"
      aria-labelledby="artifact-material-heading"
    >
      <header class="artifact-materials__header">
        <h3 id="artifact-material-heading">
          <PackageOpen
            :size="19"
            aria-hidden="true"
          />
          所需材料
        </h3>
        <span v-if="task.materialCost !== 'none'">{{ costLabels[task.materialCost] }}</span>
      </header>
      <ul
        v-if="task.materials.length"
        class="artifact-materials__list"
        role="list"
      >
        <li
          v-for="material in task.materials"
          :key="material.name"
        >
          <strong>{{ material.name }}</strong>
          <span>{{ material.detail }}</span>
        </li>
      </ul>
      <p
        v-else
        class="artifact-materials__empty"
      >
        暂无材料记录
      </p>
    </section>

    <div class="artifact-advice">
      <p class="artifact-verdict">
        <strong :class="`artifact-verdict--${task.verdict}`">{{ verdictLabels[task.verdict] }}</strong>
        {{ task.verdictNote }}
      </p>
      <p class="artifact-meta">
        参考星级 {{ task.suggestedStars }}
      </p>
    </div>

    <GuideContents
      :groups="[{ entries: articleStages }]"
      label="任务流程"
    />
    <GuideImageGallery
      scope="artifacts"
      :guide-id="task.id"
      :title="task.name"
      :gallery-label="originalUrl ? '小金金攻略配图' : '任务配图'"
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
      class="guide-cautions notice--warning"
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
.artifact-materials {
  container: artifact-materials / inline-size;
  max-inline-size: 54rem;
  margin-block-start: 1.25rem;
  padding: 1rem 1.125rem;
  color: var(--warning);
  background: var(--warning-soft);
  border: 1px solid var(--warning-border);
  border-radius: 0.625rem;
}

.artifact-materials--none {
  color: var(--mint-800);
  background: var(--surface-raised);
  border-color: var(--border);
}

.artifact-materials__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.375rem 1rem;
}

.artifact-materials__header h3 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.125rem;
}

.artifact-materials__header > span {
  font-size: 0.8125rem;
  font-weight: 700;
}

.artifact-materials__list {
  margin: 0.625rem 0 0;
  padding: 0;
  list-style: none;
}

.artifact-materials__list li {
  display: grid;
  gap: 0.25rem 1rem;
  align-items: baseline;
  padding-block: 0.625rem;
  border-block-start: 1px solid var(--warning-border);
}

.artifact-materials--none .artifact-materials__list li { border-block-start-color: var(--border); }
.artifact-materials__list li:last-child { padding-block-end: 0; }
.artifact-materials__list strong { font-size: 1.0625rem; font-variant-numeric: tabular-nums; }
.artifact-materials__list span { color: var(--text); font-size: 0.875rem; line-height: 1.65; }
.artifact-materials__empty { margin: 0.625rem 0 0; }

@container artifact-materials (min-width: 32rem) {
  .artifact-materials__list li {
    grid-template-columns: minmax(12rem, 2fr) minmax(0, 3fr);
  }
}

.artifact-advice {
  max-inline-size: var(--guide-reading-width);
  margin-block-start: 1rem;
}

.artifact-verdict {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.875rem;
  line-height: 1.65;
}

.artifact-verdict strong {
  display: inline-block;
  margin-inline-end: 0.375rem;
  padding-inline: 0.4375rem;
  color: var(--text);
  background: var(--surface-soft);
  border-radius: 0.25rem;
}

.artifact-verdict .artifact-verdict--recommended {
  color: var(--mint-800);
  background: var(--mint-100);
}

.artifact-verdict .artifact-verdict--conditional {
  color: var(--warning);
  background: var(--warning-soft);
}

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
