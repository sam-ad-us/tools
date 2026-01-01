// Define types for user data and tool suggestions
"use server";
/**
 * @fileOverview An AI agent that suggests new tools based on user activity and preferences.
 *
 * - suggestNewToolsBasedOnUser - A function that suggests new digital tools for the platform based on user activity and preferences.
 * - SuggestNewToolsBasedOnUserInput - The input type for the suggestNewToolsBasedOnUser function.
 * - SuggestNewToolsBasedOnUserOutput - The return type for the suggestNewToolsBasedOnUser function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const SuggestNewToolsBasedOnUserInputSchema = z.object({
  userActivity: z.string().describe('A description of the user\'s recent activity on the platform, including the tools they have used and the categories they have browsed.'),
  userPreferences: z.string().describe('A description of the user\'s stated preferences and interests related to digital tools.'),
  currentTools: z.string().describe('A list of the tools currently available on the platform.'),
});

export type SuggestNewToolsBasedOnUserInput = z.infer<typeof SuggestNewToolsBasedOnUserInputSchema>;

// Define the output schema
const SuggestNewToolsBasedOnUserOutputSchema = z.object({
  suggestedTools: z.array(
    z.object({
      toolName: z.string().describe('The name of the suggested tool.'),
      toolDescription: z.string().describe('A brief description of the suggested tool and its functionality.'),
      category: z.string().describe('The category that the suggested tool belongs to.'),
      reasoning: z.string().describe('Explanation for why the tool would be valuable to the user, based on their activity and preferences.'),
    })
  ).describe('A list of suggested tools, tailored to the user\'s activity and preferences.'),
});

export type SuggestNewToolsBasedOnUserOutput = z.infer<typeof SuggestNewToolsBasedOnUserOutputSchema>;

// Define the prompt
const suggestNewToolsBasedOnUserPrompt = ai.definePrompt({
  name: 'suggestNewToolsBasedOnUserPrompt',
  input: { schema: SuggestNewToolsBasedOnUserInputSchema },
  output: { schema: SuggestNewToolsBasedOnUserOutputSchema },
  prompt: `You are an expert digital tool curator. Your goal is to suggest new tools for a digital platform based on user activity and preferences.

Here is the user\'s recent activity on the platform:
{{userActivity}}

Here are the user\'s stated preferences and interests:
{{userPreferences}}

Here are the tools that are currently available on the platform:
{{currentTools}}

Based on this information, suggest new tools that would be valuable to the user. Provide a brief description of each tool, the category it belongs to, and an explanation for why it would be valuable to the user. Focus on tools that are not already available on the platform.

Format your response as a JSON array of tool suggestions, each with toolName, toolDescription, category, and reasoning fields.

Ensure that suggested tools complement the existing tools and address potential gaps in functionality.
`, // Modified prompt here
});

// Define the flow
const suggestNewToolsBasedOnUserFlow = ai.defineFlow(
  {
    name: 'suggestNewToolsBasedOnUserFlow',
    inputSchema: SuggestNewToolsBasedOnUserInputSchema,
    outputSchema: SuggestNewToolsBasedOnUserOutputSchema,
  },
  async (input) => {
    const { output } = await suggestNewToolsBasedOnUserPrompt(input);
    return output!;
  }
);

// Export the flow and types
export async function suggestNewToolsBasedOnUser(input: SuggestNewToolsBasedOnUserInput): Promise<SuggestNewToolsBasedOnUserOutput> {
  return suggestNewToolsBasedOnUserFlow(input);
}
