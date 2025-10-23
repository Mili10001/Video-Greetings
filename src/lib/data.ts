import { Timestamp } from "firebase/firestore";

export type VideoSubmission = {
  id: string;
  user: {
    id: string;
    name: string;
    avatarUrl: string;
  };
  segment: {
    id: string;
    title: string;
  };
  thumbnailUrl: string;
  videoUrl: string;
  status: 'approved' | 'rejected' | 'pending' | 'flagged';
  submittedAt: Timestamp;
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
  submissions: VideoSubmission[];
  youtubeUrl?: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  joinedAt: Timestamp;
  videoCount: number;
};
