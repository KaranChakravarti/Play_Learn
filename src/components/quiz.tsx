"use client"

import { useState } from 'react';
import type { Quiz as QuizType, Question } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { CheckCircle, XCircle, Award, RotateCw } from 'lucide-react';

type QuizProps = {
  quiz: QuizType;
};

export default function Quiz({ quiz }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / quiz.questions.length) * 100;

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const handleAnswer = () => {
    if (selectedAnswer === null) return;
    setIsAnswered(true);
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsAnswered(false);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
              <Award className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="mt-4 font-headline text-3xl">Quiz Complete!</CardTitle>
            <CardDescription>You've finished the {quiz.title}.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">
              {score} / {quiz.questions.length}
            </p>
            <p className="text-muted-foreground mt-2">Your Score</p>
          </CardContent>
          <CardFooter>
            <Button onClick={restartQuiz} className="w-full">
              <RotateCw className="mr-2 h-4 w-4" />
              Take Again
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <Progress value={progress} className="mb-4" />
          <CardTitle className="font-headline text-2xl">{quiz.title}</CardTitle>
          <CardDescription>Question {currentQuestionIndex + 1} of {quiz.questions.length}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="font-semibold text-lg mb-6">{currentQuestion.questionText}</p>
          <RadioGroup
            value={selectedAnswer ?? ''}
            onValueChange={setSelectedAnswer}
            disabled={isAnswered}
          >
            {currentQuestion.options.map((option, index) => {
              const isCorrect = option === currentQuestion.correctAnswer;
              const isSelected = option === selectedAnswer;
              
              return (
              <Label
                key={index}
                className={cn(
                  "flex items-center space-x-3 p-4 rounded-md border transition-colors",
                  isAnswered && isCorrect && "border-green-500 bg-green-500/10 text-green-700 dark:text-green-400",
                  isAnswered && isSelected && !isCorrect && "border-red-500 bg-red-500/10 text-red-700 dark:text-red-400",
                  !isAnswered && "cursor-pointer hover:bg-accent/50"
                )}
              >
                <RadioGroupItem value={option} id={`q${currentQuestionIndex}-o${index}`} />
                <span className="flex-1">{option}</span>
                {isAnswered && isCorrect && <CheckCircle className="h-5 w-5 text-green-500" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-500" />}
              </Label>
            )})}
          </RadioGroup>
        </CardContent>
        <CardFooter>
          {isAnswered ? (
            <Button onClick={handleNext} className="w-full">
              {currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'Show Results'}
            </Button>
          ) : (
            <Button onClick={handleAnswer} disabled={!selectedAnswer} className="w-full">
              Submit Answer
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
