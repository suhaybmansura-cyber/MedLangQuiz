import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface AchievementBadgeProps {
  icon: LucideIcon;
  titleAr: string;
  titleEn: string;
  unlocked: boolean;
  onClick?: () => void;
}

export default function AchievementBadge({
  icon: Icon,
  titleAr,
  titleEn,
  unlocked,
  onClick,
}: AchievementBadgeProps) {
  return (
    <Card
      className={`hover-elevate cursor-pointer transition-all ${
        unlocked ? "border-primary" : "opacity-40"
      }`}
      onClick={onClick}
      data-testid={`badge-${titleEn.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardContent className="p-4 flex flex-col items-center text-center gap-3">
        <div
          className={`h-16 w-16 rounded-full flex items-center justify-center ${
            unlocked
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <Icon className="h-8 w-8" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold" data-testid={`text-title-ar-${titleEn.toLowerCase().replace(/\s+/g, '-')}`}>{titleAr}</p>
          <p className="text-xs text-muted-foreground font-english" dir="ltr">
            {titleEn}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
