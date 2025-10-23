
"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Event, UserProfile } from "@/lib/data";
import { Users, Clapperboard, Video, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useCollection, useUser } from "@/firebase";
import { Skeleton } from "@/components/ui/skeleton";
import { useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboardPage() {
  const { user, loading: userLoading } = useUser();
  const router = useRouter();
  const { data: users, loading: usersLoading } = useCollection<UserProfile>('users');
  const { data: events, loading: eventsLoading } = useCollection<Event>('events');
  
  const loading = userLoading || usersLoading || eventsLoading;

  useEffect(() => {
    if (!userLoading && !user) {
      router.push('/login');
    }
  }, [user, userLoading, router]);

  const totalUsers = users.length;
  const totalEvents = events.length;
  const pendingSubmissions = useMemo(() => events.flatMap(e => e.submissions || []).filter(s => s.status === 'pending').length, [events]);
  const publishedEvents = useMemo(() => events.filter(e => e.status === 'published').length, [events]);

  const stats = [
    { title: "Total Users", value: totalUsers, icon: <Users className="h-6 w-6 text-muted-foreground" /> },
    { title: "Total Events", value: totalEvents, icon: <Clapperboard className="h-6 w-6 text-muted-foreground" /> },
    { title: "Pending Submissions", value: pendingSubmissions, icon: <Video className="h-6 w-6 text-muted-foreground" /> },
    { title: "Published Videos", value: publishedEvents, icon: <CheckCircle className="h-6 w-6 text-muted-foreground" /> },
  ];

  const recentEvents = useMemo(() => events.slice(0, 3), [events]);

  if (loading || !user) {
    return (
        <div className="space-y-8">
          <div>
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2 mt-2" />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  {stat.icon}
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-12" />
                </CardContent>
              </Card>
            ))}
          </div>
           <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Recent Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                        {Array.from({length: 3}).map((_, i) => (
                            <div key={i} className="flex items-center justify-between p-2">
                                <div>
                                    <Skeleton className="h-5 w-48 mb-2" />
                                    <Skeleton className="h-4 w-32" />
                                </div>
                                <Skeleton className="h-9 w-24" />
                            </div>
                        ))}
                  </div>
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome, Admin!</h1>
        <p className="text-muted-foreground">Here's a summary of your platform's activity.</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Recent Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {loading ? (
                Array.from({length: 3}).map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-2">
                        <div>
                            <Skeleton className="h-5 w-48 mb-2" />
                            <Skeleton className="h-4 w-32" />
                        </div>
                        <Skeleton className="h-9 w-24" />
                    </div>
                ))
            ) : (
                recentEvents.map(event => (
                <div key={event.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-secondary">
                    <div>
                    <p className="font-semibold">{event.title}</p>
                    <p className="text-sm text-muted-foreground">Deadline: {event.deadline.toDate().toLocaleDateString()}</p>
                    </div>
                    <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/events/${event.id}`}>Manage</Link>
                    </Button>
                </div>
                ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
