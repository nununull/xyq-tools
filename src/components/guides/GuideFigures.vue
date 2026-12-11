<script setup lang="ts">
import { computed } from 'vue'
import { Expand } from 'lucide-vue-next'
import type { GuideFigures, LocalGuideImage } from '@/types/guideImage'

const props = defineProps<{ figures?: GuideFigures; images: readonly LocalGuideImage[] }>()
defineEmits<{ preview: [file: string] }>()

/** 归档只负责图片地址与尺寸，正文负责选图顺序与图注。 */
const entries = computed(() => Object.entries(props.figures ?? {}).flatMap(([file, caption]) => {
  const image = props.images.find((asset) => asset.file === file)
  return image ? [{ image, caption }] : []
}))
</script>

<template>
  <figure
    v-for="{ image, caption } in entries"
    :key="image.file"
    class="guide-figure"
  >
    <button
      type="button"
      :aria-label="'放大查看：' + caption"
      @click="$emit('preview', image.file)"
    >
      <img
        :src="image.src"
        :alt="caption"
        :width="image.width"
        :height="image.height"
        loading="lazy"
        decoding="async"
      >
      <span class="guide-expand"><Expand
        :size="15"
        aria-hidden="true"
      /></span>
    </button>
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>
