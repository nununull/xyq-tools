<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronDown, ExternalLink, Search, Ticket } from 'lucide-vue-next'
import GuideSelector from '@/components/guides/GuideSelector.vue'
import GuideImageGallery from '@/components/guides/GuideImageGallery.vue'
import GuideContents from '@/components/guides/GuideContents.vue'
import GuideStageList from '@/components/guides/GuideStageList.vue'
import { RUMENG_GUIDES, RUMENG_RULES, RUMENG_SOURCE_URL } from '@/data/rumengGuides'
import '@/styles/guide-article.css'

const query = ref('')
const series = ref('全部')
const selectedId = ref(RUMENG_GUIDES[0]?.id ?? '')
const seriesOptions = ['全部', ...new Set(RUMENG_GUIDES.map((guide) => guide.series))]

/** 搜索正文、提醒和图注，方便按材料或战斗机制反查剧目。 */
const filteredGuides = computed(() => {
  const keyword = query.value.trim().toLocaleLowerCase('zh-CN')
  return RUMENG_GUIDES.filter((guide) =>
    (series.value === '全部' || guide.series === series.value)
    && [guide.title, guide.series, guide.summary, ...guide.preparation,
      ...guide.stages.flatMap((stage) => [stage.title, stage.detail, stage.warning, ...Object.values(stage.figures ?? {})]),
    ].join(' ').toLocaleLowerCase('zh-CN').includes(keyword),
  )
})

/** 当前选择被筛掉时，显示首个匹配剧目。 */
const activeGuide = computed(() =>
  filteredGuides.value.find(({ id }) => id === selectedId.value) ?? filteredGuides.value[0] ?? null,
)

/** 为每段流程生成稳定的小节锚点。 */
const articleStages = computed(() => {
  const guide = activeGuide.value
  return guide?.stages.map((stage, index) => ({ ...stage, id: guide.id + '-stage-' + (index + 1) })) ?? []
})
/** 清空条件并恢复默认剧目。 */
function resetFilters(): void {
  query.value = ''
  series.value = '全部'
  selectedId.value = RUMENG_GUIDES[0]?.id ?? ''
}
</script>

<template>
  <div class="page-content guide-page">
    <header class="guide-header">
      <h1>如梦奇谭</h1>
      <p>查剧目流程、谜题解法和战斗打法。</p>
    </header>

    <details class="guide-rules">
      <summary>
        <Ticket
          :size="18"
          aria-hidden="true"
        />
        <span>看戏条件与刷新规则</span>
        <ChevronDown
          :size="16"
          aria-hidden="true"
        />
      </summary>
      <ul>
        <li
          v-for="rule in RUMENG_RULES"
          :key="rule"
        >
          {{ rule }}
        </li>
      </ul>
      <a
        :href="RUMENG_SOURCE_URL"
        target="_blank"
        rel="noopener noreferrer"
      >
        小金金 · 如梦奇谭汇总 <ExternalLink
          :size="13"
          aria-hidden="true"
        />
      </a>
    </details>

    <div class="guide-layout">
      <section
        class="guide-finder"
        aria-labelledby="rumeng-finder-heading"
      >
        <h2 id="rumeng-finder-heading">
          剧目目录
        </h2>
        <label class="guide-search">
          <Search
            :size="16"
            aria-hidden="true"
          />
          <input
            v-model="query"
            type="search"
            aria-label="搜索剧目、材料或机制"
            placeholder="搜剧目、材料或机制"
          >
        </label>
        <label class="guide-select">
          <span>系列</span>
          <select v-model="series">
            <option
              v-for="option in seriesOptions"
              :key="option"
              :value="option"
            >{{ option }}</option>
          </select>
        </label>
        <GuideSelector
          v-if="activeGuide"
          class="guide-tabs"
          :model-value="activeGuide.id"
          :guides="filteredGuides"
          :use-buttons="true"
          label="选择如梦奇谭剧目"
          @update:model-value="selectedId = $event"
        />
        <label
          v-if="activeGuide"
          class="guide-select guide-mobile-picker"
        >
          <span>剧目</span>
          <select
            :value="activeGuide.id"
            @change="selectedId = ($event.target as HTMLSelectElement).value"
          >
            <option
              v-for="guide in filteredGuides"
              :key="guide.id"
              :value="guide.id"
            >{{ guide.title }}</option>
          </select>
        </label>
        <p
          v-if="query || series !== '全部'"
          class="guide-result"
          role="status"
        >
          找到 {{ filteredGuides.length }} 个剧目
        </p>
      </section>

      <article
        v-if="activeGuide"
        :id="'guide-panel-' + activeGuide.id"
        :key="activeGuide.id"
        class="guide-article"
        aria-labelledby="rumeng-article-title"
      >
        <header class="guide-article-header">
          <h2 id="rumeng-article-title">
            {{ activeGuide.title }}
          </h2>
          <span>{{ activeGuide.series }}</span>
          <p>{{ activeGuide.summary }}</p>
        </header>

        <section
          class="guide-preparation"
          aria-labelledby="rumeng-preparation-heading"
        >
          <h3 id="rumeng-preparation-heading">
            开场前准备
          </h3>
          <ul>
            <li
              v-for="item in activeGuide.preparation"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>
        </section>

        <GuideContents :groups="[{ entries: articleStages }]" />

        <GuideImageGallery
          scope="rumeng"
          :guide-id="activeGuide.id"
          :title="activeGuide.title"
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

        <footer class="guide-source">
          <a
            :href="activeGuide.sourceUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            叫我小金金吧 · {{ activeGuide.title }} <ExternalLink
              :size="13"
              aria-hidden="true"
            />
          </a>
          <p>图中阵容与奖励为当时记录，以游戏内实际情况为准。</p>
        </footer>
      </article>

      <section
        v-else
        class="guide-empty"
        aria-labelledby="rumeng-empty-title"
      >
        <h2 id="rumeng-empty-title">
          没找到符合条件的剧目
        </h2>
        <p>试试剧目全名、材料名，或切换系列。</p>
        <button
          type="button"
          @click="resetFilters"
        >
          清空筛选
        </button>
      </section>
    </div>
  </div>
</template>
