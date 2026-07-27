# 日语3000词 - 游戏化背单词网站

## 项目概览
游戏化日语背单词网站，支持每日学习、闯关测试、城市探险、进度统计等功能。词库包含2999个日语单词，配有例句、变形、惯用搭配等丰富数据。

## 技术栈
- **Framework**: Next.js 16 (App Router)
- **Core**: React 19 + TypeScript 5
- **UI**: shadcn/ui + Tailwind CSS 4
- **存储**: localStorage (客户端)
- **发音**: Web Speech API

## 目录结构
```
src/
├── app/
│   ├── page.tsx              # 首页/仪表板
│   ├── learn/page.tsx        # 学习页面（卡片翻转+例句展示）
│   ├── quiz/page.tsx         # 闯关页面（60关迷你游戏）
│   ├── scenes/page.tsx       # 城市探险页面（地图+景点+NPC对话）
│   ├── stats/page.tsx        # 统计页面（日历热力图+错题本）
│   ├── shop/page.tsx         # 商店页面
│   ├── layout.tsx            # 根布局
│   └── globals.css           # 全局样式（动画+游戏主题）
├── components/
│   ├── layout/
│   │   └── Navigation.tsx    # 底部导航栏
│   └── games/
│       └── MiniGamePlayer.tsx # 10种迷你游戏组件
├── hooks/
│   └── useProgress.ts        # 进度管理 Hook (localStorage)
├── data/
│   ├── words.ts              # 词库入口（合并所有数据）
│   ├── words-data.ts         # 2999个单词基础数据
│   ├── examples.ts           # 2999个单词例句数据
│   ├── conjugations.ts       # 2999个单词变形数据
│   ├── collocations.ts       # 111个高频词惯用搭配
│   ├── city-data.ts          # 15城市基础数据+NPC类型
│   ├── city-extended.ts      # 城市/景点扩展介绍（500-800字）
│   ├── city-photos.ts        # 城市/景点Unsplash照片URL
│   ├── city-npcs.ts          # 45个景点固定NPC分配
│   └── city-dialogues.ts     # 景点对话数据（5-6轮）
└── types/
    └── index.ts              # TypeScript 类型定义
```

## 开发命令
- 安装依赖：`pnpm install`
- 开发模式：`pnpm run dev`
- 构建：`pnpm run build`
- 启动：`pnpm run start`
- 类型检查：`pnpm ts-check`
- Lint：`pnpm lint`

## 设计规范
详见 `DESIGN.md` - "樱花学院"风格：靛蓝渐变主色、樱花粉辅助色、暖白背景、圆角卡片、游戏化动效。

## 核心功能
1. **首页仪表板**：生命值、连续打卡、等级、经验值、学习进度
2. **学习页面**：3D卡片翻转、发音播放、例句展示、变形/惯用搭配、学习完成动画
3. **闯关页面**：60关地图、10种迷你游戏、星级评价
4. **城市探险**：15城市地图、45景点、固定NPC对话（5-6轮）、翻译切换
5. **统计页面**：学习概览、打卡日历热力图、错题本
6. **商店系统**：金币消费、道具购买

## 数据说明
- 词库：2999个日语单词，每个包含日文、假名、罗马字、词性、中文释义、英文释义
- 例句：每个单词配有1条例句（日文+假名+中文翻译）
- 变形：包含ます形、て形、た形、ない形、辞書形、可能形、使役形、受身形、命令形、条件形
- 惯用搭配：111个高频词配有常用搭配短语
- 城市数据：15个日本主要城市，每个城市5个景点，共45个景点
- NPC：每个景点有固定NPC（与场景相关），对话5-6轮，支持翻译切换
