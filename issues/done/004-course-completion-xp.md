## Parent PRD

`issues/prd.md`

## What to build

学生完成一门课程的所有课时后，自动获得 +100 XP 课程完成奖励。

**端到端路径：** 学生完成任意课时 → `markLessonComplete` → 检测课程进度是否达到 100% → 如果是，调用 `awardPoints(userId, 'course_completed', courseId, 100)` → sonner toast 显示 "+100 XP 🎉 课程完成！"

**具体改动：**
- 在 `markLessonComplete` 内部，完成课时后调用 `calculateProgress(userId, courseId)`
- 如果进度首次达到 100%，触发 `awardPoints(userId, 'course_completed', courseId, 100)`
- 同一个 courseId 不重复发放（由 `awardPoints` 去重保证）
- 前端通过 action 返回的 `courseCompleted` 标记显示特殊 toast（区别于普通 +10 XP）

## Acceptance criteria

- [ ] 完成课程最后一节课时，获得 +100 XP
- [ ] 同一门课程不会重复发放课程完成积分
- [ ] 前端显示 "+100 XP" 的 sonner toast（带课程完成提示）
- [ ] 未达 100% 时不触发课程完成逻辑
- [ ] TypeScript 类型检查通过

## Blocked by

- Blocked by `issues/002-lesson-complete-xp-toast.md`

## User stories addressed

- 8（课程完成获得积分奖励）
