import { createRouter, createWebHashHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHashHistory(),
  /** 页面切换回到顶部，浏览器前进或后退时恢复原阅读位置。 */
  scrollBehavior(to, from, savedPosition) {
    return savedPosition ?? (to.path !== from.path ? { top: 0 } : undefined)
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/sect-mission',
      name: 'sect-mission',
      component: () => import('@/views/SectMissionView.vue'),
    },
    {
      path: '/adventure-guides',
      name: 'adventure-guides',
      component: () => import('@/views/AdventureGuidesView.vue'),
    },
    {
      path: '/artifact-helper',
      name: 'artifact-helper',
      component: () => import('@/views/ArtifactHelperView.vue'),
    },
    {
      path: '/currency-converter',
      name: 'currency-converter',
      component: () => import('@/views/CurrencyConverterView.vue'),
    },
    {
      path: '/synthesis-calculator',
      name: 'synthesis-calculator',
      component: () => import('@/views/SynthesisCalculatorView.vue'),
    },
    {
      path: '/growth-calculator',
      name: 'growth-calculator',
      component: () => import('@/views/GrowthCalculatorView.vue'),
    },
    {
      path: '/flag-guides',
      name: 'flag-guides',
      component: () => import('@/views/FlagGuidesView.vue'),
    },
    {
      path: '/dungeon-guides',
      name: 'dungeon-guides',
      component: () => import('@/views/DungeonGuidesView.vue'),
    },
    {
      path: '/rumeng-guides',
      name: 'rumeng-guides',
      component: () => import('@/views/RumengGuidesView.vue'),
    },
    {
      path: '/tips',
      name: 'tips',
      component: () => import('@/views/KnowledgeGuidesView.vue'),
      props: { section: 'tips' },
    },
    {
      path: '/achievements',
      name: 'achievements',
      component: () => import('@/views/KnowledgeGuidesView.vue'),
      props: { section: 'achievements' },
    },
    {
      path: '/summon-insights',
      name: 'summon-insights',
      component: () => import('@/views/KnowledgeGuidesView.vue'),
      props: { section: 'summon-insights' },
    },
  ],
})
