## Parent PRD

`issues/prd.md`

## What to build

学生提交测验后，根据成绩获得积分并在测验结果页看到反馈。

**端到端路径：** 学生提交测验 → `computeResult` 执行 → 判断首次通过（+25 XP）或提分重考（+10 XP）→ `awardPoints` → 测验结果页渲染 XP 获取提示

**两种积分场景：**
- **首次通过**（`quiz_passed`）：学生在该 quiz 的 `quiz_attempts` 中首次 `passed=true`，发放 +25 XP
- **提分重考**（`quiz_improved`）：学生之前已通过，本次得分比历史最高分更高，发放 +10 XP

**具体改动：**
- `quizScoringService.computeResult` 完成后调用 `awardPoints`
- 判断逻辑：查 `getBestAttempt(userId, quizId)` → 如果没有 passed 记录且本次 passed，触发 `quiz_passed`；如果之前有 passed 记录且本次 score > 之前最佳 score，触发 `quiz_improved`
- 测验结果页（当前已有 Trophy 图标区域）旁边展示 "+25 XP" 或 "+10 XP"

## Acceptance criteria

- [ ] 学生首次通过测验自动获得 +25 XP，结果页显示 "+25 XP"
- [ ] 学生重考且分数提升，获得 +10 XP，结果页显示 "+10 XP"
- [ ] 相同 quiz 不会重复发放 `quiz_passed` 积分
- [ ] 提分重考只有分数高于历史最佳时才发放 `quiz_improved` 积分
- [ ] 未通过测验不发积分
- [ ] TypeScript 类型检查通过

## Blocked by

- Blocked by `issues/001-schema-gamification-service.md`

## User stories addressed

- 6（首次通过测验获得积分）
- 7（提分重考获得积分）
