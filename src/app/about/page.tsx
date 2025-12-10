import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const teamMembers = [
    { name: 'Vidhyadhar', role: 'Team Leader' },
    { name: 'Aayan', role: 'Member' },
    { name: 'Sangeetha', role: 'Member' },
    { name: 'Maheen', role: 'Presentation' },
    { name: 'Ashish', role: 'Member' },
    { name: 'Karan', role: 'Member' },
    { name: 'Saleem', role: 'Documentary' },
];

export default function AboutPage() {
    const aboutImage = PlaceHolderImages.find(p => p.id === 'about-team');
    return (
        <div className="container py-12 px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-4">
                    <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">About the Project</h1>
                    <p className="text-muted-foreground md:text-xl">
                        "Play &amp; Learn" is an edutainment platform developed as a college project for IBM by students of Dr. Br. Ambedkar College, Hyderabad.
                    </p>
                    <p className="text-muted-foreground">
                        Our goal is to create an engaging and interactive learning experience that combines education with entertainment. By leveraging modern web technologies and AI, we aim to provide personalized learning paths that adapt to each user's pace and interests. This project showcases our skills in software development, project management, and creative design.
                    </p>
                </div>
                <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-lg">
                   {aboutImage && (
                     <Image
                        src={aboutImage.imageUrl}
                        alt={aboutImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={aboutImage.imageHint}
                      />
                   )}
                </div>
            </div>

            <div className="mt-24">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">Meet the Team</h2>
                    <p className="max-w-[700px] mx-auto mt-4 text-muted-foreground md:text-xl">
                        The dedicated students behind the "Play &amp; Learn" project.
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {teamMembers.map((member) => (
                        <Card key={member.name} className="text-center">
                            <CardHeader>
                                <Avatar className="mx-auto h-24 w-24 mb-4 border-4 border-primary/20">
                                    <AvatarFallback className="text-3xl bg-secondary">{member.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <CardTitle className="font-headline">{member.name}</CardTitle>
                                <CardDescription>{member.role}</CardDescription>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
