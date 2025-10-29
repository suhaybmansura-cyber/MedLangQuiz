import { useState } from "react";
import LessonCompleteModal from '../LessonCompleteModal';
import { Button } from "@/components/ui/button";

export default function LessonCompleteModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)} data-testid="button-show-modal">
        عرض النتيجة
      </Button>
      <LessonCompleteModal
        open={open}
        onClose={() => setOpen(false)}
        xpEarned={50}
        correctAnswers={8}
        totalQuestions={10}
        onContinue={() => {
          console.log('Continue clicked');
          setOpen(false);
        }}
        onReview={() => {
          console.log('Review clicked');
          setOpen(false);
        }}
      />
    </div>
  );
}
