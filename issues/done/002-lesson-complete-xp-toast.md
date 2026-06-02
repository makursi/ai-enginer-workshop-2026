## Parent PRD

`issues/prd.md`

## What to build

学生完成一节课后，自动获得 +10 XP 并在页面上看到积分反馈。

**端到端路径：** 学生点击"Mark as Complete" → `markLessonComplete` 执行 → hook 调用 `awardPoints(userId, 'lesson_completed', lessonId, 10)` → sonner toast 弹出 "+10 XP"

**具体改动：**
- `progressService.markLessonComplete` 完成后调用 `awardPoints`（仅在 status 从非 completed 变为 completed 时触发）
- 课时页面路由（`courses.$slug.lessons.$lessonId.tsx`）在 action 返回数据中加入 `xpAwarded` 标记
- 前端收到 `xpAwarded` 后调用 `sonner.success("+10 XP")`
- toast 使用 sonner（项目已有依赖），样式保持低调

## Acceptance criteria

- [ ] 学生首次点击"Mark as Complete"，积分发放 +10 XP
- [ ] 同一节课重复点击"Mark as Complete"，不会重复发放积分
- [ ] 课时页面出现 "+10 XP" 的 sonner toast
- [ ] 如果 marking complete 失败（status 已经是 completed），不发积分
- [ ] TypeScript 类型检查通过

## Blocked by

- Blocked by `issues/001-schema-gamification-service.md`

## User stories addressed

- 1（完成课时看到积分入账）
- 9（同一节课不能刷分）
