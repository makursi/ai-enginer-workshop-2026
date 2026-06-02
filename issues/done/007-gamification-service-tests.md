## Parent PRD

`issues/prd.md`

## What to build

为 `gamificationService.ts` 编写 Vitest 单元测试，覆盖核心逻辑。

**测试范围：**
- `awardPoints` — 成功发放积分 / 重复调用去重（返回已有记录）/ sourceType + sourceId 相同不重复插入
- `getTotalXP` — 多条积分记录求和 / 无记录返回 0
- `getLevel` — 所有边界值：0→Seeker, 299→Seeker, 300→Breaker, 999→Breaker, 1000→Conqueror, 2999→Conqueror, 3000→Awakened, 7999→Awakened, 8000→Supreme, 20000→Supreme
- `getUserGamificationProfile` — 返回完整 profile（totalXP, level, rankName, nextLevelXP, xpToNextLevel, icon, color）

**测试原则：**
- 只测试外部行为（输入→输出），不测试实现细节
- 每个测试用例独立，使用内存数据库或 mock
- 测试风格参考项目现有测试

## Acceptance criteria

- [ ] `awardPoints` 测试：成功发放、重复去重、不同 sourceType 可重复
- [ ] `getTotalXP` 测试：多条求和、空记录返回 0
- [ ] `getLevel` 测试：所有等级边界值覆盖
- [ ] `getUserGamificationProfile` 测试：返回完整数据结构
- [ ] 所有测试通过（`npx vitest run`）

## Blocked by

- Blocked by `issues/001-schema-gamification-service.md`

## User stories addressed

- 全部（通过测试保证核心逻辑正确性）
