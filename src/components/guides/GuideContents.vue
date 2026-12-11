<script setup lang="ts">
/* global document */
import { ArrowDown } from 'lucide-vue-next'

defineProps<{ entries: readonly { id: string; title: string }[]; label?: string }>()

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
    <ol>
      <li
        v-for="entry in entries"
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
    </ol>
  </nav>
</template>
