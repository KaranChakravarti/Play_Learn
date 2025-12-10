'use server';

/**
 * @fileOverview Provides personalized learning path suggestions based on user progress and interests.
 *
 * - getPersonalizedSuggestions - A function that returns personalized learning module suggestions.
 * - PersonalizedSuggestionsInput - The input type for the getPersonalizedSuggestions function.
 * - PersonalizedSuggestionsOutput - The return type for the getPersonalizedSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSuggestionsInputSchema = z.object({
  userProgress: z
    .array(z.string())
    .describe('List of modules the user has completed.'),
  userInterests: z
    .array(z.string())
    .describe('List of topics the user is interested in.'),
  availableModules: z
    .array(z.string())
    .describe('List of all available learning modules.'),
});
export type PersonalizedSuggestionsInput = z.infer<
  typeof PersonalizedSuggestionsInputSchema
>;

const PersonalizedSuggestionsOutputSchema = z.object({
  suggestedModules: z
    .array(z.string())
    .describe(
      'List of learning modules suggested for the user based on their progress and interests.'
    ),
});
export type PersonalizedSuggestionsOutput = z.infer<
  typeof PersonalizedSuggestionsOutputSchema
>;

export async function getPersonalizedSuggestions(
  input: PersonalizedSuggestionsInput
): Promise<PersonalizedSuggestionsOutput> {
  return personalizedSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedSuggestionsPrompt',
  input: {schema: PersonalizedSuggestionsInputSchema},
  output: {schema: PersonalizedSuggestionsOutputSchema},
  prompt: `You are an AI learning assistant. Recommend 3 learning modules from the following list that the user has not completed yet, and which match the user's interests. 

Do not suggest modules the user has already completed.

Available Modules: {{{availableModules}}}
User Progress: {{{userProgress}}}
User Interests: {{{userInterests}}}`,
});

const personalizedSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedSuggestionsFlow',
    inputSchema: PersonalizedSuggestionsInputSchema,
    outputSchema: PersonalizedSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
