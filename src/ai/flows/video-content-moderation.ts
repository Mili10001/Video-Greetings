'use server';
/**
 * @fileOverview This file defines a Genkit flow for moderating video content.
 *
 * - moderateVideoContent - An asynchronous function that moderates video content.
 * - ModerateVideoContentInput - The input type for the moderateVideoContent function, which includes the video data URI.
 * - ModerateVideoContentOutput - The output type for the moderateVideoContent function, indicating whether the video is safe.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateVideoContentInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      'A video as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type ModerateVideoContentInput = z.infer<typeof ModerateVideoContentInputSchema>;

const ModerateVideoContentOutputSchema = z.object({
  isSafe: z
    .boolean()
    .describe('Whether the video content is safe and appropriate.'),
  flaggedCategories: z.array(
    z.string().describe('Categories flagged as potentially inappropriate.')
  ).
  optional(),
  reason: z.string().optional().describe('Reason for flagging the video, if any.'),
});
export type ModerateVideoContentOutput = z.infer<typeof ModerateVideoContentOutputSchema>;

export async function moderateVideoContent(
  input: ModerateVideoContentInput
): Promise<ModerateVideoContentOutput> {
  return moderateVideoContentFlow(input);
}

const moderateVideoContentPrompt = ai.definePrompt({
  name: 'moderateVideoContentPrompt',
  input: {schema: ModerateVideoContentInputSchema},
  output: {schema: ModerateVideoContentOutputSchema},
  prompt: `You are an AI content moderator for a video greeting application.

  Your task is to determine if the video content is safe and appropriate for all audiences.
  Examine the video provided and assess it for any inappropriate content, including but not limited to hate speech, violence, harassment, and sexually explicit material.

  Respond with a JSON object indicating whether the video is safe (isSafe: boolean).
  If the video is not safe, provide specific categories that were flagged (flaggedCategories: string[]) and a reason for the rejection (reason: string).

  Here is the video to evaluate:
  {{media url=videoDataUri}}
  `,
});

const moderateVideoContentFlow = ai.defineFlow(
  {
    name: 'moderateVideoContentFlow',
    inputSchema: ModerateVideoContentInputSchema,
    outputSchema: ModerateVideoContentOutputSchema,
  },
  async input => {
    const {output} = await moderateVideoContentPrompt(input);
    return output!;
  }
);
