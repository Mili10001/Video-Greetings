"use client";

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Event, EventSegment } from "@/lib/data"
import { ArrowLeft, Upload, Video } from "lucide-react"
import Link from "next/link"
import React, { useEffect, useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { useParams, useSearchParams } from "next/navigation";
import { useDoc } from "@/firebase"
import { Skeleton } from "@/components/ui/skeleton"
import { getDoc, doc } from "firebase/firestore";
import { useFirestore } from "@/firebase"

export default function RecordPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const eventId = params.id as string;
  const segmentId = searchParams.get('segment');
  const firestore = useFirestore();

  const { data: event, loading: eventLoading } = useDoc<Event>('events', eventId);
  const [segment, setSegment] = useState<EventSegment | null>(null);
  const [segmentLoading, setSegmentLoading] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (eventId && segmentId) {
      const getSegment = async () => {
        setSegmentLoading(true);
        const segmentRef = doc(firestore, `events/${eventId}/segments/${segmentId}`);
        const segmentDoc = await getDoc(segmentRef);
        if (segmentDoc.exists()) {
          setSegment({ id: segmentDoc.id, ...segmentDoc.data() } as EventSegment);
        } else {
          setSegment(null);
        }
        setSegmentLoading(false);
      }
      getSegment();
    }
  }, [firestore, eventId, segmentId]);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error("Camera API not supported in this browser.");
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Unsupported Browser",
          description: "Your browser does not support camera access.",
        });
        return;
      }
      
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();
  }, [toast]);

  if (eventLoading || segmentLoading) {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <Skeleton className="h-6 w-32" />
            <div className="text-center">
                <Skeleton className="h-10 w-3/4 mx-auto" />
                <Skeleton className="h-6 w-1/2 mx-auto mt-2" />
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-start">
                <Card>
                    <CardHeader><Skeleton className="h-8 w-40" /></CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-5 w-full" />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader><Skeleton className="h-8 w-32" /></CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="w-full aspect-video rounded-lg" />
                        <div className="flex gap-2">
                           <Skeleton className="h-10 w-full" />
                           <Skeleton className="h-10 w-full" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
  }

  if (!event || !segment) {
    return <div>Segment not found</div>
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Link href={`/dashboard/events/${event.id}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Back to Event
      </Link>
      
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline">Record: {segment.title}</h1>
        <p className="text-muted-foreground">Follow the guide below to record your video message.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Recording Guide</CardTitle>
            </Header>
            <CardContent className="space-y-4">
                <p className="text-lg font-semibold text-primary">"{segment.guideText}"</p>
                <p className="text-sm text-muted-foreground">
                    Try to keep your recording around <span className="font-bold">{segment.duration} seconds</span> long.
                </p>
                <p className="text-sm text-muted-foreground">
                    Find a quiet, well-lit space. Speak clearly and look directly into the camera. Most importantly, have fun!
                </p>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Your Video</CardTitle>
                <CardDescription>Record directly or upload a pre-recorded clip.</CardDescription>
            </Header>
            <CardContent className="space-y-4">
                 <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <video ref={videoRef} className="w-full aspect-video rounded-md" autoPlay muted playsInline />
                 </div>
                 { !hasCameraPermission && (
                    <Alert variant="destructive">
                      <AlertTitle>Camera Access Required</AlertTitle>
                      <AlertDescription>
                        Please allow camera access to use this feature. If you have denied permission, you may need to change it in your browser settings.
                      </AlertDescription>
                    </Alert>
                 )}
                 <div className="flex gap-2">
                    <Button className="w-full" disabled={!hasCameraPermission}>
                        <Video className="mr-2 h-4 w-4" />
                        Start Recording
                    </Button>
                    <Button variant="outline" className="w-full">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Clip
                    </Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  )
}
