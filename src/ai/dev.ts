import { config } from 'dotenv';
config();

import '@/ai/flows/automated-video-summary.ts';
import '@/ai/flows/suggested-video-segments.ts';
import '@/ai/flows/video-content-moderation.ts';