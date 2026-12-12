<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { TOOL_CATALOG } from '@/config/toolCatalog'
</script>

<template>
  <div class="page-content home-view">
    <header class="home-view__header">
      <h1>梦幻西游工具箱</h1>
      <p>查攻略、算花费、记师门。</p>
    </header>

    <nav
      class="home-view__tool-list"
      aria-label="工具入口"
    >
      <RouterLink
        v-for="item in TOOL_CATALOG"
        :key="item.routeName"
        class="home-tool"
        :to="{ name: item.routeName }"
      >
        <component
          :is="item.icon"
          :size="21"
          aria-hidden="true"
        />
        <span class="home-tool__content">
          <strong>{{ item.label }}</strong>
          <span>{{ item.description }}</span>
        </span>
        <ArrowRight
          :size="17"
          aria-hidden="true"
        />
      </RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.home-view {
  padding-block: 3.5rem 4rem;
}

.home-view__header {
  margin-bottom: 1.75rem;
}

.home-view__header h1 {
  margin: 0 0 0.625rem;
  font-size: 2.375rem;
  line-height: 1.2;
}

.home-view__header p {
  margin: 0;
  color: var(--text-muted);
}

.home-view__tool-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0 2rem;
  border-top: 1px solid var(--border);
}

.home-tool {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.875rem;
  min-height: 6.25rem;
  padding: 1rem 0.5rem;
  color: var(--mint-800);
  text-decoration: none;
  border-bottom: 1px solid var(--border);
  transition: background-color 160ms ease;
}

.home-tool:hover {
  background: var(--surface-soft);
}

.home-tool__content {
  display: grid;
  gap: 0.25rem;
}

.home-tool__content strong {
  color: var(--text);
  font-size: 1rem;
}

.home-tool__content > span {
  color: var(--text-muted);
  font-size: 0.875rem;
  line-height: 1.65;
}

@container page-content (min-width: 42rem) {
  .home-view__tool-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container page-content (min-width: 66rem) {
  .home-view__tool-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 48rem) {
  .home-view {
    padding-block-start: 2rem;
  }

  .home-view__header h1 {
    font-size: 1.875rem;
  }
}
</style>
