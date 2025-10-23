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
  submittedAt: Date;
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
  deadline: Date;
  status: 'open' | 'closed' | 'composing' | 'published';
  segments: EventSegment[];
  submissions: VideoSubmission[];
  youtubeUrl?: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  joinedAt: Date;
  videoCount: number;
};

const users: Omit<User, 'videoCount'>[] = [
  { id: 'user-1', name: 'Eleanor Vance', email: 'eleanor@example.com', avatarUrl: 'https://picsum.photos/seed/avatar1/100/100', joinedAt: new Date('2023-01-15') },
  { id: 'user-2', name: 'Marcus Thorne', email: 'marcus@example.com', avatarUrl: 'https://picsum.photos/seed/avatar2/100/100', joinedAt: new Date('2023-02-20') },
  { id: 'user-3', name: 'Seraphina Moon', email: 'seraphina@example.com', avatarUrl: 'https://picsum.photos/seed/avatar3/100/100', joinedAt: new Date('2023-03-10') },
  { id: 'user-4', name: 'Julian Croft', email: 'julian@example.com', avatarUrl: 'https://picsum.photos/seed/avatar4/100/100', joinedAt: new Date('2023-04-05') },
  { id: 'user-5', name: 'Isabella Rossi', email: 'isabella@example.com', avatarUrl: 'https://picsum.photos/seed/avatar5/100/100', joinedAt: new Date('2023-05-21') },
];

const eventSegments: EventSegment[] = [
  { id: 'seg-1', title: 'Share a Funny Memory', guideText: 'Tell us a short, funny story about John. Keep it under 30 seconds!', duration: 30 },
  { id: 'seg-2', title: 'A Word of Thanks', guideText: 'Share a moment where you were grateful for John\'s friendship or help.', duration: 45 },
  { id: 'seg-3', title: 'Hopes for the Future', guideText: 'What are your wishes for John in the coming year? Share your blessings.', duration: 30 },
  { id: 'seg-4', title: 'Sing "Happy Birthday"!', guideText: 'Let\'s all sing together! Give us your best rendition of the birthday song.', duration: 20 },
];

const submissions: VideoSubmission[] = [
  { id: 'sub-1', user: users[0], segment: eventSegments[0], thumbnailUrl: 'https://picsum.photos/seed/thumb1/400/225', videoUrl: '#', status: 'approved', submittedAt: new Date('2024-07-10') },
  { id: 'sub-2', user: users[1], segment: eventSegments[0], thumbnailUrl: 'https://picsum.photos/seed/thumb2/400/225', videoUrl: '#', status: 'pending', submittedAt: new Date('2024-07-11') },
  { id: 'sub-3', user: users[2], segment: eventSegments[1], thumbnailUrl: 'https://picsum.photos/seed/thumb3/400/225', videoUrl: '#', status: 'flagged', submittedAt: new Date('2024-07-11') },
  { id: 'sub-4', user: users[3], segment: eventSegments[2], thumbnailUrl: 'https://picsum.photos/seed/thumb4/400/225', videoUrl: '#', status: 'rejected', submittedAt: new Date('2024-07-12') },
  { id: 'sub-5', user: users[0], segment: eventSegments[3], thumbnailUrl: 'https://picsum.photos/seed/thumb5/400/225', videoUrl: '#', status: 'approved', submittedAt: new Date('2024-07-13') },
  { id: 'sub-6', user: users[4], segment: eventSegments[1], thumbnailUrl: 'https://picsum.photos/seed/thumb6/400/225', videoUrl: '#', status: 'pending', submittedAt: new Date('2024-07-14') },
];

const events: Event[] = [
  {
    id: 'evt-123',
    title: 'John\'s 50th Birthday Surprise',
    description: 'A collective video gift to celebrate John turning 50! Please submit your video clips sharing a memory, a wish, or just a happy birthday message. Let\'s make this a birthday he\'ll never forget!',
    deadline: new Date('2024-07-25'),
    status: 'open',
    segments: eventSegments,
    submissions: submissions,
  },
  {
    id: 'evt-456',
    title: 'Farewell to Sarah',
    description: 'Let\'s create a video to say goodbye and good luck to Sarah as she starts her new chapter abroad. Share your favorite moments and well wishes.',
    deadline: new Date('2024-08-10'),
    status: 'open',
    segments: [
       { id: 'seg-5', title: 'Favorite Memory with Sarah', guideText: 'Share a story of a great time you had with Sarah.', duration: 40 },
       { id: 'seg-6', title: 'Words of Encouragement', guideText: 'Offer some advice or encouragement for her new adventure.', duration: 30 },
    ],
    submissions: [],
  },
   {
    id: 'evt-789',
    title: 'Community Gratitude Project',
    description: 'A video to thank our local volunteers for their tireless work. Let\'s show them our appreciation.',
    deadline: new Date('2024-06-30'),
    status: 'published',
    segments: [],
    submissions: [],
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  },
];


export const mockUsers: User[] = users.map(user => ({
  ...user,
  videoCount: submissions.filter(sub => sub.user.id === user.id).length,
}));

export const mockEvents = events;
