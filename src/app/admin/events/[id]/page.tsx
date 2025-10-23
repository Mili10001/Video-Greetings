"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Event, VideoSubmission, UserProfile, EventSegment } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Check, ThumbsDown, ThumbsUp, Youtube, AlertTriangle, MoreHorizontal, PlayCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useParams } from "next/navigation";
import { useCollection, useDoc } from "@/firebase";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { doc, getDoc, getFirestore } from "firebase/firestore";

type EnrichedSubmission = VideoSubmission & {
  user?: UserProfile;
  segment?: EventSegment;
};

export default function EventDetailsPage() {
  const params = useParams();
  const eventId = params.id as string;
  const { data: event, loading: eventLoading } = useDoc<Event>('events', eventId);
  const { data: segments, loading: segmentsLoading } = useCollection<EventSegment>(`events/${eventId}/segments`);
  const { data: submissions, loading: submissionsLoading } = useCollection<VideoSubmission>(`events/${eventId}/submissions`);

  const [enrichedSubmissions, setEnrichedSubmissions] = useState<EnrichedSubmission[]>([]);
  const [enriching, setEnriching] = useState(true);
  const firestore = getFirestore();

  useEffect(() => {
    if (!submissionsLoading && !segmentsLoading && submissions.length > 0) {
      const enrich = async () => {
        setEnriching(true);
        const enriched = await Promise.all(submissions.map(async (sub) => {
          let user: UserProfile | undefined = undefined;
          
          if (sub.userId) {
            const userDoc = await getDoc(doc(firestore, 'users', sub.userId));
            if (userDoc.exists()) {
              user = { id: userDoc.id, ...userDoc.data() } as UserProfile;
            }
          }

          const segment = segments.find(s => s.id === sub.segmentId);

          return { ...sub, user, segment };
        }));
        setEnrichedSubmissions(enriched);
        setEnriching(false);
      }
      enrich();
    } else if (!submissionsLoading) {
      setEnriching(false);
    }
  }, [submissions, segments, submissionsLoading, segmentsLoading, firestore]);

  const getStatusVariant = (status: VideoSubmission['status']) => {
    switch (status) {
      case 'approved': return 'default';
      case 'rejected': return 'secondary';
      case 'pending': return 'outline';
      case 'flagged': return 'destructive';
      default: return 'default';
    }
  };

  const loading = eventLoading || submissionsLoading || enriching || segmentsLoading;

  if (eventLoading) {
    return (
        <div className="space-y-8">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Card>
                <CardHeader><Skeleton className="h-8 w-48" /></CardHeader>
                <CardContent><Skeleton className="h-40 w-full" /></CardContent>
            </Card>
        </div>
    )
  }

  if (!event) {
    return <div>Event not found</div>;
  }

  const approvedSubmissions = submissions.filter(s => s.status === 'approved').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">{event.title}</h1>
        <p className="text-muted-foreground max-w-2xl">{event.description}</p>
      </div>

      <Tabs defaultValue="submissions">
        <TabsList>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
          <TabsTrigger value="compose">Compose & Publish</TabsTrigger>
        </TabsList>

        <TabsContent value="submissions">
          <Card>
            <CardHeader>
              <CardTitle>Video Submissions</CardTitle>
              <CardDescription>Review and approve clips from participants.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Participant</TableHead>
                    <TableHead>Segment</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                     Array.from({ length: 3 }).map((_, i) => (
                        <TableRow key={i}>
                          <TableCell><div className="flex items-center gap-2"><Skeleton className="h-10 w-10 rounded-full" /><Skeleton className="h-5 w-24" /></div></TableCell>
                          <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                          <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                          <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                          <TableCell className="text-right"><Skeleton className="h-8 w-8 float-right" /></TableCell>
                        </TableRow>
                      ))
                  ) : (
                    enrichedSubmissions.map((sub) => (
                        <TableRow key={sub.id}>
                        <TableCell className="flex items-center gap-2">
                            <Avatar>
                            <AvatarImage src={sub.user?.avatarUrl} />
                            <AvatarFallback>{sub.user?.name?.charAt(0) ?? 'U'}</AvatarFallback>
                            </Avatar>
                            {sub.user?.name ?? 'Unknown User'}
                        </TableCell>
                        <TableCell>{sub.segment?.title ?? 'Unknown Segment'}</TableCell>
                        <TableCell>
                            <Badge variant={getStatusVariant(sub.status)} className="capitalize">
                                {sub.status === 'flagged' && <AlertTriangle className="mr-1 h-3 w-3" />}
                                {sub.status}
                            </Badge>
                        </TableCell>
                        <TableCell>{sub.submittedAt.toDate().toLocaleDateString()}</TableCell>
                        <TableCell className="text-right">
                            <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem><PlayCircle className="mr-2 h-4 w-4" />Preview</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-green-600"><ThumbsUp className="mr-2 h-4 w-4" />Approve</DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600"><ThumbsDown className="mr-2 h-4 w-4" />Reject</DropdownMenuItem>
                            </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                        </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compose">
          <Card>
            <CardHeader>
              <CardTitle>Compose Final Video</CardTitle>
              <CardDescription>Combine approved clips into the final video greeting.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="p-4 bg-secondary rounded-lg">
                    <p><span className="font-bold">{approvedSubmissions}</span> approved clips ready for composition.</p>
                </div>

                <div className="space-y-4">
                    <h3 className="font-semibold font-headline">Video Settings</h3>
                    <p className="text-sm text-muted-foreground">Background music and transition settings will be available here.</p>
                </div>

                {event.status === 'published' && event.youtubeUrl ? (
                    <div className="space-y-4">
                        <h3 className="font-semibold font-headline">Video Published!</h3>
                        <div className="flex items-center gap-2 p-4 border rounded-lg">
                            <Check className="h-6 w-6 text-green-500" />
                            <p>Your video has been composed and published.</p>
                            <Button asChild size="sm" className="ml-auto">
                                <a href={event.youtubeUrl} target="_blank" rel="noopener noreferrer">
                                <Youtube className="mr-2 h-4 w-4" /> View on YouTube
                                </a>
                            </Button>
                        </div>
                    </div>
                ): (
                     <div className="flex justify-end gap-2">
                        <Button>Compose Video</Button>
                        <Button variant="outline">Publish to YouTube</Button>
                    </div>
                )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
