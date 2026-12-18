<script setup lang="ts">
import { ExternalLink } from 'lucide-vue-next'

defineProps<{ href: string }>()
</script>

<template>
  <div class="guide-original">
    <a
      class="guide-original__link"
      :href="href"
      target="_blank"
      rel="noopener noreferrer"
    >
      看小金金完整攻略
      <ExternalLink
        :size="16"
        aria-hidden="true"
      />
    </a>
    <span class="guide-original__source">网易大神 · 叫我小金金吧</span>
  </div>
</template>

<style scoped>
.guide-original {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.875rem;
  margin-block-start: 1rem;
}

.guide-original__link {
  display: inline-flex;
  min-block-size: 2.75rem;
  align-items: center;
  gap: 0.5rem;
  padding-inline: 0.875rem;
  border: 1px solid var(--mint-300);
  border-radius: 0.5rem;
  background: var(--mint-100);
  color: var(--mint-800);
  font-size: 0.875rem;
  font-weight: 650;
  text-decoration: none;
}

.guide-original__link:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.guide-original__source {
  color: var(--text-muted);
  font-size: 0.8125rem;
}
</style>
