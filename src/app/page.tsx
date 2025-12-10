import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { learningModules } from '@/lib/data';
import PersonalizedSuggestions from '@/components/personalized-suggestions';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  const isExternalLink = (slug: string) => slug.startsWith('/');

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center text-center bg-primary/10">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover z-0"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10"></div>
        <div className="relative z-20 container px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl text-foreground">
              Welcome to Play &amp; Learn
            </h1>
            <p className="mt-4 text-muted-foreground md:text-xl">
              An Edutainment Hub where learning meets fun. Explore interactive modules and discover your personalized learning path.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/explore">
                  Start Learning
                  <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="modules" className="py-12 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">Themed Learning Modules</h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
              Dive into our interactive modules designed to make learning engaging and effective.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {learningModules.map((module) => {
              const moduleImage = PlaceHolderImages.find(p => p.id === module.image);
              const link = isExternalLink(module.quizSlug) ? module.quizSlug : `/quiz/${module.quizSlug}`;
              const buttonText = module.id === 'qwizwiz' ? 'Start Practicing' : 'Take Quiz';
              return (
                <Card key={module.id} className="flex flex-col overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="relative h-48 w-full p-0">
                    {moduleImage && (
                      <Image
                        src={moduleImage.imageUrl}
                        alt={moduleImage.description}
                        width={600}
                        height={400}
                        className="object-cover w-full h-full"
                        data-ai-hint={moduleImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                       <div className="p-2 bg-primary/80 rounded-full">
                          <module.icon className="h-6 w-6 text-primary-foreground" />
                       </div>
                       <CardTitle className="text-primary-foreground font-headline text-2xl">{module.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow pt-6">
                    <CardDescription>{module.description}</CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent">
                      <Link href={link}>{buttonText} <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" /></Link>
                    </Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section id="personalized-learning" className="py-12 md:py-24 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">Your Personalized Path</h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
              Let our AI guide you to the modules that best fit your interests and learning goals.
            </p>
          </div>
          <PersonalizedSuggestions />
        </div>
      </section>
    </div>
  );
}
