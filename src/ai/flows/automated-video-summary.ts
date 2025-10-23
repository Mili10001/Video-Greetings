'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a summary of a video using AI.
 *
 * - generateVideoSummary - An async function that takes video data URI as input and returns a video summary.
 * - VideoSummaryInput - The input type for the generateVideoSummary function.
 * - VideoSummaryOutput - The output type for the generateVideoSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VideoSummaryInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      'A video, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type VideoSummaryInput = z.infer<typeof VideoSummaryInputSchema>;

const VideoSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the video content.'),
});
export type VideoSummaryOutput = z.infer<typeof VideoSummaryOutputSchema>;

export async function generateVideoSummary(input: VideoSummaryInput): Promise<VideoSummaryOutput> {
  return videoSummaryFlow(input);
}

const videoSummaryPrompt = ai.definePrompt({
  name: 'videoSummaryPrompt',
  input: {schema: VideoSummaryInputSchema},
  output: {schema: VideoSummaryOutputSchema},
  prompt: `You are an expert video summarizer.  Please watch the following video and generate a short summary of its content.
  Video: {{media url=videoDataUri}}`,
});

const videoSummaryFlow = ai.defineFlow(
  {
    name: 'videoSummaryFlow',
    inputSchema: VideoSummaryInputSchema,
    outputSchema: VideoSummaryOutputSchema,
  },
  async input => {
    const {output} = await videoSummaryPrompt(input);
    return output!;
  }
);
