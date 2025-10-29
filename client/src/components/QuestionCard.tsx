import { useState } from "react";
import { Check, X } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Question } from "@shared/schema";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    
    const correct = selectedAnswer === question.correctAnswer;
    setIsCorrect(correct);
    setIsAnswered(true);
    console.log('Answer submitted:', { selectedAnswer, correct });
  };

  const handleContinue = () => {
    onAnswer(isCorrect);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  const progressPercent = (questionNumber / totalQuestions) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4" dir="rtl">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground" data-testid="text-question-number">
            سؤال {questionNumber} من {totalQuestions}
          </span>
        </div>
        <Progress value={progressPercent} className="h-2" data-testid="progress-question" />
      </div>

      <Card>
        <CardHeader>
          <div className="text-xl font-semibold font-english text-left" dir="ltr" data-testid="text-question">
            {question.questionText}
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {question.type === 'multiple-choice' && question.options && (
            <div className="space-y-2">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const showCorrect = isAnswered && option === question.correctAnswer;
                const showIncorrect = isAnswered && isSelected && !isCorrect;

                return (
                  <button
                    key={index}
                    onClick={() => !isAnswered && setSelectedAnswer(option)}
                    disabled={isAnswered}
                    className={`
                      w-full min-h-16 px-4 py-3 rounded-md border-2 transition-all
                      font-english text-left
                      hover-elevate active-elevate-2
                      ${isSelected && !isAnswered ? 'border-primary bg-primary/5' : 'border-border'}
                      ${showCorrect ? 'border-primary bg-primary/10' : ''}
                      ${showIncorrect ? 'border-destructive bg-destructive/10' : ''}
                      ${isAnswered ? 'cursor-not-allowed' : 'cursor-pointer'}
                    `}
                    dir="ltr"
                    data-testid={`option-${index}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-base">{option}</span>
                      {showCorrect && <Check className="h-5 w-5 text-primary flex-shrink-0" />}
                      {showIncorrect && <X className="h-5 w-5 text-destructive flex-shrink-0" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {question.type === 'true-false' && (
            <div className="grid grid-cols-2 gap-3">
              {['True', 'False'].map((option) => {
                const isSelected = selectedAnswer === option;
                const showCorrect = isAnswered && option === question.correctAnswer;
                const showIncorrect = isAnswered && isSelected && !isCorrect;

                return (
                  <button
                    key={option}
                    onClick={() => !isAnswered && setSelectedAnswer(option)}
                    disabled={isAnswered}
                    className={`
                      min-h-16 px-4 py-3 rounded-md border-2 transition-all
                      font-english
                      hover-elevate active-elevate-2
                      ${isSelected && !isAnswered ? 'border-primary bg-primary/5' : 'border-border'}
                      ${showCorrect ? 'border-primary bg-primary/10' : ''}
                      ${showIncorrect ? 'border-destructive bg-destructive/10' : ''}
                      ${isAnswered ? 'cursor-not-allowed' : 'cursor-pointer'}
                    `}
                    data-testid={`option-${option.toLowerCase()}`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-base font-semibold">{option}</span>
                      {showCorrect && <Check className="h-5 w-5 text-primary" />}
                      {showIncorrect && <X className="h-5 w-5 text-destructive" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {isAnswered && (
        <Card className={`${isCorrect ? 'border-primary bg-primary/5' : 'border-destructive bg-destructive/5'}`}>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center gap-3">
              {isCorrect ? (
                <>
                  <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                    <Check className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-primary">صحيح! ممتاز</p>
                    <p className="text-sm text-muted-foreground">إجابة رائعة، استمر!</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="h-10 w-10 rounded-full bg-destructive flex items-center justify-center">
                    <X className="h-6 w-6 text-destructive-foreground" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-destructive">غير صحيح</p>
                    <p className="text-sm text-muted-foreground">لا بأس، تعلم من الخطأ</p>
                  </div>
                </>
              )}
            </div>
            
            <div className="space-y-2">
              <p className="font-semibold">الشرح:</p>
              <p className="text-sm text-muted-foreground">{question.explanationAr}</p>
              <p className="text-sm text-muted-foreground font-english" dir="ltr">{question.explanationEn}</p>
            </div>

            <Button
              className="w-full"
              onClick={handleContinue}
              data-testid="button-continue"
            >
              متابعة
            </Button>
          </CardContent>
        </Card>
      )}

      {!isAnswered && (
        <Button
          className="w-full"
          onClick={handleSubmit}
          disabled={!selectedAnswer}
          data-testid="button-check"
        >
          تحقق من الإجابة
        </Button>
      )}
    </div>
  );
}
