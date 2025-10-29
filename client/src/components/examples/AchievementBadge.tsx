import { Trophy, Flame, Star } from "lucide-react";
import AchievementBadge from '../AchievementBadge';

export default function AchievementBadgeExample() {
  return (
    <div className="p-4 grid grid-cols-3 gap-4 max-w-xl">
      <AchievementBadge
        icon={Trophy}
        titleAr="أول نصر"
        titleEn="First Victory"
        unlocked={true}
        onClick={() => console.log('Achievement clicked')}
      />
      <AchievementBadge
        icon={Flame}
        titleAr="أسبوع نار"
        titleEn="Week Streak"
        unlocked={true}
        onClick={() => console.log('Achievement clicked')}
      />
      <AchievementBadge
        icon={Star}
        titleAr="نجم ساطع"
        titleEn="Rising Star"
        unlocked={false}
        onClick={() => console.log('Achievement clicked')}
      />
    </div>
  );
}
