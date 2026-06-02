export function XpProgressBar({
  totalXP,
  nextLevelXP,
  xpToNextLevel,
  size = "md",
}: {
  totalXP: number;
  nextLevelXP: number | null;
  xpToNextLevel: number;
  size?: "sm" | "md";
}) {
  if (nextLevelXP === null) {
    return (
      <div className={size === "sm" ? "text-xs" : "text-sm"}>
        <span className="font-medium text-purple-500">{totalXP} XP</span>
        <span className="text-muted-foreground"> — Max level</span>
      </div>
    );
  }

  const currentLevelXP = nextLevelXP - xpToNextLevel;
  const percent = Math.round((currentLevelXP / nextLevelXP) * 100);
  const barHeight = size === "sm" ? "h-1" : "h-1.5";

  return (
    <div className="w-full">
      <div className="mb-1 flex items-center justify-between">
        <span
          className={
            size === "sm"
              ? "text-xs text-muted-foreground"
              : "text-sm text-muted-foreground"
          }
        >
          {totalXP} / {nextLevelXP} XP
        </span>
      </div>
      <div
        className={`${barHeight} w-full rounded-full bg-muted`}
      >
        <div
          className={`${barHeight} rounded-full bg-primary transition-all`}
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
    </div>
  );
}
