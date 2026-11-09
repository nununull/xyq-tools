<script setup lang="ts">
import { computed, ref } from 'vue'
import { CircleAlert, ExternalLink, Search, Ticket } from 'lucide-vue-next'
import GuideSelector from '@/components/guides/GuideSelector.vue'
import GuideImageGallery from '@/components/guides/GuideImageGallery.vue'
import { RUMENG_GUIDES, RUMENG_RULES, RUMENG_SOURCE_URL } from '@/data/rumengGuides'
import '@/styles/dungeon-guides.css'

const query = ref('')
const series = ref('全部')
const selectedId = ref(RUMENG_GUIDES[0]?.id ?? '')

// 系列名称与数量由攻略库生成，新增剧目只维护数据。
const seriesOptions = [
  { label: '全部', count: RUMENG_GUIDES.length },
  ...Array.from(new Set(RUMENG_GUIDES.map((guide) => guide.series))).map((label) => ({
    label,
    count: RUMENG_GUIDES.filter((guide) => guide.series === label).length,
  })),
]

/** 本地搜索覆盖剧目、材料、谜题和战斗机制，不发送网络请求。 */
const filteredGuides = computed(() => {
  const keyword = query.value.trim().toLocaleLowerCase('zh-CN')
  return RUMENG_GUIDES.filter((guide) =>
    (series.value === '全部' || guide.series === series.value)
    && [guide.title, guide.series, guide.summary, ...guide.preparation, ...guide.cautions,
      ...guide.stages.flatMap((stage) => [stage.title, stage.detail, stage.warning ?? '']),
    ].join(' ').toLocaleLowerCase('zh-CN').includes(keyword),
  )
})

/** 选中项从当前结果派生，空结果时不残留之前的攻略。 */
const activeGuide = computed(() =>
  filteredGuides.value.find(({ id }) => id === selectedId.value)
  ?? filteredGuides.value[0]
  ?? null,
)

/** 清空搜索和系列条件，恢复默认剧目。 */
function resetFilters(): void {
  query.value = ''
  series.value = '全部'
  selectedId.value = RUMENG_GUIDES[0]?.id ?? ''
}
</script>

<template>
  <div class="dungeon-guides-view rumeng-guides-view">
    <header class="dungeon-hero">
      <h1>如梦奇谭</h1>
      <p>看戏先选剧目。流程、谜题和关键战斗，都在这里查。</p>
    </header>

    <details class="dungeon-edition">
      <summary>
        <Ticket
          :size="18"
          aria-hidden="true"
        />
        <span>看戏条件与刷新规则 <small>常规剧目适用；净化与终章请看各自前置</small></span>
      </summary>
      <div class="dungeon-edition__content">
        <p
          v-for="rule in RUMENG_RULES"
          :key="rule"
        >
          {{ rule }}
        </p>
        <a
          :href="RUMENG_SOURCE_URL"
          target="_blank"
          rel="noopener noreferrer"
        >叫我小金金吧 · 如梦奇谭汇总<ExternalLink
          :size="13"
          aria-hidden="true"
        /></a>
      </div>
    </details>

    <section
      class="dungeon-browser"
      aria-label="查找如梦奇谭攻略"
    >
      <label class="dungeon-search">
        <Search
          :size="18"
          aria-hidden="true"
        />
        <span class="dungeon-sr-only">搜索剧目、材料或机制</span>
        <input
          v-model="query"
          type="search"
          placeholder="搜剧目、材料或机制，如：八行书、九转回魂丹"
        >
      </label>
      <div
        class="dungeon-categories"
        role="group"
        aria-label="奇谭系列"
      >
        <button
          v-for="option in seriesOptions"
          :key="option.label"
          type="button"
          :aria-pressed="series === option.label"
          @click="series = option.label"
        >
          {{ option.label }}<span>{{ option.count }}</span>
        </button>
      </div>
      <div class="dungeon-browser__result">
        <p
          role="status"
          aria-live="polite"
        >
          找到 <strong>{{ filteredGuides.length }}</strong> 项攻略
        </p>
        <small>图文在本站查看，开放与奖励以游戏内为准</small>
      </div>
      <GuideSelector
        v-if="filteredGuides.length"
        :model-value="activeGuide?.id ?? ''"
        :guides="filteredGuides"
        label="选择如梦奇谭攻略"
        @update:model-value="selectedId = $event"
      />
    </section>

    <section
      v-if="activeGuide"
      :id="`guide-panel-${activeGuide.id}`"
      class="dungeon-detail"
      role="tabpanel"
      :aria-labelledby="`guide-tab-${activeGuide.id}`"
    >
      <header class="dungeon-detail__header">
        <h2>{{ activeGuide.title }}</h2>
        <span>{{ activeGuide.series }}</span>
      </header>
      <p class="dungeon-detail__summary">
        {{ activeGuide.summary }}
      </p>
      <div class="dungeon-detail__body">
        <aside
          class="dungeon-notes"
          aria-label="准备与提醒"
        >
          <section>
            <h3>开始之前</h3>
            <ul>
              <li
                v-for="item in activeGuide.preparation"
                :key="item"
              >
                {{ item }}
              </li>
            </ul>
          </section>
          <section class="dungeon-notes__cautions">
            <h3>
              <CircleAlert
                :size="17"
                aria-hidden="true"
              />别踩这些坑
            </h3>
            <ul>
              <li
                v-for="item in activeGuide.cautions"
                :key="item"
              >
                {{ item }}
              </li>
            </ul>
          </section>
        </aside>
        <section
          class="dungeon-stages"
          aria-labelledby="rumeng-stages-heading"
        >
          <h3 id="rumeng-stages-heading">
            流程与关键机制
          </h3>
          <ol>
            <li
              v-for="(stage, index) in activeGuide.stages"
              :key="stage.title"
            >
              <span
                class="dungeon-stages__number"
                aria-hidden="true"
              >{{ String(index + 1).padStart(2, '0') }}</span>
              <div>
                <h4>{{ stage.title }}</h4>
                <p>{{ stage.detail }}</p>
                <p
                  v-if="stage.warning"
                  class="dungeon-stages__warning"
                >
                  <strong>注意：</strong>{{ stage.warning }}
                </p>
              </div>
            </li>
          </ol>
        </section>
      </div>
      <GuideImageGallery
        scope="rumeng"
        :guide-id="activeGuide.id"
        :title="activeGuide.title"
      />
      <footer class="dungeon-sources">
        <strong>原始资料</strong>
        <a
          :href="activeGuide.sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
        >{{ activeGuide.title }} · 原作者攻略<ExternalLink
          :size="13"
          aria-hidden="true"
        /></a>
        <p>文字整理了推进顺序与关键机制；路线、小游戏和战斗阵容可展开本地配图核对。旧图的奖励与数值仅供参考。</p>
      </footer>
    </section>
    <section
      v-else
      class="dungeon-empty"
      aria-labelledby="rumeng-empty-title"
    >
      <CircleAlert
        :size="25"
        aria-hidden="true"
      />
      <h2 id="rumeng-empty-title">
        没找到这个剧目或机制
      </h2>
      <p>换个关键词，或者清空筛选。</p>
      <button
        type="button"
        @click="resetFilters"
      >
        清空筛选
      </button>
    </section>
  </div>
</template>

<style scoped>
.rumeng-guides-view .dungeon-stages p {
  white-space: pre-line;
}
</style>
