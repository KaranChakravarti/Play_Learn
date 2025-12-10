'use client';

import { useEffect, useState } from 'react';
import { useSpeechRecognition } from '@/hooks/use-speech-recognition';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Mic, MicOff, Sparkles, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { evaluateResponse, EvaluationOutput, generateScenario } from '@/ai/flows/qwizwiz-flow';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function QwizWizPage() {
  const [scenario, setScenario] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<EvaluationOutput | null>(null);
  const [isLoadingScenario, setIsLoadingScenario] = useState(true);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  const {
    text,
    isListening,
    startListening,
    stopListening,
    hasRecognitionSupport,
  } = useSpeechRecognition();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    async function getScenario() {
      try {
        setIsLoadingScenario(true);
        const result = await generateScenario({});
        setScenario(result.scenario);
      } catch (error) {
        console.error('Error generating scenario:', error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not generate a scenario. Please refresh the page.',
        });
        setScenario('Sorry, we couldn\'t think of a scenario right now. How about you just tell me about your day?');
      } finally {
        setIsLoadingScenario(false);
      }
    }
    getScenario();
  }, [toast]);
  
  useEffect(() => {
    if (!isListening && text && scenario) {
      async function getEvaluation() {
        setIsEvaluating(true);
        setEvaluation(null);
        try {
          const result = await evaluateResponse({ scenario, userResponse: text });
          setEvaluation(result);
        } catch (error) {
          console.error('Error evaluating response:', error);
          toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Could not evaluate your response. Please try again.',
          });
        } finally {
          setIsEvaluating(false);
        }
      }
      getEvaluation();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isListening, text]);

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      setEvaluation(null);
      startListening();
    }
  };

  const getRelevanceBadge = (score: number) => {
    if (score > 80) return <Badge className="bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30">High</Badge>;
    if (score > 50) return <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-700 border-yellow-500/30 hover:bg-yellow-500/30">Medium</Badge>;
    return <Badge variant="destructive">Low</Badge>;
  }

  return (
    <div className="container py-12 px-4 md:px-6">
      <div className="mx-auto max-w-2xl">
        <Card className="overflow-hidden">
          <CardHeader className="bg-primary/5">
            <CardTitle className="font-headline text-3xl flex items-center gap-2">
                <Sparkles className="h-8 w-8 text-primary" />
                QwizWiz Speaking Practice
            </CardTitle>
            <CardDescription>Your personal AI English speaking coach.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-8">
            {/* Scenario Section */}
            <div className="space-y-4">
              <h2 className="font-semibold text-lg flex items-center gap-2"><Wand2 className="h-5 w-5 text-accent"/>The Scenario</h2>
              {isLoadingScenario ? (
                 <Skeleton className="h-10 w-full" />
              ) : (
                <p className="p-4 bg-secondary rounded-md border text-secondary-foreground">{scenario}</p>
              )}
            </div>
            
            {/* User Response Section */}
            <div className="space-y-4">
               <h2 className="font-semibold text-lg flex items-center gap-2">Your Response</h2>
               <div className="p-4 min-h-[80px] bg-secondary rounded-md border text-secondary-foreground flex items-center justify-center">
                {isListening ? (
                    <p className="italic text-muted-foreground animate-pulse">Listening...</p>
                ) : (
                    <p className={cn(!text && "text-muted-foreground italic")}>{text || 'Your recorded response will appear here.'}</p>
                )}
               </div>
            </div>

            {/* Evaluation Section */}
            {isEvaluating && (
                 <div className="space-y-4 pt-4 border-t">
                    <h2 className="font-semibold text-lg">AI Feedback</h2>
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-1/3" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                </div>
            )}
            
            {evaluation && (
                <div className="space-y-6 pt-6 border-t">
                    <h2 className="font-semibold text-xl text-center">AI Feedback</h2>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Relevance Score</CardTitle>
                        </CardHeader>
                        <CardContent className="flex items-center gap-4">
                             <p className="text-4xl font-bold">{evaluation.relevanceScore}%</p>
                             {getRelevanceBadge(evaluation.relevanceScore)}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                           <CardTitle className="text-lg">Grammar Correction</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>{evaluation.grammarCorrection}</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                           <CardTitle className="text-lg">A Better Way to Say It</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="italic">"{evaluation.betterWayToSayIt}"</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                           <CardTitle className="text-lg">Friendly Comment</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>{evaluation.friendlyComment}</p>
                        </CardContent>
                    </Card>
                </div>
            )}


          </CardContent>
          <CardFooter className="bg-primary/5 p-6 min-h-[100px] flex items-center justify-center">
            {isClient && (
              !hasRecognitionSupport ? (
                <Alert variant="destructive">
                  <AlertTitle>Unsupported Browser</AlertTitle>
                  <AlertDescription>
                    Sorry, your browser does not support speech recognition. Please try Chrome or Firefox.
                  </AlertDescription>
                </Alert>
              ) : (
                <Button onClick={handleMicClick} size="lg" className="w-full h-16 text-xl" disabled={isLoadingScenario || isEvaluating}>
                  {isListening ? (
                    <>
                      <MicOff className="mr-2" />
                      Stop Listening
                    </>
                  ) : isEvaluating ? (
                      <>
                       <Loader2 className="mr-2 animate-spin" />
                       Evaluating...
                      </>
                  ) : (
                    <>
                      <Mic className="mr-2" />
                      {text ? 'Try Again' : 'Start Speaking'}
                    </>
                  )}
                </Button>
              )
            )}
            {!isClient && <Skeleton className="h-16 w-full" />}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
