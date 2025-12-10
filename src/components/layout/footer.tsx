import Link from 'next/link';
import { BookOpenCheck } from 'lucide-react';

const teamMembers = [
    { name: 'Vidhyadhar', role: 'Team Leader' },
    { name: 'Aayan', role: 'Member' },
    { name: 'Sangeetha', role: 'Member' },
    { name: 'Maheen', role: 'Presentation' },
    { name: 'Ashish', role: 'Member' },
    { name: 'Karan', role: 'Member' },
    { name: 'Saleem', role: 'Documentary' },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center space-x-2">
                <BookOpenCheck className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline text-lg">
                    Play &amp; Learn
                </span>
            </Link>
            <p className="text-sm">
              An Edutainment Hub college project for IBM.
            </p>
            <p className="text-xs text-muted-foreground">
              Dr Br Ambedkar College Hyderabad
            </p>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-semibold font-headline tracking-tight mb-4">Our Team</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-2 text-sm">
              {teamMembers.map((member) => (
                <div key={member.name} className="flex flex-col">
                  <span className="font-medium">{member.name}</span>
                  <span className="text-muted-foreground text-xs">{member.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Play &amp; Learn Team. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
