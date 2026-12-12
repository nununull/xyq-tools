<script setup lang="ts">
import { CircleAlert } from 'lucide-vue-next'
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
      <p
        v-if="path.condition"
        class="route-card__condition"
      >
        <strong>达成条件</strong>{{ path.condition }}
      </p>
      <ol>
        <li
          v-for="(step, index) in path.steps"
          :key="index"
        >
          <template v-if="typeof step === 'string'">
            {{ step }}
          </template>
          <span
            v-else
            class="route-card__choice"
          ><strong>关键选择</strong>{{ step.choice }}</span>
        </li>
      </ol>
      <p
        v-if="path.warning"
        class="route-card__warning guide-warning notice--warning"
      >
        <CircleAlert
          :size="17"
          aria-hidden="true"
        />
        <span><strong>注意</strong>{{ path.warning }}</span>
      </p>
      <p
        v-if="path.note"
        class="route-card__note"
      >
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
.route-card__path + .route-card__path {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
}

.route-card__path h4 {
  margin: 0 0 0.375rem;
  color: var(--mint-800);
  font-size: 0.9375rem;
}

.route-card__path ol {
  display: grid;
  gap: 0.25rem;
  max-inline-size: var(--guide-reading-width);
  margin: 0;
  padding-inline-start: 1.625rem;
  font-size: 0.9375rem;
  line-height: 1.7;
}

.route-card__path li { padding-inline-start: 0.25rem; }
.route-card__path li::marker { color: var(--mint-700); font-variant-numeric: tabular-nums; }

.route-card__condition,
.route-card__note,
.route-card__warning {
  max-inline-size: var(--guide-reading-width);
  line-height: 1.7;
}

.route-card__condition {
  margin: 0 0 0.75rem;
  padding: 0.5rem 0.625rem;
  background: var(--surface-soft);
  border-radius: 0.375rem;
}

.route-card__condition strong,
.route-card__choice strong {
  margin-inline-end: 0.5rem;
  font-size: 0.8125rem;
}

.route-card__choice {
  display: inline-block;
  padding: 0.125rem 0.5rem;
  color: var(--mint-800);
  background: var(--mint-100);
  border-radius: 0.375rem;
}

.route-card__note { margin: 0.75rem 0 0; color: var(--text-muted); }
.route-card__warning { margin: 0.75rem 0 0; }

</style>
