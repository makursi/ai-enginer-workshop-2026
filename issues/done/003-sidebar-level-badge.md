## Parent PRD

`issues/prd.md`

## What to build

侧边栏顶部用户信息区展示当前等级徽章和 XP 进度条。

**端到端路径：** 学生登录 → 侧边栏 loader 调用 `getUserGamificationProfile(userId)` → 展示等级图标 + 名称 + 当前 XP / 下一级 XP 进度条

**具体改动：**
- 新建 `app/components/gamification/LevelBadge.tsx` — 根据 totalXP 渲染对应等级的颜色 + Lucide 图标 + 名称
- 新建 `app/components/gamification/XpProgressBar.tsx` — 当前 XP / 下一级 XP 的进度条（Tailwind 实现）
- 修改侧边栏 `app/components/sidebar.tsx`（或 `app/routes/layout.app.tsx` 的 loader）— 在用户信息区插入 LevelBadge + XpProgressBar
- 等级视觉配置：

| 等级 | 名称 | 颜色 | Lucide 图标 |
|---|---|---|---|
| 修行者 | Seeker | slate | Circle |
| 破局者 | Breaker | amber | Zap |
| 征服者 | Conqueror | zinc/blue | Sword |
| 觉醒者 | Awakened | yellow | Flame |
| 至尊 | Supreme | purple/violet | Crown |

- **仅对学生角色显示**，教师和管理员不显示

## Acceptance criteria

- [ ] 侧边栏在学生登录后显示等级图标（正确颜色 + 图标）
- [ ] 侧边栏显示等级名称
- [ ] 侧边栏显示 XP 进度条（当前 XP → 下一级 XP）
- [ ] 不同 XP 值对应正确等级（0→Seeker, 300→Breaker, 1000→Conqueror, 3000→Awakened, 8000→Supreme）
- [ ] 教师/管理员侧边栏不显示 gamification 元素
- [ ] TypeScript 类型检查通过

## Blocked by

- Blocked by `issues/001-schema-gamification-service.md`

## User stories addressed

- 2（累计总分可见）
- 3（段位清晰目标）
- 4（看到离下一级还差多少）
- 5（段位视觉区分）
- 11（侧边栏可见）
