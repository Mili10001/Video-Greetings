import { Timestamp } from "firebase/firestore";

export type VideoSubmission = {
  id: string;
  userId: string;
  segmentId: string;
  thumbnailUrl: string;
  videoUrl: string;
  status: 'approved' | 'rejected' | 'pending' | 'flagged';
  submittedAt: Timestamp;
  // Enriched data, not in Firestore doc
  user?: {
    id: string;
    name: string;
    avatarUrl: string;
  };
  segment?: {
    id: string;
    title: string;
  };
};

export type EventSegment = {
  id: string;
  title: string;
  guideText: string;
  duration: number; // in seconds
};

export type Event = {
  id: string;
  title: string;
  description: string;
  deadline: Timestamp;
  status: 'open' | 'closed' | 'composing' | 'published';
  segments: EventSegment[];
  submissions?: VideoSubmission[]; // This is likely a subcollection, so it might not be here.
  youtubeUrl?: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  joinedAt: Timestamp;
  videoCount?: number; // Not in Firestore doc
};
