import { and, eq, sql } from "drizzle-orm";
import { db } from "~/db";
import { userPoints } from "~/db/schema";

// ─── Rank Constants ───

interface RankConfig {
  level: number;
  name: string;
  threshold: number;
  icon: string;
  color: string;
}

const RANKS: RankConfig[] = [
  { level: 1, name: "修行者 (Seeker)", threshold: 0, icon: "Circle", color: "slate" },
  { level: 2, name: "破局者 (Breaker)", threshold: 300, icon: "Zap", color: "amber" },
  { level: 3, name: "征服者 (Conqueror)", threshold: 1000, icon: "Sword", color: "blue" },
  { level: 4, name: "觉醒者 (Awakened)", threshold: 3000, icon: "Flame", color: "yellow" },
  { level: 5, name: "至尊 (Supreme)", threshold: 8000, icon: "Crown", color: "purple" },
];

const DEFAULT_RANK = RANKS[0];

// ─── Gamification Service ───

export function getLevel(totalXP: number): RankConfig {
  let result = DEFAULT_RANK;
  for (const rank of RANKS) {
    if (totalXP >= rank.threshold) {
      result = rank;
    }
  }
  return result;
}

export function getTotalXP(userId: number): number {
  const result = db
    .select({ total: sql<number>`sum(${userPoints.amount})` })
    .from(userPoints)
    .where(eq(userPoints.userId, userId))
    .get();

  return result?.total ?? 0;
}

export function awardPoints(
  userId: number,
  amount: number,
  sourceType: string,
  sourceId: number,
) {
  const existing = db
    .select()
    .from(userPoints)
    .where(
      and(
        eq(userPoints.userId, userId),
        eq(userPoints.sourceType, sourceType),
        eq(userPoints.sourceId, sourceId),
      ),
    )
    .get();

  if (existing) return existing;

  return db
    .insert(userPoints)
    .values({ userId, amount, sourceType, sourceId })
    .returning()
    .get();
}

export function getUserGamificationProfile(userId: number) {
  const totalXP = getTotalXP(userId);
  const currentRank = getLevel(totalXP);

  const currentIndex = RANKS.indexOf(currentRank);
  const nextRank = currentIndex < RANKS.length - 1 ? RANKS[currentIndex + 1] : null;

  return {
    totalXP,
    level: currentRank.level,
    rankName: currentRank.name,
    icon: currentRank.icon,
    color: currentRank.color,
    nextLevelXP: nextRank?.threshold ?? null,
    xpToNextLevel: nextRank ? nextRank.threshold - totalXP : 0,
  };
}
