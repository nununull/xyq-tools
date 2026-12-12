<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import type { ArtifactSeries, ArtifactTask, ArtifactVerdict } from '@/types/artifactGuide'

defineProps<{ tasks: readonly ArtifactTask[]; selectedId: string }>()
defineEmits<{ select: [id: string] }>()

const query = defineModel<string>('query', { required: true })
const series = defineModel<'all' | ArtifactSeries>('series', { required: true })
const verdict = defineModel<'all' | ArtifactVerdict>('verdict', { required: true })
</script>

<template>
  <section
    class="guide-finder"
    aria-labelledby="artifact-finder-title"
  >
    <h2 id="artifact-finder-title">
      任务目录
    </h2>
    <label class="guide-search">
      <Search
        :size="16"
        aria-hidden="true"
      />
      <input
        v-model="query"
        type="search"
        aria-label="搜索神器、材料或流程"
        placeholder="搜神器、材料或流程"
      >
    </label>
    <div class="artifact-filters">
      <label class="guide-select">
        <span>系列</span>
        <select v-model="series">
          <option value="all">全部</option>
          <option value="start">神器·起</option>
          <option value="turn">神器·转</option>
        </select>
      </label>
      <label class="guide-select">
        <span>口碑</span>
        <select v-model="verdict">
          <option value="all">全部</option>
          <option value="recommended">建议接</option>
          <option value="conditional">看条件</option>
          <option value="skip">建议跳过</option>
        </select>
      </label>
      <label
        v-if="tasks.length"
        class="guide-select artifact-task-picker"
      >
        <span>任务</span>
        <select
          :value="selectedId"
          @change="$emit('select', ($event.target as HTMLSelectElement).value)"
        >
          <option
            v-for="task in tasks"
            :key="task.id"
            :value="task.id"
          >{{ task.name }}</option>
        </select>
      </label>
    </div>
    <p
      class="guide-result"
      role="status"
    >
      找到 {{ tasks.length }} 个神器任务
    </p>
  </section>
</template>

<style scoped>
.artifact-filters { display: grid; gap: 0.625rem; }

@container page-content (width < 48rem) {
  .artifact-filters {
    grid-column: 1 / -1;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.625rem 0.875rem;
  }

  .artifact-task-picker { grid-column: 1 / -1; }
}
</style>
