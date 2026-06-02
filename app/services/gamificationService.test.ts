import { describe, it, expect, beforeEach, vi } from "vitest";
import { createTestDb, seedBaseData } from "~/test/setup";
import * as schema from "~/db/schema";

let testDb: ReturnType<typeof createTestDb>;
let base: ReturnType<typeof seedBaseData>;

vi.mock("~/db", () => ({
  get db() {
    return testDb;
  },
}));

import {
  awardPoints,
  getTotalXP,
  getLevel,
  getUserGamificationProfile,
} from "./gamificationService";

describe("gamificationService", () => {
  beforeEach(() => {
    testDb = createTestDb();
    base = seedBaseData(testDb);
  });

  // ─── awardPoints ───

  describe("awardPoints", () => {
    it("inserts a new points record and returns it", () => {
      const result = awardPoints(base.user.id, 10, "lesson_completed", 1);

      expect(result).toBeDefined();
      expect(result.userId).toBe(base.user.id);
      expect(result.amount).toBe(10);
      expect(result.sourceType).toBe("lesson_completed");
      expect(result.sourceId).toBe(1);
    });

    it("returns existing record on duplicate userId + sourceType + sourceId", () => {
      const first = awardPoints(base.user.id, 10, "lesson_completed", 1);
      const second = awardPoints(base.user.id, 999, "lesson_completed", 1);

      expect(second.id).toBe(first.id);
      expect(second.amount).toBe(10);
    });

    it("allows same sourceType with different sourceId", () => {
      const first = awardPoints(base.user.id, 10, "lesson_completed", 1);
      const second = awardPoints(base.user.id, 10, "lesson_completed", 2);

      expect(second.id).not.toBe(first.id);
    });

    it("allows same sourceId with different sourceType", () => {
      const first = awardPoints(base.user.id, 25, "quiz_passed", 1);
      const second = awardPoints(base.user.id, 10, "lesson_completed", 1);

      expect(second.id).not.toBe(first.id);
    });

    it("allows different users to receive points for the same source", () => {
      const user2 = testDb
        .insert(schema.users)
        .values({
          name: "User 2",
          email: "user2@test.com",
          role: schema.UserRole.Student,
        })
        .returning()
        .get();

      const first = awardPoints(base.user.id, 10, "lesson_completed", 1);
      const second = awardPoints(user2.id, 10, "lesson_completed", 1);

      expect(second.id).not.toBe(first.id);
      expect(second.userId).toBe(user2.id);
    });
  });

  // ─── getTotalXP ───

  describe("getTotalXP", () => {
    it("returns 0 when no points exist", () => {
      expect(getTotalXP(base.user.id)).toBe(0);
    });

    it("sums multiple point records for a user", () => {
      awardPoints(base.user.id, 10, "lesson_completed", 1);
      awardPoints(base.user.id, 25, "quiz_passed", 1);
      awardPoints(base.user.id, 100, "course_completed", 1);

      expect(getTotalXP(base.user.id)).toBe(135);
    });

    it("only sums points for the specified user", () => {
      const user2 = testDb
        .insert(schema.users)
        .values({
          name: "User 2",
          email: "user2@test.com",
          role: schema.UserRole.Student,
        })
        .returning()
        .get();

      awardPoints(base.user.id, 100, "course_completed", 1);
      awardPoints(user2.id, 50, "lesson_completed", 1);

      expect(getTotalXP(base.user.id)).toBe(100);
      expect(getTotalXP(user2.id)).toBe(50);
    });
  });

  // ─── getLevel ───

  describe("getLevel", () => {
    it("returns Seeker (level 1) at 0 XP", () => {
      const rank = getLevel(0);
      expect(rank.level).toBe(1);
      expect(rank.name).toBe("修行者 (Seeker)");
    });

    it("returns Seeker at 299 XP", () => {
      expect(getLevel(299).level).toBe(1);
    });

    it("returns Breaker at exactly 300 XP", () => {
      const rank = getLevel(300);
      expect(rank.level).toBe(2);
      expect(rank.name).toBe("破局者 (Breaker)");
      expect(rank.color).toBe("amber");
    });

    it("returns Breaker at 999 XP", () => {
      expect(getLevel(999).level).toBe(2);
    });

    it("returns Conqueror at exactly 1000 XP", () => {
      const rank = getLevel(1000);
      expect(rank.level).toBe(3);
      expect(rank.name).toBe("征服者 (Conqueror)");
      expect(rank.color).toBe("blue");
    });

    it("returns Conqueror at 2999 XP", () => {
      expect(getLevel(2999).level).toBe(3);
    });

    it("returns Awakened at exactly 3000 XP", () => {
      const rank = getLevel(3000);
      expect(rank.level).toBe(4);
      expect(rank.name).toBe("觉醒者 (Awakened)");
      expect(rank.color).toBe("yellow");
    });

    it("returns Awakened at 7999 XP", () => {
      expect(getLevel(7999).level).toBe(4);
    });

    it("returns Supreme at exactly 8000 XP", () => {
      const rank = getLevel(8000);
      expect(rank.level).toBe(5);
      expect(rank.name).toBe("至尊 (Supreme)");
      expect(rank.color).toBe("purple");
    });

    it("returns Supreme at very high XP (20000)", () => {
      expect(getLevel(20000).level).toBe(5);
    });
  });

  // ─── getUserGamificationProfile ───

  describe("getUserGamificationProfile", () => {
    it("returns default profile when no XP earned", () => {
      const profile = getUserGamificationProfile(base.user.id);

      expect(profile.totalXP).toBe(0);
      expect(profile.level).toBe(1);
      expect(profile.rankName).toBe("修行者 (Seeker)");
      expect(profile.icon).toBe("Circle");
      expect(profile.color).toBe("slate");
      expect(profile.nextLevelXP).toBe(300);
      expect(profile.xpToNextLevel).toBe(300);
    });

    it("returns correct profile with XP at mid-level", () => {
      awardPoints(base.user.id, 200, "course_completed", 1);

      const profile = getUserGamificationProfile(base.user.id);

      expect(profile.totalXP).toBe(200);
      expect(profile.level).toBe(1);
      expect(profile.nextLevelXP).toBe(300);
      expect(profile.xpToNextLevel).toBe(100);
    });

    it("returns Breaker profile at 300 XP", () => {
      awardPoints(base.user.id, 300, "course_completed", 1);

      const profile = getUserGamificationProfile(base.user.id);

      expect(profile.level).toBe(2);
      expect(profile.rankName).toBe("破局者 (Breaker)");
      expect(profile.icon).toBe("Zap");
      expect(profile.color).toBe("amber");
      expect(profile.nextLevelXP).toBe(1000);
      expect(profile.xpToNextLevel).toBe(700);
    });

    it("returns null nextLevelXP and 0 xpToNextLevel at max level", () => {
      awardPoints(base.user.id, 10000, "course_completed", 1);

      const profile = getUserGamificationProfile(base.user.id);

      expect(profile.level).toBe(5);
      expect(profile.rankName).toBe("至尊 (Supreme)");
      expect(profile.nextLevelXP).toBeNull();
      expect(profile.xpToNextLevel).toBe(0);
    });
  });
});
