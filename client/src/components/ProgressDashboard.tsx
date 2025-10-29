import { Trophy, Flame, BookOpen, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ProgressDashboardProps {
  xp: number;
  level: number;
  streak: number;
  lessonsCompleted: number;
  xpToNextLevel: number;
  dailyGoalProgress: number;
}

export default function ProgressDashboard({
  xp,
  level,
  streak,
  lessonsCompleted,
  xpToNextLevel,
  dailyGoalProgress,
}: ProgressDashboardProps) {
  const levelProgress = ((xp % xpToNextLevel) / xpToNextLevel) * 100;

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h2 className="text-3xl font-bold mb-2" data-testid="text-dashboard-title">إحصائياتك</h2>
        <p className="text-muted-foreground">تتبع تقدمك وإنجازاتك</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card data-testid="card-total-xp">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">مجموع النقاط</CardTitle>
            <Trophy className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-xp">{xp} XP</div>
            <p className="text-xs text-muted-foreground mt-1">
              {xpToNextLevel - (xp % xpToNextLevel)} XP للمستوى التالي
            </p>
            <Progress value={levelProgress} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card data-testid="card-level">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">المستوى الحالي</CardTitle>
            <Target className="h-4 w-4 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-current-level">المستوى {level}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round(levelProgress)}% من التقدم
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-streak">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">سلسلة الأيام</CardTitle>
            <Flame className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-current-streak">{streak} يوم</div>
            <p className="text-xs text-muted-foreground mt-1">
              استمر في التعلم يوميًا
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-lessons">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">الدروس المكتملة</CardTitle>
            <BookOpen className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-lessons-completed">{lessonsCompleted}</div>
            <p className="text-xs text-muted-foreground mt-1">
              عمل رائع!
            </p>
          </CardContent>
        </Card>
      </div>

      <Card data-testid="card-daily-goal">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>الهدف اليومي</span>
            <span className="text-lg font-normal text-muted-foreground">{dailyGoalProgress}%</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Progress value={dailyGoalProgress} className="h-3" data-testid="progress-daily-goal" />
          <p className="text-sm text-muted-foreground">
            {dailyGoalProgress >= 100
              ? "أحسنت! لقد أكملت هدفك اليومي 🎉"
              : `${100 - dailyGoalProgress}% متبقية لإكمال هدفك اليومي`}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
