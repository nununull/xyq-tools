<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronDown, CircleAlert, ExternalLink, Search, ShieldCheck } from 'lucide-vue-next'
import GuideContents from '@/components/guides/GuideContents.vue'
import GuideImageGallery from '@/components/guides/GuideImageGallery.vue'
import GuideOriginalLink from '@/components/guides/GuideOriginalLink.vue'
import GuideStageList from '@/components/guides/GuideStageList.vue'
import { DUNGEON_CATEGORIES, DUNGEON_GUIDE_EDITION, DUNGEON_GUIDES } from '@/data/dungeonGuides'
import { getDashiArticleUrl, TWELVE_HOUR_ARTICLES, XIAOJINJIN_DUNGEON_ARTICLES } from '@/data/xiaojinjinGuides'
import type { DungeonCategory } from '@/types/dungeonGuide'
import '@/styles/guide-article.css'
import '@/styles/dungeon-guides.css'

const query = ref('')
const category = ref<'all' | DungeonCategory>('all')
const destinyOnly = ref(false)
const selectedId = ref(DUNGEON_GUIDES[0]?.id ?? '')
const categoryOptions = [{ id: 'all', label: '全部' }, ...Object.entries(DUNGEON_CATEGORIES).map(([id, label]) => ({ id, label }))]
const hourKeywords = TWELVE_HOUR_ARTICLES.flatMap(({ hour, treasure }) => [hour, treasure])

/** 搜索同时匹配副本名称、流程、机制、图注和寻宝支线。 */
const filteredGuides = computed(() => {
  const keyword = query.value.trim().toLocaleLowerCase('zh-CN')
  return DUNGEON_GUIDES.filter((guide) =>
    (category.value === 'all' || guide.category === category.value)
    && (!destinyOnly.value || guide.destiny)
    && [guide.title, guide.summary, guide.entrance, ...guide.preparation, ...guide.cautions,
      ...guide.stages.flatMap((stage) => [stage.title, stage.detail, stage.warning, ...Object.values(stage.figures ?? {})]),
      ...(guide.id === 'twelve-hours' ? hourKeywords : []),
    ].join(' ').toLocaleLowerCase('zh-CN').includes(keyword),
  )
})

/** 被筛掉的选项暂时回退到首个匹配副本，无结果时清空文章。 */
const activeGuide = computed(() => filteredGuides.value.find(({ id }) => id === selectedId.value) ?? filteredGuides.value[0] ?? null)

/** 原帖随当前篇目更新，作者目录中缺少对应文章时只展示本站资料。 */
const originalUrl = computed(() => {
  const articleId = activeGuide.value && XIAOJINJIN_DUNGEON_ARTICLES[activeGuide.value.id]
  return articleId ? getDashiArticleUrl(articleId) : null
})

/** 篇内目录与流程共用同一组锚点。 */
const articleStages = computed(() => {
  const guide = activeGuide.value
  return guide?.stages.map((stage, index) => ({ ...stage, id: guide.id + '-stage-' + (index + 1) })) ?? []
})

/** 清空搜索和分类条件，回到默认副本。 */
function resetFilters(): void {
  query.value = ''
  category.value = 'all'
  destinyOnly.value = false
  selectedId.value = DUNGEON_GUIDES[0]?.id ?? ''
}
</script>

<template>
  <div class="page-content guide-page dungeon-guides-view">
    <header class="guide-header">
      <h1>副本攻略</h1>
      <p>查副本入口、通关流程和关键战斗。</p>
    </header>

    <details class="guide-rules">
      <summary>
        <ShieldCheck
          :size="18"
          aria-hidden="true"
        />
        <span>历史天命轮换</span>
        <ChevronDown
          :size="16"
          aria-hidden="true"
        />
      </summary>
      <p>资料整理于 {{ DUNGEON_GUIDE_EDITION.verifiedAt }}，该期轮换截止于 {{ DUNGEON_GUIDE_EDITION.endsAt }}。</p>
      <p>{{ DUNGEON_GUIDE_EDITION.note }}</p>
      <p>当前名单以游戏内副本界面为准。</p>
      <a
        v-for="source in DUNGEON_GUIDE_EDITION.sources"
        :key="source.url"
        :href="source.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ source.label }} <ExternalLink
          :size="13"
          aria-hidden="true"
        />
      </a>
    </details>

    <div class="guide-layout">
      <section
        class="guide-finder"
        aria-labelledby="dungeon-finder-heading"
      >
        <h2 id="dungeon-finder-heading">
          副本目录
        </h2>
        <label class="guide-search">
          <Search
            :size="16"
            aria-hidden="true"
          />
          <input
            v-model="query"
            type="search"
            aria-label="搜索副本名称或机制"
            placeholder="搜副本、材料或机制"
          >
        </label>
        <div class="dungeon-filters">
          <label class="guide-select">
            <span>分类</span>
            <select v-model="category">
              <option
                v-for="item in categoryOptions"
                :key="item.id"
                :value="item.id"
              >{{ item.label }}</option>
            </select>
          </label>
          <label
            v-if="activeGuide"
            class="guide-select"
          >
            <span>副本</span>
            <select
              :value="activeGuide.id"
              @change="selectedId = ($event.target as HTMLSelectElement).value"
            >
              <option
                v-for="guide in filteredGuides"
                :key="guide.id"
                :value="guide.id"
              >{{ guide.title }}</option>
            </select>
          </label>
        </div>
        <label class="dungeon-destiny-filter">
          <input
            v-model="destinyOnly"
            type="checkbox"
          >
          只看历史天命名单
        </label>
        <p
          class="guide-result"
          role="status"
        >
          找到 {{ filteredGuides.length }} 个副本
        </p>
      </section>

      <article
        v-if="activeGuide"
        :key="activeGuide.id"
        class="guide-article"
        aria-labelledby="dungeon-article-title"
      >
        <header class="guide-article-header">
          <h2 id="dungeon-article-title">
            {{ activeGuide.title }}
          </h2>
          <span>{{ DUNGEON_CATEGORIES[activeGuide.category] }}副本</span>
          <p>{{ activeGuide.summary }}</p>
          <p
            v-if="activeGuide.availability"
            class="dungeon-availability"
          >
            <CircleAlert
              :size="17"
              aria-hidden="true"
            /> {{ activeGuide.availability }}
          </p>
          <GuideOriginalLink
            v-if="originalUrl"
            :href="originalUrl"
          />
        </header>

        <details
          v-if="activeGuide.id === 'twelve-hours'"
          class="guide-rules dungeon-hour-guides"
        >
          <summary>
            <span>按时辰看小金金攻略</span>
            <ChevronDown
              :size="16"
              aria-hidden="true"
            />
          </summary>
          <ul>
            <li
              v-for="{ hour, treasure, articleId } in TWELVE_HOUR_ARTICLES"
              :key="articleId"
            >
              <a
                :href="getDashiArticleUrl(articleId)"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ hour }} · {{ treasure }} <ExternalLink
                  :size="13"
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>
        </details>

        <dl class="dungeon-facts">
          <div><dt>参与等级</dt><dd>≥ {{ activeGuide.minimumLevel }} 级</dd></div>
          <div><dt>队伍人数</dt><dd>{{ activeGuide.team }}</dd></div>
          <div><dt>副本入口</dt><dd>{{ activeGuide.entrance }}</dd></div>
        </dl>
        <section
          class="guide-preparation"
          aria-labelledby="dungeon-preparation-heading"
        >
          <h3 id="dungeon-preparation-heading">
            开刷前准备
          </h3>
          <ul>
            <li
              v-for="item in activeGuide.preparation"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>
        </section>

        <GuideContents
          :groups="[{ entries: articleStages }]"
          label="通关流程"
        />
        <GuideImageGallery
          scope="dungeons"
          :guide-id="activeGuide.id"
          :title="activeGuide.title"
          :gallery-label="originalUrl ? '小金金攻略配图' : '副本配图'"
        >
          <template #article="{ images, openPreview }">
            <GuideStageList
              :stages="articleStages"
              :images="images"
              @preview="openPreview"
            />
          </template>
        </GuideImageGallery>

        <section
          class="guide-cautions notice--warning"
          aria-labelledby="dungeon-cautions-heading"
        >
          <h3 id="dungeon-cautions-heading">
            通关提醒
          </h3>
          <ul>
            <li
              v-for="item in activeGuide.cautions"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>
        </section>
        <footer
          class="guide-source"
          aria-label="资料来源"
        >
          <a
            v-for="source in activeGuide.sources"
            :key="source.url"
            :href="source.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ source.label }} <ExternalLink
              :size="13"
              aria-hidden="true"
            />
          </a>
        </footer>
      </article>
      <section
        v-else
        class="guide-empty"
        aria-labelledby="dungeon-empty-title"
      >
        <h2 id="dungeon-empty-title">
          没找到符合条件的副本
        </h2>
        <p>试试完整名称、机制关键词，或清空筛选。</p>
        <button
          type="button"
          @click="resetFilters"
        >
          清空筛选
        </button>
      </section>
    </div>
  </div>
</template>
