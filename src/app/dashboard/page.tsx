"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Event } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCollection, useUser } from "@/firebase";
import { Skeleton } from "@/components/ui/skeleton";

export default function UserDashboardPage() {
  const { user, loading: userLoading } = useUser();
  // In a real app, you'd have a more sophisticated way to get user-specific events
  // e.g., a subcollection on the user document, or a query on the events collection.
  // For now, we'll fetch all events and let the user see them.
  const { data: events, loading: eventsLoading } = useCollection<Event>('events');

  if (userLoading || eventsLoading) {
    return (
      <div className="space-y-8">
        <div>
          <Skeleton className="h-10 w-1/2" />
          <Skeleton className="h-6 w-3/4 mt-2" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardHeader><Skeleton className="h-8 w-3/4" /></CardHeader>
              <CardContent><Skeleton className="h-5 w-1/2" /></CardContent>
              <CardFooter><Skeleton className="h-10 w-full" /></CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome Back, {user?.displayName || 'User'}!</h1>
        <p className="text-muted-foreground">Here are the available video projects.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <Card key={event.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{event.title}</CardTitle>
              <CardDescription>{event.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
               <p className="text-sm text-muted-foreground">
                   Deadline: <span className="font-medium text-foreground">{event.deadline.toDate().toLocaleDateString()}</span> ({formatDistanceToNow(event.deadline.toDate(), { addSuffix: true })})
               </p>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href={`/dashboard/events/${event.id}`}>
                  Contribute Video <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
         <Card className="flex flex-col items-center justify-center border-dashed">
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">Join another event?</CardTitle>
                <CardDescription>Enter an event code to join a new video project.</CardDescription>
            </CardHeader>
            <CardContent className="w-full">
                <Button variant="outline" className="w-full">Join an Event</Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
