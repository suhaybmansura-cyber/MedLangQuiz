import { Trophy, Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface LessonCompleteModalProps {
  open: boolean;
  onClose: () => void;
  xpEarned: number;
  correctAnswers: number;
  totalQuestions: number;
  onContinue: () => void;
  onReview?: () => void;
}

export default function LessonCompleteModal({
  open,
  onClose,
  xpEarned,
  correctAnswers,
  totalQuestions,
  onContinue,
  onReview,
}: LessonCompleteModalProps) {
  const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
  const stars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl" data-testid="text-modal-title">
            درس مكتمل! 🎉
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="flex items-center justify-center gap-2">
            {[...Array(3)].map((_, i) => (
              <Star
                key={i}
                className={`h-12 w-12 ${
                  i < stars
                    ? "fill-chart-3 text-chart-3"
                    : "text-muted"
                }`}
                data-testid={`star-${i + 1}`}
              />
            ))}
          </div>

          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2">
              <Trophy className="h-8 w-8 text-chart-3" />
              <span className="text-4xl font-bold text-chart-3" data-testid="text-xp-earned">
                +{xpEarned}
              </span>
              <span className="text-lg text-muted-foreground">XP</span>
            </div>
            <p className="text-sm text-muted-foreground">نقاط الخبرة المكتسبة</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">الدقة</span>
              <span className="font-semibold" data-testid="text-accuracy">{accuracy}%</span>
            </div>
            <Progress value={accuracy} className="h-2" data-testid="progress-accuracy" />
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">الإجابات الصحيحة</span>
              <span className="font-semibold" data-testid="text-correct-answers">
                {correctAnswers} من {totalQuestions}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button
              className="w-full"
              onClick={onContinue}
              data-testid="button-continue-modal"
            >
              متابعة
            </Button>
            {onReview && (
              <Button
                className="w-full"
                variant="outline"
                onClick={onReview}
                data-testid="button-review"
              >
                مراجعة الأخطاء
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
