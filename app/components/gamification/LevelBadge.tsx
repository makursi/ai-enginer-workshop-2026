import { Circle, Zap, Swords, Flame, Crown } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Circle,
  Zap,
  Sword: Swords,
  Swords,
  Flame,
  Crown,
};

const colorClasses: Record<string, string> = {
  slate: "text-slate-500",
  amber: "text-amber-500",
  blue: "text-blue-500",
  yellow: "text-yellow-500",
  purple: "text-purple-500",
};

const bgClasses: Record<string, string> = {
  slate: "bg-slate-100 dark:bg-slate-900",
  amber: "bg-amber-100 dark:bg-amber-950",
  blue: "bg-blue-100 dark:bg-blue-950",
  yellow: "bg-yellow-100 dark:bg-yellow-950",
  purple: "bg-purple-100 dark:bg-purple-950",
};

export function LevelBadge({
  icon,
  color,
  rankName,
  size = "md",
}: {
  icon: string;
  color: string;
  rankName: string;
  size?: "sm" | "md";
}) {
  const IconComponent = iconMap[icon] ?? Circle;
  const textColor = colorClasses[color] ?? "text-slate-500";
  const bgColor = bgClasses[color] ?? "bg-slate-100 dark:bg-slate-900";
  const iconSize = size === "sm" ? "size-4" : "size-5";
  const textSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div className={`flex items-center gap-2 rounded-md px-2 py-1 ${bgColor}`}>
      <IconComponent className={`${iconSize} ${textColor}`} />
      <span className={`font-medium ${textColor} ${textSize}`}>
        {rankName}
      </span>
    </div>
  );
}
