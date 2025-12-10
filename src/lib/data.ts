import type { LucideIcon } from 'lucide-react';
import { Atom, BrainCircuit, Code2, Landmark, Sparkles } from 'lucide-react';

export type LearningModule = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  quizSlug: string;
};

export const learningModules: LearningModule[] = [
  {
    id: 'math',
    title: 'Mathematics',
    description: 'Explore the world of numbers, patterns, and logic. Sharpen your problem-solving skills with our math challenges.',
    icon: BrainCircuit,
    image: 'module-math',
    quizSlug: 'mathematics-quiz'
  },
  {
    id: 'science',
    title: 'Science',
    description: 'Uncover the secrets of the universe, from the smallest atom to the largest galaxy. A journey of discovery awaits.',
    icon: Atom,
    image: 'module-science',
    quizSlug: 'science-quiz'
  },
  {
    id: 'history',
    title: 'History',
    description: 'Travel back in time and witness the events that shaped our world. Learn from the past to understand the present.',
    icon: Landmark,
    image: 'module-history',
    quizSlug: 'history-quiz'
  },
  {
    id: 'programming',
    title: 'Programming',
    description: 'Learn the language of computers. Build your own apps, games, and websites with our coding tutorials.',
    icon: Code2,
    image: 'module-programming',
    quizSlug: 'programming-quiz'
  },
  {
    id: 'qwizwiz',
    title: 'QwizWiz',
    description: 'Practice your English speaking skills with an AI-powered coach. Get instant feedback on your pronunciation and grammar.',
    icon: Sparkles,
    image: 'module-qwizwiz',
    quizSlug: '/qwizwiz'
  }
];

export const allAvailableModules = learningModules.map(m => m.title);
export const userInterestsOptions = ['Technology', 'Science', 'History', 'Arts', 'Business', 'Languages'];

export type Question = {
  questionText: string;
  options: string[];
  correctAnswer: string;
};

export type Quiz = {
  slug: string;
  title:string;
  questions: Question[];
};

export const quizzes: Quiz[] = [
    {
        slug: 'mathematics-quiz',
        title: 'Mathematics Quiz',
        questions: [
            { questionText: 'What is 2 + 2?', options: ['3', '4', '5', '6'], correctAnswer: '4' },
            { questionText: 'What is the value of Pi (to 2 decimal places)?', options: ['3.12', '3.14', '3.16', '3.18'], correctAnswer: '3.14' },
            { questionText: 'What is 5 multiplied by 8?', options: ['35', '40', '45', '50'], correctAnswer: '40' },
        ]
    },
    {
        slug: 'science-quiz',
        title: 'Science Quiz',
        questions: [
            { questionText: 'What is the chemical symbol for water?', options: ['H2O', 'CO2', 'O2', 'NaCl'], correctAnswer: 'H2O' },
            { questionText: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter', 'Saturn'], correctAnswer: 'Mars' },
            { questionText: 'What force keeps us on the ground?', options: ['Magnetism', 'Friction', 'Gravity', 'Tension'], correctAnswer: 'Gravity' },
        ]
    },
    {
        slug: 'history-quiz',
        title: 'History Quiz',
        questions: [
            { questionText: 'Who was the first President of the United States?', options: ['Abraham Lincoln', 'Thomas Jefferson', 'George Washington', 'John Adams'], correctAnswer: 'George Washington' },
            { questionText: 'In which year did World War II end?', options: ['1942', '1945', '1950', '1939'], correctAnswer: '1945' },
            { questionText: 'The Renaissance began in which country?', options: ['France', 'Spain', 'Italy', 'England'], correctAnswer: 'Italy' },
        ]
    },
    {
        slug: 'programming-quiz',
        title: 'Programming Quiz',
        questions: [
            { questionText: 'What does HTML stand for?', options: ['HyperText Markup Language', 'High-Level Text Language', 'Hyperlink and Text Markup Language', 'Home Tool Markup Language'], correctAnswer: 'HyperText Markup Language' },
            { questionText: 'Which language is primarily used for styling web pages?', options: ['HTML', 'JavaScript', 'Python', 'CSS'], correctAnswer: 'CSS' },
            { questionText: 'What is a loop that never ends called?', options: ['A for loop', 'A while loop', 'An infinite loop', 'A do-while loop'], correctAnswer: 'An infinite loop' },
        ]
    },
];
