# 🎸 Guitar Quest

> **一年的吉他成长计划** — *Every step counts.*

Guitar Quest 是一个面向民谣吉他初学者的 RPG 成长系统。它将一年的练琴旅程游戏化，通过每日任务、技能树、成就系统、Mentor 指导和 Guitar DNA 能力值评估，陪伴用户从 Guitar Beginner 成长为 Fretboard Master。

**定位：** 私人 Mentor + RPG 成长系统  
**目标用户：** 民谣吉他初学者（2–3 级 → 7–8 级）  
**开发方式：** 开源项目，每周迭代，每月大版本升级

---

## 📸 功能预览

| 页面 | 说明 |
|------|------|
| 🏠 **RPG 首页** | 等级徽章、XP 进度条、连续打卡、本周完成率、今日 Quest 入口 |
| ⚔️ **今日 Quest** | 可勾选任务清单，奖励预览，完成动画，Quest 完成后自动结算 XP/等级/技能/日志 |
| 🌳 **技能树** | 6 项技能各带进度条：和弦转换、节奏、弹唱、横按、乐理、耳朵训练 |
| 📝 **练琴日志** | 每日记录（时长、BPM、最难/最好片段、星级评分），支持全部/近一周/近一月筛选 |
| 📈 **成长曲线** | 每周训练时间柱状图、连续打卡天数、总 XP、各项技能成长箭头 |
| 🧙 **Mentor** | 根据总练琴时长自适应的人生建议（4 个阶段：入门/进阶/熟练/突破） |
| 🧬 **Guitar DNA** | 7 维能力雷达：稳定性、节奏感、换和弦、音准、耐力、舞台表现、乐感 |
| 🏆 **收藏系统** | 成就徽章网格，已解锁/未解锁状态，6 枚初始徽章 |

### 核心游戏循环

```
生成 Quest → 逐项完成训练 → Quest Complete → XP 入账
    ↓                                              ↓
技能成长 ← 练琴时长加权分配 ← 日志自动记录   等级升级（满 XP 溢出）
    ↓                                              ↓
Mentor 建议更新 ← 数据分析                      Streak +1
```

---

## 🚀 快速开始

### 环境要求

- **Node.js** ≥ 18
- **npm** ≥ 9

### 安装与运行

```bash
# 克隆仓库
git clone <repo-url>
cd Guitar\ Quest

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

浏览器打开 `http://localhost:5173` 即可使用。

### 可用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动 Vite 开发服务器（支持 HMR） |
| `npm run build` | TypeScript 类型检查 + 生产构建（输出至 `dist/`） |
| `npm run preview` | 本地预览生产构建 |
| `npm run lint` | ESLint 代码检查 |

---

## 🏗️ 技术架构

### 技术栈

| 层次 | 技术 |
|------|------|
| **框架** | React 19 |
| **语言** | TypeScript 6 |
| **构建** | Vite 8 |
| **PWA** | vite-plugin-pwa（Service Worker + Web Manifest） |
| **状态管理** | React Hooks + localStorage |
| **样式** | CSS Custom Properties（CSS 变量驱动的 Design System） |
| **图标** | Emoji（零依赖） |

### 项目结构

```
GuitarQuest/
├── public/                    # 静态资源
├── src/
│   ├── components/            # 通用组件
│   │   └── ProgressBar.tsx    # 动画进度条
│   ├── data/                  # 数据层
│   │   ├── defaults.ts        # 初始值 / 常量 / XP 曲线 / 等级名称
│   │   └── quests.ts          # Quest 生成引擎（主线 / 支线 / Boss）
│   ├── hooks/                 # React Hooks
│   │   ├── useGameData.ts     # 游戏数据 CRUD + localStorage 持久化
│   │   └── useDarkMode.ts     # 深色模式切换 + 系统偏好检测
│   ├── pages/                 # 页面组件（每个 Tab 一个页面）
│   │   ├── Dashboard.tsx      # RPG 首页
│   │   ├── QuestPage.tsx      # 今日 Quest
│   │   ├── SkillTree.tsx      # 技能树
│   │   ├── PracticeLog.tsx    # 练琴日志
│   │   ├── Growth.tsx         # 成长曲线
│   │   ├── Mentor.tsx         # Mentor 建议
│   │   ├── GuitarDNA.tsx      # Guitar DNA 能力面板
│   │   └── Achievements.tsx   # 收藏系统
│   ├── styles/
│   │   └── index.css          # 全局样式 Design System（CSS 变量）
│   ├── types/
│   │   └── index.ts           # TypeScript 类型定义（11 个接口）
│   ├── App.tsx                # 根组件（导航 + 路由）
│   └── main.tsx               # 入口
├── index.html                 # HTML 入口（PWA meta 标签）
├── vite.config.ts             # Vite 配置 + PWA 插件
├── tsconfig.json              # TypeScript 配置
└── package.json
```

### 数据模型

所有游戏状态统一存储在 `AppData` 对象中，通过 `localStorage` 持久化。

```typescript
interface AppData {
  player: PlayerState;         // 玩家等级/XP/Streak
  skills: Skill[];             // 6 项技能进度
  log: PracticeLogEntry[];     // 练琴日志
  currentQuest: Quest | null;  // 当前 Quest
  questHistory: Quest[];       // 历史 Quest
  weeklyStats: WeeklyStats[];  // 周统计
  guitarDNA: GuitarDNA | null; // 能力雷达
  achievements: Achievement[]; // 成就列表
  mentorAdvice: MentorAdvice | null; // Mentor 建议
}
```

---

## 🎮 游戏系统设计

### XP & 等级系统

| 等级 | 称号 | 升级所需 XP |
|------|------|-------------|
| Lv.1 | Guitar Beginner | 500 |
| Lv.2 | Guitar Apprentice | 800 |
| Lv.3 | Chord Warrior | 1,200 |
| Lv.4 | Rhythm Keeper | 1,800 |
| Lv.5 | Stage Ready | 2,500 |
| Lv.6 | Guitar Knight | 3,500 |
| Lv.7 | Fretboard Master | 5,000 |
| Lv.8 | Guitar Legend | 7,000 |

- XP 满后自动升级，溢出 XP 带入下一级
- 每次完成 Quest 获得基础 XP + 天数奖励（`120 + day × 2`）

### Quest 系统

| 类型 | 说明 | XP 奖励 | 状态 |
|------|------|---------|------|
| **主线** | 每日完整训练计划（5 个子任务，约 110 分钟） | 110–130+ | ✅ 已实现 |
| **支线** | 小型挑战（e.g. 连续5次 C→Am 不停拍） | 20–60 | 🔜 Sprint 2 |
| **Boss** | 录歌/完整弹唱挑战 | 200 | 🔜 Sprint 2 |

**智能生成：** Quest 引擎会分析你的技能数据，自动定位最弱技能，并在生成时给出针对性建议（如"横按完成率下降，今日重点训练横按"）。

### 技能树

完成 Quest 时，练琴时长按权重分配给各技能：

| 技能 | 权重 | 
|------|------|
| 和弦转换 | ×0.10 |
| 节奏 | ×0.08 |
| 弹唱 | ×0.06 |
| 横按 | ×0.05 |
| 乐理 | ×0.03 |
| 耳朵训练 | ×0.02 |

### Mentor 系统

根据总练琴时长的 4 阶段自适应建议：

| 阶段 | 时长 | 重点 |
|------|------|------|
| 入门 | 0–1 小时 | 建立每日习惯 |
| 进阶 | 1–5 小时 | C-G-Am-Em 四大和弦 |
| 熟练 | 5–17 小时 | G→Em 不看左手 |
| 突破 | 17h+ | 第一首完整弹唱 |

### Guitar DNA

7 维能力评估体系，每月评估一次，追踪从初级到高级的完整成长轨迹。

---

## 🎨 设计系统

- **颜色变量：** 通过 CSS Custom Properties 统一管理，单行切换深色/浅色
- **深色模式：** 手动切换 + 自动检测系统偏好，偏好持久化到 localStorage
- **响应式：** 移动优先设计，max-width 480px，适配 iPhone/Android
- **动画：** Quest 完成弹窗动画、XP 进度条 shimmer 效果、页面切换 fadeIn
- **零外部 UI 库依赖：** 纯 CSS 实现所有组件

---

## 📱 PWA 支持

- 可通过浏览器"添加到主屏幕"安装为独立应用
- 支持 iOS（Safari）、Android（Chrome）、macOS、Windows
- Service Worker 离线缓存（Workbox）
- 独立窗口模式（`display: standalone`）
- 自定义主题色和启动画面

---

## 🗺️ 开发路线

### ✅ Sprint 1 — v0.1.0（已完成）

- RPG 首页（等级、XP、Streak、完成率）
- 今日 Quest 系统
- 技能树（6 项技能）
- 练琴日志（筛选、评分）
- 成长曲线（周统计柱状图）
- Mentor 建议引擎
- Guitar DNA 面板
- 成就收藏系统
- localStorage 数据持久化
- 深色模式
- PWA 支持
- **代码量：** 1,832 行

### 🔜 Sprint 2 — v0.2.0

- Quest 每日自动刷新
- Side Quest（支线任务）
- Boss Challenge
- 每日随机训练变体
- 周总结 / 月总结
- 技能成长动画
- 日志可编辑（评分、备注）

### 🔜 Sprint 3 — v0.3.0

- 内置节拍器
- BPM 自动升级
- 和弦转换训练器
- 和弦随机生成器
- 横按专项训练

### 🔜 Sprint 4 — v1.0.0

- AI Mentor 集成（上传视频分析）
- 自动生成周报
- 能力值自动评估
- 个性化训练计划

---

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支：`git checkout -b feature/your-feature`
3. 提交更改：`git commit -m 'Add some feature'`
4. 推送到分支：`git push origin feature/your-feature`
5. 提交 Pull Request

### 代码规范

- TypeScript 严格模式
- 组件使用函数式组件 + Hooks
- 样式使用 CSS 变量，避免硬编码颜色
- 新功能需要更新类型定义 (`src/types/index.ts`)

---

## 📄 许可

MIT License

---

> *"Every step counts."*  
> *从按响第一个 F 和弦，到第一首完整弹唱，Guitar Quest 陪你走过每一步。*
