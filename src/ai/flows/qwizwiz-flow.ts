'use server';
/**
 * @fileOverview AI flows for the QwizWiz English speaking practice feature.
 *
 * - generateScenario - Generates a conversational scenario for the user.
 * - evaluateResponse - Evaluates the user's spoken response against the scenario.
 * - EvaluationOutput - The structured feedback returned by the evaluation flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Schema for generating a scenario
const ScenarioOutputSchema = z.object({
  scenario: z.string().describe('A short, common, real-life conversational scenario prompt for an English learner. For example: "You are at a library asking for a book." or "You are returning a faulty item to a store."'),
});

// Schema for evaluation input
const EvaluationInputSchema = z.object({
  scenario: z.string().describe('The original scenario given to the user.'),
  userResponse: z.string().describe("The user's spoken response, transcribed to text."),
});
export type EvaluationInput = z.infer<typeof EvaluationInputSchema>;


// Schema for evaluation output
const EvaluationOutputSchema = z.object({
  relevanceScore: z.number().min(0).max(100).describe("A score from 0-100 indicating how relevant the user's response was to the scenario. 100 is perfectly relevant, 0 is completely irrelevant."),
  grammarCorrection: z.string().describe("Corrects any grammatical errors in the user's response. If there are no errors, say 'Your grammar is perfect!'. Be concise."),
  betterWayToSayIt: z.string().describe("A more native, fluent, or effective way to phrase the user's response. Provide just the sentence."),
  friendlyComment: z.string().describe("A short, encouraging, and friendly remark about the user's response. Be positive and brief."),
});
export type EvaluationOutput = z.infer<typeof EvaluationOutputSchema>;


// Flow for generating a scenario
const scenarioGenerationPrompt = ai.definePrompt({
    name: 'qwizwizScenarioPrompt',
    output: { schema: ScenarioOutputSchema },
    prompt: `Generate a single, short, common, real-life conversational scenario prompt for an English learner.`,
});

const generateScenarioFlow = ai.defineFlow(
  {
    name: 'generateScenarioFlow',
    outputSchema: ScenarioOutputSchema,
  },
  async () => {
    const { output } = await scenarioGenerationPrompt();
    return output!;
  }
);
export async function generateScenario(input: {}): Promise<z.infer<typeof ScenarioOutputSchema>> {
    return generateScenarioFlow(input);
}


// Flow for evaluating the user's response
const evaluationPrompt = ai.definePrompt({
  name: 'qwizwizEvaluationPrompt',
  input: { schema: EvaluationInputSchema },
  output: { schema: EvaluationOutputSchema },
  system: `You are an expert English tutor AI named 'QwizWiz'. Your role is to provide friendly, constructive feedback on a user's spoken English response based on a given scenario. Be encouraging and helpful. Evaluate the user's response based on relevance to the scenario and grammatical correctness. Provide a better, more natural-sounding alternative. Your feedback must be in the JSON format requested.`,
  prompt: `Scenario: {{{scenario}}}

User's response: "{{{userResponse}}}"

Please evaluate the user's response and provide feedback in the specified JSON format.`,
});

const evaluateResponseFlow = ai.defineFlow(
  {
    name: 'evaluateResponseFlow',
    inputSchema: EvaluationInputSchema,
    outputSchema: EvaluationOutputSchema,
  },
  async (input) => {
    const { output } = await evaluationPrompt(input);
    return output!;
  }
);
export async function evaluateResponse(input: EvaluationInput): Promise<EvaluationOutput> {
    return evaluateResponseFlow(input);
}
