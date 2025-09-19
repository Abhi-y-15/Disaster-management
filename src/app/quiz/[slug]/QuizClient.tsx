"use client";

import { useState, useEffect } from "react";
import type { Quiz } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { CheckCircle, XCircle, ArrowRight, RotateCw, BarChart } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";

interface QuizClientProps {
  quiz: Quiz;
  slug: string;
}

export default function QuizClient({ quiz, slug }: QuizClientProps) {
  const { user } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [finalScore, setFinalScore] = useState<number | null>(null);

  const selectedAnswer = selectedAnswers[currentQuestionIndex];
  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / quiz.questions.length) * 100;
  
  useEffect(() => {
    // Check if the user has already taken this quiz
    if (user) {
      const existingScores = JSON.parse(localStorage.getItem(`quiz_scores_${user.id}`) || "{}");
      if (existingScores[slug] !== undefined) {
        setIsFinished(true);
        setFinalScore(existingScores[slug]);

        // We need to reconstruct the answers to show them in review mode.
        // This is a simplification. A real app would store answers.
        // For now, we just show the score and prevent re-taking.
      }
    }
  }, [user, slug]);


  const handleSelectAnswer = (answer: string) => {
    if (isAnswered) return;
    setSelectedAnswers(prev => ({...prev, [currentQuestionIndex]: answer }));
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return;
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Quiz is finished, calculate and save score
      let correctAnswers = 0;
      for(let i=0; i < quiz.questions.length; i++) {
        if (selectedAnswers[i] === quiz.questions[i].correctAnswer) {
          correctAnswers++;
        }
      }
      const score = Math.round((correctAnswers / quiz.questions.length) * 100);

      setIsFinished(true);
      setFinalScore(score);

      if (user) {
        try {
          const existingScores = JSON.parse(localStorage.getItem(`quiz_scores_${user.id}`) || "{}");
          existingScores[slug] = score;
          localStorage.setItem(`quiz_scores_${user.id}`, JSON.stringify(existingScores));
        } catch (error) {
          console.error("Could not save score to local storage", error);
        }
      }
    }
  };
  
  const handleRestart = () => {
    // This function will be disabled if the quiz is finished
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsAnswered(false);
    setIsFinished(false);
    setFinalScore(null);
  };

  const isReviewMode = finalScore !== null;
  const score = isReviewMode ? finalScore : Math.round((Object.values(selectedAnswers).filter((ans, i) => ans === quiz.questions[i].correctAnswer).length / quiz.questions.length) * 100);

  if (isFinished) {
    return (
      <Card className="text-center shadow-lg">
        <CardHeader>
          <h2 className="text-2xl font-bold font-headline">Quiz Completed!</h2>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-muted-foreground">Your final score is:</p>
          <p className="text-6xl font-bold my-4 text-primary">{finalScore}%</p>
          <Progress value={finalScore ?? 0} className="h-4" />
          <p className="mt-4">{`You can review your dashboard to see all your scores.`}</p>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild variant="outline">
            <Link href="/dashboard">
              <BarChart className="mr-2 h-4 w-4" />
              View Dashboard
            </Link>
          </Button>
           <Button asChild>
            <Link href="/disasters">
              <ArrowRight className="mr-2 h-4 w-4" />
              Explore More Disasters
            </Link>
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <Progress value={progress} className="mb-4 h-2" />
        <h2 className="text-xl font-semibold leading-relaxed">{currentQuestion.question}</h2>
        <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {quiz.questions.length}</p>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedAnswer ?? undefined}
          onValueChange={handleSelectAnswer}
          disabled={isAnswered || isReviewMode}
        >
          {currentQuestion.options.map((option) => {
             const isCorrect = option === currentQuestion.correctAnswer;
             const isSelected = option === selectedAnswer;
            return (
            <Label
              key={option}
              className={cn(
                "flex items-center gap-4 rounded-lg border p-4 transition-all",
                !isReviewMode && "cursor-pointer hover:bg-secondary/50",
                isSelected && "border-primary",
                isAnswered && isCorrect && "border-green-500 bg-green-500/10",
                isAnswered && isSelected && !isCorrect && "border-red-500 bg-red-500/10"
              )}
            >
              <RadioGroupItem value={option} id={option} />
              <span>{option}</span>
            </Label>
          )})}
        </RadioGroup>
        {isAnswered && (
          <div className={cn(
              "mt-4 flex items-start gap-3 rounded-lg border p-4",
              selectedAnswer === currentQuestion.correctAnswer ? "border-green-500/50 bg-green-500/5" : "border-red-500/50 bg-red-500/5"
            )}>
              {selectedAnswer === currentQuestion.correctAnswer ? 
                <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-500 mt-1" /> : 
                <XCircle className="h-5 w-5 flex-shrink-0 text-red-500 mt-1" />
              }
            <div>
              <h3 className="font-semibold">
                {selectedAnswer === currentQuestion.correctAnswer ? "Correct!" : "Incorrect"}
              </h3>
              <p className="text-sm text-muted-foreground">{currentQuestion.explanation}</p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="justify-end">
        {isAnswered ? (
          <Button onClick={handleNextQuestion}>
            {currentQuestionIndex === quiz.questions.length - 1 ? 'Finish' : 'Next Question'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleAnswerSubmit} disabled={!selectedAnswer}>
            Submit Answer
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

    