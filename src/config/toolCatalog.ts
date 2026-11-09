import { ArrowLeftRight, ClipboardClock, Drama, Flag, Gem, Leaf, Lightbulb, Map, PawPrint, ScrollText, Swords, Trophy } from 'lucide-vue-next'
import type { Component } from 'vue'

export type ToolRouteName = 'sect-mission' | 'adventure-guides' | 'artifact-helper' | 'currency-converter' | 'synthesis-calculator' | 'growth-calculator' | 'flag-guides' | 'dungeon-guides' | 'tips' | 'achievements' | 'summon-insights' | 'rumeng-guides'

export interface ToolCatalogItem {
  index: string
  routeName: ToolRouteName
  label: string
  description: string
  icon: Component
}

export const TOOL_CATALOG: readonly ToolCatalogItem[] = [
  {
    index: '01',
    routeName: 'sect-mission',
    label: '师门助手',
    description: '多账号计时、高价值提醒和商会检索，一页处理。',
    icon: ClipboardClock,
  },
  {
    index: '02',
    routeName: 'adventure-guides',
    label: '奇遇攻略',
    description: '九色鹿上下路线按结局速查，照着选就行。',
    icon: Map,
  },
  {
    index: '03',
    routeName: 'artifact-helper',
    label: '神器助手',
    description: '起转神器材料和口碑速查，接不接当场判断。',
    icon: ScrollText,
  },
  {
    index: '04',
    routeName: 'currency-converter',
    label: '金价换算',
    description: '人民币与梦幻币互换，扣掉手续费，到手多少一眼看清。',
    icon: ArrowLeftRight,
  },
  {
    index: '05',
    routeName: 'synthesis-calculator',
    label: '合成计算',
    description: '宝石、五色灵尘、星辉石，单颗合成与连续打段算清楚。',
    icon: Gem,
  },
  {
    index: '06',
    routeName: 'growth-calculator',
    label: '养成计算',
    description: '修炼、技能、等级与进阶，一张预算算清单开和五开的养成花费。',
    icon: Leaf,
  },
  {
    index: '07',
    routeName: 'flag-guides',
    label: '一步棋',
    description: '按活动看定旗图、查插旗坐标，照着学会怎么定旗。',
    icon: Flag,
  },
  {
    index: '08',
    routeName: 'dungeon-guides',
    label: '副本攻略',
    description: '按副本查准备、流程和关键机制，开刷之前先看避坑。',
    icon: Swords,
  },
  {
    index: '09',
    routeName: 'tips',
    label: '小技巧',
    description: '常用操作和快捷入口，遇到问题直接查做法。',
    icon: Lightbulb,
  },
  {
    index: '10',
    routeName: 'achievements',
    label: '成就',
    description: '查达成条件、具体做法和易漏细节，顺手完成实用成就。',
    icon: Trophy,
  },
  {
    index: '11',
    routeName: 'summon-insights',
    label: '召唤兽心得',
    description: '山河社稷图双卷速查，查见闻条件、心得效果和解锁要求。',
    icon: PawPrint,
  },
  {
    index: '12',
    routeName: 'rumeng-guides',
    label: '如梦奇谭',
    description: '看戏流程、谜题与战斗速查，净化和终章前置一起查清。',
    icon: Drama,
  },
]
