"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { mockEvents } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function UserDashboardPage() {
  const userEvents = mockEvents.slice(0, 2); // Mock: user is part of first two events
  const [eventDeadlines, setEventDeadlines] = useState<{[key: string]: {local: string, relative: string}}>({});

  useEffect(() => {
    const deadlines: {[key: string]: {local: string, relative: string}} = {};
    userEvents.forEach(event => {
      deadlines[event.id] = {
        local: new Date(event.deadline).toLocaleDateString(),
        relative: formatDistanceToNow(new Date(event.deadline), { addSuffix: true })
      };
    });
    setEventDeadlines(deadlines);
  }, [userEvents]);


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome Back!</h1>
        <p className="text-muted-foreground">Here are the video projects you're a part of.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {userEvents.map((event) => (
          <Card key={event.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{event.title}</CardTitle>
              <CardDescription>{event.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
               {eventDeadlines[event.id] && (
                <p className="text-sm text-muted-foreground">
                    Deadline: <span className="font-medium text-foreground">{eventDeadlines[event.id].local}</span> ({eventDeadlines[event.id].relative})
                </p>
              )}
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
