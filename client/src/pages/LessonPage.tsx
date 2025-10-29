import { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import QuestionCard from "@/components/QuestionCard";
import LessonCompleteModal from "@/components/LessonCompleteModal";
import type { Question } from "@shared/schema";

export default function LessonPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showCompleteModal, setShowCompleteModal] = useState(false);

  // todo: remove mock functionality
  const mockQuestions: Question[] = [
    {
      id: '1',
      lessonId: '1',
      type: 'multiple-choice',
      questionText: 'Which chamber of the heart receives oxygenated blood from the lungs?',
      options: ['Right atrium', 'Left atrium', 'Right ventricle', 'Left ventricle'],
      correctAnswer: 'Left atrium',
      explanationAr: 'الأذين الأيسر يستقبل الدم المؤكسج من الرئتين عبر الأوردة الرئوية.',
      explanationEn: 'The left atrium receives oxygenated blood from the lungs via the pulmonary veins.',
    },
    {
      id: '2',
      lessonId: '1',
      type: 'true-false',
      questionText: 'The mitral valve is located between the left atrium and left ventricle.',
      correctAnswer: 'True',
      explanationAr: 'الصمام التاجي يقع بين الأذين الأيسر والبطين الأيسر ويمنع تدفق الدم العكسي.',
      explanationEn: 'The mitral valve is located between the left atrium and left ventricle and prevents backflow.',
    },
    {
      id: '3',
      lessonId: '1',
      type: 'multiple-choice',
      questionText: 'Which blood vessel carries deoxygenated blood from the right ventricle to the lungs?',
      options: ['Pulmonary artery', 'Pulmonary vein', 'Aorta', 'Vena cava'],
      correctAnswer: 'Pulmonary artery',
      explanationAr: 'الشريان الرئوي ينقل الدم غير المؤكسج من البطين الأيمن إلى الرئتين للأكسجة.',
      explanationEn: 'The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs for oxygenation.',
    },
  ];

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }

    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowCompleteModal(true);
    }
  };

  const handleExit = () => {
    console.log('Exit lesson');
  };

  const handleContinue = () => {
    console.log('Continue to next lesson');
    setShowCompleteModal(false);
  };

  const xpEarned = Math.round((correctAnswers / mockQuestions.length) * 50);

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
          <h1 className="text-lg font-bold" data-testid="text-lesson-title">تشريح القلب</h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <QuestionCard
          question={mockQuestions[currentQuestionIndex]}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={mockQuestions.length}
          onAnswer={handleAnswer}
        />
      </main>

      <LessonCompleteModal
        open={showCompleteModal}
        onClose={() => setShowCompleteModal(false)}
        xpEarned={xpEarned}
        correctAnswers={correctAnswers}
        totalQuestions={mockQuestions.length}
        onContinue={handleContinue}
      />
    </div>
  );
}
