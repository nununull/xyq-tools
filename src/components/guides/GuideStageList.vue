<script setup lang="ts">
import { CircleAlert } from 'lucide-vue-next'
import GuideFigures from '@/components/guides/GuideFigures.vue'
import type { DungeonStage } from '@/types/dungeonGuide'
import type { LocalGuideImage } from '@/types/guideImage'

defineProps<{ stages: readonly (DungeonStage & { id: string })[]; images: readonly LocalGuideImage[] }>()
defineEmits<{ preview: [file: string] }>()
</script>

<template>
  <ol
    class="guide-stages"
    aria-label="攻略流程"
  >
    <li
      v-for="(stage, index) in stages"
      :key="stage.id"
    >
      <h3
        :id="stage.id"
        tabindex="-1"
      >
        <span
          class="guide-stage-number"
          aria-hidden="true"
        >{{ String(index + 1).padStart(2, '0') }}</span>
        {{ stage.title }}
      </h3>
      <p
        v-for="(paragraph, paragraphIndex) in stage.detail.split('\n').filter(Boolean)"
        :key="paragraphIndex"
      >
        {{ paragraph }}
      </p>
      <p
        v-if="stage.warning"
        class="guide-warning notice--warning"
      >
        <CircleAlert
          :size="17"
          aria-hidden="true"
        />
        <span><strong>注意</strong>{{ stage.warning }}</span>
      </p>
      <GuideFigures
        :figures="stage.figures"
        :images="images"
        @preview="$emit('preview', $event)"
      />
    </li>
  </ol>
</template>
