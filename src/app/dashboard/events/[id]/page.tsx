"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Event, EventSegment } from "@/lib/data";
import { Clock, Video, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCollection, useDoc, useUser } from "@/firebase";
import { Skeleton } from "@/components/ui/skeleton";

export default function UserEventDetailsPage() {
  const params = useParams();
  const eventId = params.id as string;
  const { data: event, loading: eventLoading } = useDoc<Event>('events', eventId);
  const { data: segments, loading: segmentsLoading } = useCollection<EventSegment>(`events/${eventId}/segments`);
  const { user, loading: userLoading } = useUser();

  // In a real app, you would check which segments the user has already submitted.
  // This could come from a subcollection on the user document or the event's submissions.
  // For this example, we'll mock it.
  const submittedSegmentIds = ['seg-1'];

  if (eventLoading || userLoading || segmentsLoading) {
    return (
        <div className="space-y-8">
            <div>
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-6 w-1/2 mt-2" />
            </div>
             <div className="space-y-4">
                <Skeleton className="h-8 w-1/3" />
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <Card key={i}>
                            <CardHeader><Skeleton className="h-7 w-1/2" /></CardHeader>
                            <CardContent className="space-y-4">
                                <Skeleton className="h-5 w-full" />
                                <Skeleton className="h-10 w-full" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    )
  }

  if (!event) {
    return <div>Event not found</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">{event.title}</h1>
        <p className="text-muted-foreground max-w-2xl">{event.description}</p>
        <p className="text-sm mt-2 text-accent-foreground">
          Submissions close on: <span className="font-semibold">{event.deadline.toDate().toLocaleDateString()}</span>
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold font-headline">Recording Segments</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {segments?.map((segment) => {
            const isSubmitted = submittedSegmentIds.includes(segment.id);
            return (
              <Card key={segment.id} className={isSubmitted ? "bg-secondary" : ""}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{segment.title}</span>
                    {isSubmitted && <CheckCircle className="h-5 w-5 text-green-500" />}
                  </CardTitle>
                  <div className="text-sm text-muted-foreground flex items-center gap-2 pt-2">
                    <Clock className="h-4 w-4" /> 
                    <span>{segment.duration} seconds</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{segment.guideText}</p>
                  <Button asChild className="w-full mt-4" disabled={isSubmitted}>
                    <Link href={`/dashboard/events/${event.id}/record?segment=${segment.id}`}>
                      {isSubmitted ? "Submitted" : "Record Video"}
                      {!isSubmitted && <Video className="ml-2 h-4 w-4" />}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
