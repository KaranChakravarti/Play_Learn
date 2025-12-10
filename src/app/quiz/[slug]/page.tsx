import { quizzes } from "@/lib/data";
import Quiz from "@/components/quiz";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type QuizPageProps = {
    params: {
        slug: string;
    }
}

export default function QuizPage({ params }: QuizPageProps) {
    const quiz = quizzes.find(q => q.slug === params.slug);

    if (!quiz) {
        return (
            <div className="container py-24 flex justify-center">
                <Card className="w-full max-w-md text-center">
                    <CardHeader>
                        <div className="mx-auto bg-destructive/10 p-4 rounded-full w-fit">
                            <AlertTriangle className="h-12 w-12 text-destructive" />
                        </div>
                        <CardTitle className="mt-4">Quiz Not Found</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Sorry, we couldn't find the quiz you're looking for.
                        </p>
                        <Button asChild className="mt-6">
                            <Link href="/explore">Explore other quizzes</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="container py-12">
            <Quiz quiz={quiz} />
        </div>
    );
}
