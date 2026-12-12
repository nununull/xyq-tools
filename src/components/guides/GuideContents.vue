<script setup lang="ts">
/* global document */
import { ArrowDown } from 'lucide-vue-next'

interface ContentsGroup {
  label?: string
  entries: readonly { id: string; title: string }[]
  unordered?: boolean
}

defineProps<{ groups: readonly ContentsGroup[]; label?: string }>()

/** 跳到目标小节并更新焦点，保留当前哈希路由。 */
function goToSection(id: string): void {
  const heading = document.getElementById(id)
  heading?.focus({ preventScroll: true })
  heading?.scrollIntoView({ block: 'start' })
}
</script>

<template>
  <nav
    class="guide-toc"
    :aria-label="label ?? '本篇目录'"
  >
    <h3>{{ label ?? '本篇目录' }}</h3>
    <div
      class="guide-toc__groups"
      :class="{ 'guide-toc__groups--split': groups.length > 1 }"
    >
      <div
        v-for="group in groups"
        :key="group.label ?? 'steps'"
        class="guide-toc__group"
      >
        <h4 v-if="group.label">
          {{ group.label }}
        </h4>
        <component
          :is="group.unordered ? 'ul' : 'ol'"
          :class="{ 'guide-toc__endings': group.unordered }"
        >
          <li
            v-for="entry in group.entries"
            :key="entry.id"
          >
            <button
              type="button"
              @click="goToSection(entry.id)"
            >
              <span>{{ entry.title }}</span>
              <ArrowDown
                :size="14"
                aria-hidden="true"
              />
            </button>
          </li>
        </component>
      </div>
    </div>
  </nav>
</template>
