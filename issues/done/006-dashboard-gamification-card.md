## Parent PRD

`issues/prd.md`

## What to build

仪表盘顶部新增游戏化摘要卡片，展示完整的等级进度信息。

**端到端路径：** 学生进入仪表盘 → loader 调用 `getUserGamificationProfile(userId)` → 渲染大号等级徽章 + 等级名称 + XP 进度条 + 总 XP

**具体改动：**
- 修改 `app/routes/dashboard.tsx` 的 loader，额外加载 `getUserGamificationProfile(userId)`
- 复用 `LevelBadge` 和 `XpProgressBar` 组件（由 #3 创建）
- 仪表盘顶部新增一张卡片，展示：大号等级图标 + 等级名称、当前 XP / 下一级 XP 进度条、总 XP 数值
- 卡片位置：在"当前课程进度"卡片上方或并排（取决于布局）
- **仅对学生角色显示**

## Acceptance criteria

- [ ] 仪表盘顶部显示等级徽章（大号图标 + 名称）
- [ ] 仪表盘显示 XP 进度条（当前值 / 下一级阈值）
- [ ] 仪表盘显示总 XP 数字
- [ ] 教师/管理员仪表盘不显示该卡片
- [ ] TypeScript 类型检查通过

## Blocked by

- Blocked by `issues/003-sidebar-level-badge.md`

## User stories addressed

- 10（仪表盘第一眼看到段位和进度）
- 4（看到离下一级还差多少）
- 5（段位视觉区分）
