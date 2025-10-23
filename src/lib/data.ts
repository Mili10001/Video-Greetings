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
  user?: UserProfile;
  segment?: EventSegment;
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
  // segments are now a subcollection and not stored on the event
  youtubeUrl?: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  joinedAt: Timestamp;
  videoCount?: number; // Not in Firestore doc
  isAdmin?: boolean;
};
