## Parent PRD

`issues/prd.md`

## What to build

数据库 Schema 新增 `user_points` 和 `user_streaks` 两张表，并实现 GamificationService 核心函数作为所有后续切片的基础。

**Schema：**
- `user_points` — 积分流水表（id, userId FK, amount, sourceType, sourceId, createdAt）
- `user_streaks` — 连胜状态表（id, userId FK unique, currentStreak, longestStreak, lastActivityDate），Phase 1 仅建表不实现逻辑

**GamificationService 核心函数：**
- `getUserGamificationProfile(userId)` — 返回 totalXP、当前等级、下一级 XP 阈值、下一级名称，供前端组件直接消费
- `getTotalXP(userId)` — SUM(user_points.amount)
- `getLevel(totalXP)` — XP → 等级映射（5 个等级常量配置）
- `awardPoints(userId, amount, sourceType, sourceId)` — 发放积分（含去重检查：同一 userId + sourceType + sourceId 不重复发放）

等级常量配置（定义在 service 内部）：

| 等级 | 名称 | XP 阈值 |
|---|---|---|
| 1 | 修行者 (Seeker) | 0 |
| 2 | 破局者 (Breaker) | 300 |
| 3 | 征服者 (Conqueror) | 1,000 |
| 4 | 觉醒者 (Awakened) | 3,000 |
| 5 | 至尊 (Supreme) | 8,000 |

## Acceptance criteria

- [ ] `app/db/schema.ts` 新增 `userPoints` 和 `userStreaks` 表定义
- [ ] 运行 `drizzle-kit generate` 生成迁移 SQL
- [ ] `app/services/gamificationService.ts` 创建，导出以上 4 个函数
- [ ] `awardPoints` 正确去重：重复调用返回已有记录，不插入新行
- [ ] `getLevel` 边界值正确：0→Seeker, 300→Breaker, 1000→Conqueror, 3000→Awakened, 8000→Supreme
- [ ] TypeScript 类型检查通过

## Blocked by

None - can start immediately

## User stories addressed

- 基础层（支撑 #2 到 #9 所有用户故事）
- 14（等级门槛可调整，在常量中配置）
