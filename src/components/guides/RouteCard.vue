<script setup lang="ts">
import GuideFigures from '@/components/guides/GuideFigures.vue'
import type { AdventureEnding } from '@/types/adventureGuide'
import type { LocalGuideImage } from '@/types/guideImage'

defineProps<{ ending: AdventureEnding; images: readonly LocalGuideImage[] }>()
defineEmits<{ preview: [file: string] }>()
</script>

<template>
  <section
    class="route-card"
    :aria-labelledby="'ending-' + ending.id"
  >
    <h3
      :id="'ending-' + ending.id"
      tabindex="-1"
    >
      {{ ending.title }}
    </h3>
    <div
      v-for="path in ending.paths"
      :key="path.id"
      class="route-card__path"
    >
      <h4 v-if="path.label">
        {{ path.label }}
      </h4>
      <ol>
        <li
          v-for="(step, index) in path.steps"
          :key="index"
        >
          {{ step }}
        </li>
      </ol>
      <p v-if="path.note">
        {{ path.note }}
      </p>
      <GuideFigures
        :figures="path.figures"
        :images="images"
        @preview="$emit('preview', $event)"
      />
    </div>
  </section>
</template>

<style scoped>
.route-card {
  padding-block: 1.5rem;
  border-bottom: 1px solid var(--border);
}

.guide-article .route-card > h3 {
  font-size: 1.25rem;
}

.route-card__path { margin-top: 0.75rem; }
.route-card__path + .route-card__path { margin-top: 1.125rem; }

.route-card__path h4 {
  margin: 0 0 0.375rem;
  color: var(--mint-800);
  font-size: 0.9375rem;
}

.route-card__path ol {
  display: grid;
  gap: 0.25rem;
  margin: 0;
  padding-inline-start: 1.625rem;
  font-size: 0.9375rem;
  line-height: 1.7;
}

.route-card__path li { padding-inline-start: 0.25rem; }
.route-card__path li::marker { color: var(--mint-700); font-variant-numeric: tabular-nums; }
.route-card__path li:last-child { font-weight: 700; }
.route-card__path p { margin: 0.75rem 0 0; color: var(--text-muted); line-height: 1.75; }

</style>
