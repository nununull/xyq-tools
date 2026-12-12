<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronDown, ExternalLink, ScrollText } from 'lucide-vue-next'
import ArtifactFilters from '@/components/artifacts/ArtifactFilters.vue'
import ArtifactTaskCard from '@/components/artifacts/ArtifactTaskCard.vue'
import { ARTIFACT_TASKS } from '@/data/artifactTasks'
import { ARTIFACT_WALKTHROUGHS } from '@/data/artifactWalkthroughs'
import type { ArtifactSeries, ArtifactVerdict } from '@/types/artifactGuide'
import '@/styles/guide-article.css'

const query = ref('')
const series = ref<'all' | ArtifactSeries>('all')
const verdict = ref<'all' | ArtifactVerdict>('all')
const selectedId = ref<string>(ARTIFACT_TASKS[0].id)

/** 名称、材料、口碑和正文都可搜索，系列与取舍条件叠加。 */
const filteredTasks = computed(() => {
  const keyword = query.value.trim().toLocaleLowerCase('zh-CN')
  return ARTIFACT_TASKS.filter((task) =>
    (series.value === 'all' || task.series === series.value)
    && (verdict.value === 'all' || task.verdict === verdict.value)
    && [task.name, task.communitySummary, task.verdictNote, ...task.cautions,
      ...task.materials.flatMap(({ name, detail }) => [name, detail]),
      ...ARTIFACT_WALKTHROUGHS[task.id].flatMap(({ title, detail, warning }) => [title, detail, warning]),
    ].join(' ').toLocaleLowerCase('zh-CN').includes(keyword),
  )
})

/** 当前任务被筛掉时暂时展示首个结果，无结果时清空正文。 */
const activeTask = computed(() => filteredTasks.value.find(({ id }) => id === selectedId.value) ?? filteredTasks.value[0] ?? null)

/** 恢复起、转和口碑的默认筛选。 */
function resetFilters(): void {
  query.value = ''
  series.value = 'all'
  verdict.value = 'all'
  selectedId.value = ARTIFACT_TASKS[0].id
}
</script>

<template>
  <div class="page-content guide-page artifact-helper">
    <header class="guide-header">
      <h1>神器任务攻略</h1>
      <p>查材料、任务路线、机关解法和关键战斗。</p>
    </header>

    <details class="guide-rules artifact-rules">
      <summary>
        <ScrollText
          :size="18"
          aria-hidden="true"
        />
        <span>神器·起与神器·转的领取条件</span>
        <ChevronDown
          :size="16"
          aria-hidden="true"
        />
      </summary>
      <ul>
        <li>神器·起需已飞升或完成神器任务序章，五人组队。神器·转需五名飞升玩家组队，队长需完成对应的神器·起。</li>
        <li>到凌霄宝殿（55,26）找杨戬，或到长安城（217,169）找传令天兵。每人需 50 点（储备）善恶点，在传令天兵处还需每人 20 点体力。</li>
        <li>每天 08:00 至 24:00 开放领取，两类各可领一次，次日 01:00 前完成。具体任务、星级和计时看游戏界面。</li>
      </ul>
      <a
        href="https://news.17173.com/content/11012025/234324626.shtml"
        target="_blank"
        rel="noopener noreferrer"
      >
        玩法规则 <ExternalLink
          :size="13"
          aria-hidden="true"
        />
      </a>
    </details>

    <div class="guide-layout">
      <ArtifactFilters
        v-model:query="query"
        v-model:series="series"
        v-model:verdict="verdict"
        :tasks="filteredTasks"
        :selected-id="activeTask?.id ?? ''"
        @select="selectedId = $event"
      />
      <ArtifactTaskCard
        v-if="activeTask"
        :key="activeTask.id"
        :task="activeTask"
        :stages="ARTIFACT_WALKTHROUGHS[activeTask.id]"
      />
      <section
        v-else
        class="guide-empty"
        aria-labelledby="artifact-empty-title"
      >
        <h2 id="artifact-empty-title">
          没找到符合条件的任务
        </h2>
        <p>试试神器名称、材料或机关关键词。</p>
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

<style scoped>
@media (min-width: 56.001rem) {
  .artifact-helper :deep(.guide-finder) {
    position: sticky;
    top: 1.5rem;
  }
}
</style>
