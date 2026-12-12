import type { AdventureGuide } from '@/types/adventureGuide'

export const ADVENTURE_GUIDES = [
  {
    id: 'nine-colored-deer-upper',
    title: '九色鹿·上',
    summary: '从涅槃圣莲进入壁画。河边如何对待调达，会决定后面进皇宫时能走哪条路。',
    introduction: [
      {
        title: '领任务，进入壁画',
        detail: '满 50 级，五人组队并学习奇遇技能，到无名佛窟（14,25）找涅槃圣莲。进入后拿到布帛，跟完对话再点墙上的壁画开战。先处理大唐门派的犀牛将军，再清其他小怪。',
        figures: {
          'originals/e42402edc71d3c0af95d.jpg': '进入九色鹿·上的布帛任务界面',
          'originals/f420855716127029fa82.jpg': '佛窟壁画的第一场战斗',
        },
      },
      {
        title: '森林与河边，先确认目标结局',
        detail: '壁画战后进森林，找九色鹿并把布帛交给它。具体选项顺序见下方各结局。',
        warning: '河边选项会改变后续路线。想走救调达后揭榜或不揭榜的路线，要继续说服；想走潜入皇宫的路线，要阻止九色鹿救人。',
        figures: {
          'originals/952dddfffe504bb7e4f2.jpg': '森林初遇九色鹿的两种选项',
          'originals/83f02214e2c78c7dff58.jpg': '河边选择一起救人后的剧情节点',
        },
      },
      {
        title: '去皇宫前的两个小游戏',
        detail: '拿到密信时右键打开，先找到「至皇宫」，再围绕提示找出能组成成语的字。拿到追踪蝶时沿地面指向找位置，到点后再使用，连找三处即可。',
        figures: {
          'originals/8af52688777eabb6937f.jpg': '密信找字界面',
          'originals/f6e623070d3c983e682c.jpg': '追踪蝶提示方向的实景',
        },
      },
    ],
    sourceUrls: ['https://ol.3dmgame.com/gl/352241.html'],
    endings: [
      {
        id: 'beauty-or-demon',
        title: '妖女？佳人？',
        paths: [{
          id: 'default',
          steps: ['离开河边', '一起救人', '离开森林，寻找妖魔的轨迹', '杀死调达', '离开森林，前往皇宫', { choice: '立刻擒住女子' }],
          note: '揭榜后找王妃。低抗队可先打阴阳伞和盘丝主怪。打完跟国王对话领取结局。',
          warning: '擒住王妃后立即开战。',
          figures: {
            'originals/95d846326f2df7029a60.jpg': '王妃处决定擒住或调查',
            'originals/3bd8ef5ed2a766ff6610.jpg': '擒住王妃后触发的战斗',
          },
        }],
      },
      {
        id: 'slay-the-demon',
        title: '斩妖除魔',
        paths: [{
          id: 'default',
          steps: ['离开河边', '一起救人', '离开森林，寻找妖魔的轨迹', '杀死调达', '离开森林，前往皇宫', { choice: '暗中调查' }],
          note: '暗中调查后依次找卫兵和侍女，再由卫兵进后花园。先打魔气源头，再点三处魔草。把封印魔草和护身符交国王，完成最后一战。',
          figures: {
            'originals/386dcf298986383631ea.jpg': '后花园的魔草与魔气源头',
            'originals/1d718b9d4866cd843ad1.jpg': '交还道具后的国王战斗',
          },
        }],
      },
      {
        id: 'rage-to-the-crown',
        title: '怒发冲冠',
        paths: [{
          id: 'default',
          steps: ['告知有危险', { choice: '阻止九色鹿救人' }, '离开森林，前往皇宫', { choice: '刺杀妖魔女子' }],
          note: '点城中的老人和卫兵，潜入皇宫。战斗胜利后找国王收尾。',
          warning: '选择刺杀后会开战。',
          figures: {
            'originals/63308f701c2561cdd26e.jpg': '潜入皇宫后刺杀与和平解决的分支',
            'originals/5b6e79190dcda5f3eeb3.jpg': '选择刺杀后触发的战斗',
          },
        }],
      },
      {
        id: 'deer-in-danger',
        title: '神鹿有难',
        paths: [{
          id: 'default',
          steps: ['离开河边', { choice: '阻止九色鹿救人' }, '离开森林，前往皇宫', { choice: '和平解决' }],
          note: '潜入皇宫后对王妃选和平解决，跟完后续对话即可拿到结局。',
          figures: {
            'originals/dd83d0df3599758ddc2b.jpg': '选择和平解决后的剧情',
          },
        }],
      },
      {
        id: 'wicked-heart',
        title: '人心不古',
        paths: [{
          id: 'default',
          steps: ['告知有危险', '一起救人', { choice: '继续说服' }, '离开森林，前往皇宫', { choice: '调达会揭榜' }],
          note: '到都城先点皇榜再找调达，选择他会揭榜。与调达一战结束后点卫兵结算。',
          figures: {
            'originals/c344cda813702bb0ca4c.jpg': '调达面前的皇榜选项',
            'originals/36e9b3fd90873758d456.jpg': '调达揭榜分支的战斗',
          },
        }],
      },
      {
        id: 'demon-revealed',
        title: '魔源现身',
        paths: [{
          id: 'default',
          steps: ['离开河边', '一起救人', { choice: '继续说服' }, '离开森林，前往皇宫', { choice: '调达不会揭榜' }],
          note: '战后找卫兵，从神秘洞口进后花园，处理魔气和三处魔草，把任务道具带回皇宫。',
          warning: '选择不揭榜后仍要打调达。',
          figures: {
            'originals/98c7ff817b7c8de014ef.jpg': '调达不揭榜分支的战斗',
            'originals/f9086f159481052de3d5.jpg': '从神秘洞口进入后花园',
          },
        }],
      },
    ],
  },
  {
    id: 'nine-colored-deer-lower',
    title: '九色鹿·下',
    summary: '用队长已完成的上篇结局开本，沿主线房间推进。三类分岔分别取决于救不救调达、接不接鹿角，以及如何对待王妃。',
    introduction: [
      {
        title: '领任务，认清主线房间',
        detail: '满 50 级、五人均学了奇遇技能，由做过对应上篇结局的队长找无名佛窟（14,25）的涅槃圣莲。下篇限时 120 分钟。队伍进场在图上标记的入口房间，去下一个主线房间前先看路线图。',
        figures: {
          'originals/7ee51cd32b51e2bacd01.jpg': '涅槃圣莲的下篇领取界面',
          'originals/9d59f9736d024117032a.jpg': '下篇迷宫主线房间与支线门的连通图',
        },
      },
      {
        title: '沿路支线 · 画卷和莲灯',
        detail: '要做山水画卷就先沿主线和附房找三个残卷，再打奇怪的石头取得最后一份，右键合卷进入战斗。第三个主线房间附近可做五行封魔阵，把五个莲灯分别调成不同属性。',
        figures: {
          'originals/4cb193085e55603df8d9.jpg': '奇怪的石头战斗，胜利取得第四份残卷',
          'originals/af7ed64fd336228a38fc.jpg': '五行封魔阵的五色莲灯',
        },
      },
      {
        title: '沿路支线 · 将士与千面妖',
        detail: '进附房按受伤将士的要求打水、找药或唤醒。若拿到照妖镜，遇千面妖时可直接开战；没有照妖镜就预留一份三药。要做这一支线先查背包再去找它。',
        figures: {
          'originals/af46dda957768eed3608.jpg': '受伤将士的任务提示',
          'originals/654bcc82544ef7b4632c.jpg': '千面妖支线入口',
        },
      },
    ],
    sourceUrls: [
      'http://xyq.17173.com/content/12162019/111410854.shtml',
      'https://ol.3dmgame.com/gl/99374.html',
      'https://www.163.com/dy/article/FJ2I5E0B0526GONF.html',
    ],
    endings: [
      {
        id: 'happy-reunion',
        title: '花好月圆',
        paths: [{
          id: 'lost-way-home',
          label: '迷途归路',
          condition: '九色鹿·上完成「神鹿有难」或「怒发冲冠」',
          steps: ['找到调达', { choice: '选择「救调达」' }],
          note: '先在第一个主线房间看死去的士兵，再触发调达战。第三个房间与九色鹿交谈，第四个房间打王妃，可先点掉利刃、封诡法。',
          figures: {
            'originals/94ad3723c0c5e77ce64a.jpg': '迷途归路中的调达战',
            'originals/283b3b9bc856bc31a5a6.jpg': '花好月圆路线的王妃战',
          },
        }],
      },
      {
        id: 'dream-of-nanke',
        title: '南柯一梦',
        paths: [
          {
            id: 'deer-entrustment',
            label: '神鹿之托',
            condition: '九色鹿·上完成「妖女？佳人？」或「斩妖除魔」',
            steps: ['找到九色鹿', { choice: '选择「收下九色鹿的角」' }],
            note: '第三个房间找九色鹿并收下鹿角，再到第四个房间挑战王妃。输出不足的队伍可先集火主怪。',
            figures: {
              'originals/ed72432f8b398d7900e1.jpg': '第三个房间的鹿角选项',
              'originals/563d05079519e5c045c5.jpg': '神鹿之托分支的王妃战',
            },
          },
          {
            id: 'mutual-destruction-with-horn',
            label: '同类相残·持有鹿角',
            condition: '九色鹿·上完成「神鹿有难」或「怒发冲冠」',
            steps: ['找到调达', { choice: '选择「不救调达」' }, '持有九色鹿的角'],
            note: '选择不救后要完成调达战，再到第三个主线房间找九色鹿。按持有鹿角的路线走，最后到第四个主线房间收尾。',
            figures: {
              'originals/5663db2a507d8144d3c2.jpg': '同类相残分支触发的调达战',
            },
          },
        ],
      },
      {
        id: 'deer-sacrifice',
        title: '灵鹿献身',
        paths: [
          {
            id: 'stubborn-path',
            label: '执迷不返',
            condition: '九色鹿·上完成「人心不古」',
            steps: ['找到国王和调达', '任意选择一个对话选项'],
            note: '在第二个房间找国王和调达开战。到第三个房间找九色鹿，第四个房间连续处理王妃，最后找国王结算。',
            warning: '低防单位注意开场横扫。',
            figures: {
              'originals/f5b04909c30aa5cc453f.jpg': '执迷不返分支的国王战',
              'originals/8f28d24131420afc562b.jpg': '灵鹿献身路线的后续王妃战',
            },
          },
          {
            id: 'lone-army',
            label: '孤军深入',
            condition: '九色鹿·上完成「妖女？佳人？」或「斩妖除魔」',
            steps: ['找到九色鹿', { choice: '选择「不收九色鹿的角」' }],
            note: '拒收后到第四个房间找王妃，打完第一场继续点王妃开第二场。第二场可先封莽力，再集火主怪。',
            figures: {
              'originals/45057f37ccec0db32f0d.jpg': '孤军深入路线的王妃战',
            },
          },
          {
            id: 'mutual-destruction-without-horn',
            label: '同类相残·没有鹿角',
            condition: '九色鹿·上完成「神鹿有难」或「怒发冲冠」',
            steps: ['找到调达', { choice: '选择「不救调达」' }, '没有九色鹿的角'],
            note: '不救调达后在第三个房间找九色鹿，确认背包没有鹿角，再推进最后一个房间的剧情。',
            figures: {
              'originals/5663db2a507d8144d3c2.jpg': '先完成同类相残的调达战',
            },
          },
        ],
      },
      {
        id: 'flowers-fall',
        title: '花落人亡',
        paths: [{
          id: 'fated-beauty',
          label: '红颜薄命',
          condition: '九色鹿·上完成「魔源现身」',
          steps: ['找到神志不清的王妃', { choice: '选择「阻止王妃」' }],
          note: '第三个房间先看九色鹿剧情，第四个房间选择阻止王妃。当场打完第一场后再点妖魔，低抗队可封急先锋、集中打主怪。',
          figures: {
            'originals/1cc22ec617fee8530f5c.jpg': '阻止王妃后的第一场战斗',
            'originals/3becead2d5ef2329d0d5.jpg': '花落人亡分支的妖魔战',
          },
        }],
      },
      {
        id: 'parting-in-love',
        title: '爱别离',
        paths: [{
          id: 'courageous-red-lips',
          label: '义胆红唇',
          condition: '九色鹿·上完成「魔源现身」',
          steps: ['找到神志不清的王妃', { choice: '选择「唤醒王妃」' }],
          note: '战后再点妖魔，先限制牛头马面，再集火主怪。',
          warning: '唤醒王妃后的第一场战斗，先清光小怪，让主怪走完剧情。',
          figures: {
            'originals/d5929f0f8fcef58a7943.jpg': '义胆红唇分支的首场战斗',
            'originals/c9da5a9ebf0086ba4578.jpg': '爱别离分支最后一战',
          },
        }],
      },
    ],
  },
] as const satisfies readonly AdventureGuide[]
