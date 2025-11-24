import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline" | "severity";
  severity?: "Low" | "Medium" | "High" | "Critical";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  severity,
  className,
}: BadgeProps) {
  const baseClasses =
    "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium";

  const variantClasses = {
    default: "bg-gray-100 text-gray-800",
    outline: "border border-gray-300 text-gray-700",
    severity: getSeverityClasses(severity),
  };

  return (
    <span
      className={cn(
        baseClasses,
        variant === "severity" ? variantClasses.severity : variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

function getSeverityClasses(severity?: string): string {
  switch (severity) {
    case "Critical":
      return "bg-red-100 text-red-800";
    case "High":
      return "bg-orange-100 text-orange-800";
    case "Medium":
      return "bg-yellow-100 text-yellow-800";
    case "Low":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

interface RiskScoreBadgeProps {
  score: number;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

export function RiskScoreBadge({
  score,
  showLabel = true,
  size = "md",
}: RiskScoreBadgeProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-red-500";
    if (score >= 60) return "bg-orange-500";
    if (score >= 40) return "bg-yellow-500";
    if (score >= 20) return "bg-blue-500";
    return "bg-green-500";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Critical";
    if (score >= 60) return "High";
    if (score >= 40) return "Medium";
    if (score >= 20) return "Low";
    return "Minimal";
  };

  const sizeClasses = {
    sm: "text-xs px-1.5 py-0.5",
    md: "text-sm px-2 py-0.5",
    lg: "text-base px-2.5 py-1",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded font-medium text-white",
        getScoreColor(score),
        sizeClasses[size]
      )}
    >
      <span>{score}</span>
      {showLabel && (
        <span className="opacity-80 text-[0.8em]">{getScoreLabel(score)}</span>
      )}
    </span>
  );
}

interface TrendIndicatorProps {
  direction: "up" | "down" | "flat";
  className?: string;
}

export function TrendIndicator({ direction, className }: TrendIndicatorProps) {
  const getClasses = () => {
    switch (direction) {
      case "up":
        return "text-red-500";
      case "down":
        return "text-green-500";
      default:
        return "text-gray-500";
    }
  };

  const getIcon = () => {
    switch (direction) {
      case "up":
        return "↑";
      case "down":
        return "↓";
      default:
        return "→";
    }
  };

  return (
    <span className={cn("font-medium", getClasses(), className)}>
      {getIcon()}
    </span>
  );
}
