import { useState } from "react";
import { X } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import QuestionCard from "@/components/QuestionCard";
import LessonCompleteModal from "@/components/LessonCompleteModal";
import { fetchLessonById, fetchQuestionsByLessonId, updateLessonProgress } from "@/lib/api";
import { useUserStore } from "@/lib/userStore";
import { queryClient } from "@/lib/queryClient";

export default function LessonPage() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const { userId, updateXP } = useUserStore();

  const { data: lesson } = useQuery({
    queryKey: ['/api/lessons', id],
    queryFn: () => fetchLessonById(id!),
    enabled: !!id,
  });

  const { data: questions = [], isLoading } = useQuery({
    queryKey: ['/api/lessons', id, 'questions'],
    queryFn: () => fetchQuestionsByLessonId(id!),
    enabled: !!id,
  });

  const progressMutation = useMutation({
    mutationFn: updateLessonProgress,
    onSuccess: (data) => {
      if (data.xpEarned) {
        updateXP(data.xpEarned);
      }
      queryClient.invalidateQueries({ queryKey: ['/api/lessons'] });
    },
  });

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      const score = (correctAnswers + (isCorrect ? 1 : 0)) / questions.length * 100;
      progressMutation.mutate({
        userId,
        lessonId: id!,
        completed: score >= 70,
        score,
        attempts: 1,
      });
      setShowCompleteModal(true);
    }
  };

  const handleExit = () => {
    setLocation('/');
  };

  const handleContinue = () => {
    setLocation('/');
  };

  const xpEarned = lesson ? Math.round((correctAnswers / questions.length) * lesson.xp) : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4" dir="rtl">
          <div className="text-6xl">📚</div>
          <p className="text-lg text-muted-foreground">جاري تحميل الأسئلة...</p>
        </div>
      </div>
    );
  }

  if (!lesson || questions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4" dir="rtl">
          <p className="text-lg text-muted-foreground">لم يتم العثور على الدرس</p>
          <Button onClick={handleExit}>العودة للرئيسية</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <header className="sticky top-0 z-50 w-full border-b bg-background">
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleExit}
            data-testid="button-exit"
          >
            <X className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-bold" data-testid="text-lesson-title">{lesson.titleAr}</h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <QuestionCard
          question={questions[currentQuestionIndex]}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      </main>

      <LessonCompleteModal
        open={showCompleteModal}
        onClose={() => setShowCompleteModal(false)}
        xpEarned={xpEarned}
        correctAnswers={correctAnswers}
        totalQuestions={questions.length}
        onContinue={handleContinue}
      />
    </div>
  );
}
