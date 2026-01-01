'use server';
/**
 * @fileOverview An AI-powered tool that checks and recommends useful external tools from other services.
 *
 * - checkExternalTools - A function that handles the external tool checking process.
 * - CheckExternalToolsInput - The input type for the checkExternalTools function.
 * - CheckExternalToolsOutput - The return type for the checkExternalTools function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckExternalToolsInputSchema = z.object({
  developerNeeds: z.string().describe('The specific needs or problems the developer is trying to solve.'),
  currentToolbox: z.string().optional().describe('A description of the developer\'s current toolbox, if any.'),
});
export type CheckExternalToolsInput = z.infer<typeof CheckExternalToolsInputSchema>;

const CheckExternalToolsOutputSchema = z.object({
  suggestedTools: z.array(z.string()).describe('A list of external tools that could be useful for the developer.'),
  reasoning: z.string().describe('The AI\'s reasoning for suggesting these tools.'),
});
export type CheckExternalToolsOutput = z.infer<typeof CheckExternalToolsOutputSchema>;

export async function checkExternalTools(input: CheckExternalToolsInput): Promise<CheckExternalToolsOutput> {
  return checkExternalToolsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkExternalToolsPrompt',
  input: {schema: CheckExternalToolsInputSchema},
  output: {schema: CheckExternalToolsOutputSchema},
  prompt: `You are an AI assistant that helps developers discover useful external tools to improve their workflows.

  A developer has the following needs or problems: {{{developerNeeds}}}

  Optionally, here is a description of their current toolbox: {{{currentToolbox}}}

  Based on this information, suggest a list of external tools that could be helpful. Explain your reasoning for each suggestion.

  Format the output as a JSON object with "suggestedTools" (an array of tool names) and "reasoning" (your explanation).
  `,
});

const checkExternalToolsFlow = ai.defineFlow(
  {
    name: 'checkExternalToolsFlow',
    inputSchema: CheckExternalToolsInputSchema,
    outputSchema: CheckExternalToolsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
