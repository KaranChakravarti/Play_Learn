import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookCopy } from 'lucide-react';
import { learningModules } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function ExplorePage() {
  const isExternalLink = (slug: string) => slug.startsWith('/');
  return (
    <div className="container py-12 px-4 md:px-6">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">Explore Our Universe</h1>
        <p className="max-w-[700px] mx-auto mt-4 text-muted-foreground md:text-xl">
          Browse through our collection of modules and quizzes. Your next learning adventure starts here.
        </p>
      </div>

      <div className="grid gap-8">
        <div>
          <h2 className="text-2xl font-headline font-semibold tracking-tight mb-6 flex items-center gap-2">
            <BookCopy className="w-6 h-6" />
            Learning Modules
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {learningModules.map((module) => {
               const link = isExternalLink(module.quizSlug) ? module.quizSlug : `/quiz/${module.quizSlug}`;
               const buttonText = module.id === 'qwizwiz' ? 'Start Practicing' : 'Test Your Knowledge';

              return (
              <Card key={module.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <module.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-xl">{module.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{module.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="secondary" className="w-full">
                    <Link href={link}>
                      {buttonText}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            )})}
          </div>
        </div>
      </div>
    </div>
  );
}
