<script setup lang="ts">
import { computed, ref } from 'vue'
import { ExternalLink } from 'lucide-vue-next'
import GuideSelector from '@/components/guides/GuideSelector.vue'
import GuideContents from '@/components/guides/GuideContents.vue'
import GuideStageList from '@/components/guides/GuideStageList.vue'
import GuideImageGallery from '@/components/guides/GuideImageGallery.vue'
import RouteCard from '@/components/guides/RouteCard.vue'
import { ADVENTURE_GUIDES } from '@/data/adventureGuides'
import '@/styles/guide-article.css'

const activeGuideId = ref(ADVENTURE_GUIDES[0]?.id ?? '')

/** 从当前篇目选择读取正文与结局。 */
const activeGuide = computed(() => ADVENTURE_GUIDES.find(({ id }) => id === activeGuideId.value) ?? null)
/** 为奇遇的公共流程生成可定位的小节标识。 */
const introduction = computed(() => {
  const guide = activeGuide.value
  return guide?.introduction.map((stage, index) => ({ ...stage, id: guide.id + '-stage-' + (index + 1) })) ?? []
})
/** 把公共流程和结局合并为篇内目录。 */
const contents = computed(() => [
  ...introduction.value,
  ...(activeGuide.value?.endings.map((ending) => ({ id: 'ending-' + ending.id, title: ending.title })) ?? []),
])
</script>

<template>
  <div class="guide-page adventure-guides-view">
    <header class="guide-header">
      <h1>奇遇攻略</h1>
      <p>先看入口和路线，再按目标结局选对话。</p>
    </header>

    <div class="guide-layout">
      <section
        class="guide-finder adventure-picker"
        aria-labelledby="adventure-finder-heading"
      >
        <h2 id="adventure-finder-heading">
          篇目
        </h2>
        <GuideSelector
          v-model="activeGuideId"
          :guides="ADVENTURE_GUIDES"
          :use-buttons="true"
          label="选择九色鹿篇目"
        />
      </section>

      <article
        v-if="activeGuide"
        :key="activeGuide.id"
        class="guide-article"
        aria-labelledby="adventure-article-title"
      >
        <header class="guide-article-header">
          <h2 id="adventure-article-title">
            {{ activeGuide.title }}
          </h2>
          <span>{{ activeGuide.endings.length }} 个结局</span>
          <p>{{ activeGuide.summary }}</p>
        </header>

        <GuideContents
          :entries="contents"
          label="流程与结局"
        />
        <GuideImageGallery
          scope="adventures"
          :guide-id="activeGuide.id"
          :title="activeGuide.title"
          gallery-label="完整配图"
        >
          <template #article="{ images, openPreview }">
            <GuideStageList
              :stages="introduction"
              :images="images"
              @preview="openPreview"
            />
            <RouteCard
              v-for="ending in activeGuide.endings"
              :key="ending.id"
              :ending="ending"
              :images="images"
              @preview="openPreview"
            />
          </template>
        </GuideImageGallery>

        <footer
          class="guide-source"
          aria-label="资料来源"
        >
          <a
            v-for="source in activeGuide.sourceUrls"
            :key="source"
            :href="source"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ activeGuide.title }}原始图文 <ExternalLink
              :size="13"
              aria-hidden="true"
            />
          </a>
        </footer>
      </article>
    </div>
  </div>
</template>

<style scoped>
.adventure-picker {
  display: grid;
  gap: 0.625rem;
}

.adventure-picker > * { grid-column: 1 / -1; }
.guide-source { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; }

@media (min-width: 56.001rem) {
  .adventure-guides-view .guide-layout { margin-top: 1.875rem; }
}
</style>
