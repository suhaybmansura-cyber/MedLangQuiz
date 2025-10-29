import { Lock, Trophy, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Lesson } from "@shared/schema";

interface LessonCardProps {
  lesson: Lesson;
  onStart: (lessonId: string) => void;
}

export default function LessonCard({ lesson, onStart }: LessonCardProps) {
  const getCategoryIcon = () => {
    const icons: Record<string, string> = {
      anatomy: "🫀",
      pharmacology: "💊",
      pathology: "🔬",
      physiology: "🧬",
      biochemistry: "⚗️",
      microbiology: "🦠",
    };
    return icons[lesson.category] || "📚";
  };

  return (
    <Card
      className={`hover-elevate transition-all ${lesson.locked ? "opacity-60" : ""}`}
      data-testid={`card-lesson-${lesson.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="text-4xl" data-testid={`icon-category-${lesson.id}`}>
              {getCategoryIcon()}
            </div>
            <div>
              <CardTitle className="text-lg font-bold text-right" data-testid={`text-title-${lesson.id}`}>
                {lesson.titleAr}
              </CardTitle>
              <p className="text-sm text-muted-foreground font-english text-left mt-1" dir="ltr">
                {lesson.titleEn}
              </p>
            </div>
          </div>
          {lesson.locked && <Lock className="h-5 w-5 text-muted-foreground" data-testid={`icon-locked-${lesson.id}`} />}
          {lesson.completed && <CheckCircle2 className="h-5 w-5 text-primary" data-testid={`icon-completed-${lesson.id}`} />}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{lesson.questionsCount} سؤال</span>
            <div className="flex items-center gap-1.5 text-chart-3 font-semibold">
              <Trophy className="h-4 w-4" />
              <span data-testid={`text-xp-${lesson.id}`}>{lesson.xp} XP</span>
            </div>
          </div>
          {!lesson.locked && lesson.progress > 0 && (
            <div className="space-y-1">
              <Progress value={lesson.progress} className="h-2" data-testid={`progress-${lesson.id}`} />
              <p className="text-xs text-muted-foreground text-right">
                {lesson.progress}% مكتمل
              </p>
            </div>
          )}
        </div>
        <Button
          className="w-full"
          variant={lesson.completed ? "secondary" : "default"}
          disabled={lesson.locked}
          onClick={() => onStart(lesson.id)}
          data-testid={`button-start-${lesson.id}`}
        >
          {lesson.locked ? "مقفل" : lesson.completed ? "إعادة الدرس" : lesson.progress > 0 ? "متابعة" : "ابدأ الدرس"}
        </Button>
      </CardContent>
    </Card>
  );
}
