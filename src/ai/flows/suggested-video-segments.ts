'use server';

/**
 * @fileOverview Generates suggested video recording segments with text guides using AI.
 *
 * - generateVideoSegments - A function that generates video segments.
 * - VideoSegmentsInput - The input type for the generateVideoSegments function.
 * - VideoSegmentsOutput - The return type for the generateVideoSegments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VideoSegmentsInputSchema = z.object({
  eventDescription: z.string().describe('The description of the event for which video segments are to be generated.'),
  numberOfSegments: z.number().describe('The number of video segments to generate.'),
});
export type VideoSegmentsInput = z.infer<typeof VideoSegmentsInputSchema>;

const VideoSegmentsOutputSchema = z.array(
  z.object({
    title: z.string().describe('The title of the video segment.'),
    guideText: z.string().describe('The guide text for the video segment.'),
    duration: z.number().describe('The duration of the video segment in seconds.'),
  })
);
export type VideoSegmentsOutput = z.infer<typeof VideoSegmentsOutputSchema>;

export async function generateVideoSegments(input: VideoSegmentsInput): Promise<VideoSegmentsOutput> {
  return generateVideoSegmentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'videoSegmentsPrompt',
  input: {schema: VideoSegmentsInputSchema},
  output: {schema: VideoSegmentsOutputSchema},
  prompt: `You are an expert video content creator. Your task is to generate video segments for a group video project based on the event description provided.

Event Description: {{{eventDescription}}}
Number of Segments: {{{numberOfSegments}}}

Generate video segments with a title, guide text, and suggested duration (in seconds) for each segment. The segments should be engaging and relevant to the event description. Ensure that the total duration for all segments doesn't exceed 300 seconds.

Output should be in JSON format and follow this schema:
${JSON.stringify(VideoSegmentsOutputSchema)}`,
});

const generateVideoSegmentsFlow = ai.defineFlow(
  {
    name: 'generateVideoSegmentsFlow',
    inputSchema: VideoSegmentsInputSchema,
    outputSchema: VideoSegmentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
