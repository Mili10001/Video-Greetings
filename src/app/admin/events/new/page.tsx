
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarIcon, PlusCircle, Sparkles, Trash2 } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import React, { useEffect } from "react"
import Link from "next/link"
import { useFirestore, useUser } from "@/firebase"
import { addDoc, collection, Timestamp, doc, writeBatch } from "firebase/firestore"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import type { EventSegment } from "@/lib/data"
import { generateVideoSegments } from "@/ai/flows/suggested-video-segments"

export default function NewEventPage() {
  const [title, setTitle] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [date, setDate] = React.useState<Date>()
  const [segments, setSegments] = React.useState<Partial<EventSegment>[]>([
    { title: "", guideText: "", duration: 30 }
  ]);
  const [loading, setLoading] = React.useState(false)
  const [suggesting, setSuggesting] = React.useState(false);

  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading: userLoading } = useUser();

  useEffect(() => {
    // If the user check is done and there's no user, redirect to login.
    if (!userLoading && !user) {
      router.push('/login');
    }
  }, [user, userLoading, router]);

  const handleSegmentChange = (index: number, field: keyof EventSegment, value: string | number) => {
    const newSegments = [...segments];
    const segment = newSegments[index];
    if (segment) {
        (segment[field] as any) = value;
        setSegments(newSegments);
    }
  };

  const addSegment = () => {
    setSegments([...segments, { title: "", guideText: "", duration: 30 }]);
  };

  const removeSegment = (index: number) => {
    const newSegments = segments.filter((_, i) => i !== index);
    setSegments(newSegments);
  };
  
  const handleSuggestSegments = async () => {
    if (!description) {
        toast({
            variant: "destructive",
            title: "Description is empty",
            description: "Please write an event description before suggesting segments.",
        });
        return;
    }
    setSuggesting(true);
    try {
        const result = await generateVideoSegments({ eventDescription: description, numberOfSegments: 3 });
        setSegments(result);
        toast({
            title: "Segments Suggested!",
            description: "AI has generated some segment ideas for you.",
        });
    } catch (error) {
        console.error("Error suggesting segments:", error);
        toast({
            variant: "destructive",
            title: "AI Error",
            description: "Could not suggest video segments at this time.",
        });
    } finally {
        setSuggesting(false);
    }
  }


  const handleCreateEvent = async () => {
    if (!title || !description || !date || segments.some(s => !s.title || !s.guideText || !s.duration)) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please fill out all event details and segment information.",
        });
        return;
    }
    setLoading(true);
    try {
        // Create the main event document first
        const eventDocRef = await addDoc(collection(firestore, "events"), {
            title,
            description,
            deadline: Timestamp.fromDate(date),
            status: 'open',
        });
        
        // Then, create a batch write to add all segments to the subcollection
        const batch = writeBatch(firestore);
        segments.forEach(segmentData => {
            const segmentRef = doc(collection(firestore, `events/${eventDocRef.id}/segments`));
            batch.set(segmentRef, {
                title: segmentData.title,
                guideText: segmentData.guideText,
                duration: segmentData.duration,
            });
        });

        await batch.commit();

        toast({
            title: "Event Created!",
            description: "Your new event has been created successfully.",
        });
        router.push("/admin/events");
    } catch (error) {
        console.error("Error creating event:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "There was a problem creating your event.",
        });
    } finally {
        setLoading(false);
    }
  }

  // While checking for user, can show a loading state or nothing
  if (userLoading || !user) {
    return (
        <div className="flex justify-center items-center h-screen">
            <p>Loading...</p>
        </div>
    );
  }

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline">Create a New Event</h1>
        <p className="text-muted-foreground">
          Set up a new video greeting project for your community.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Event Details</CardTitle>
          <CardDescription>Fill in the information for your new event.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Event Title</Label>
            <Input id="title" placeholder="e.g., John's 50th Birthday Surprise" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Event Description</Label>
            <Textarea id="description" placeholder="Describe the purpose of this video greeting project." value={description} onChange={(e) => setDescription(e.target.value)}/>
          </div>
          <div className="space-y-2">
            <Label htmlFor="deadline">Submission Deadline</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Recording Segments</CardTitle>
                    <CardDescription>Define the prompts for participants to record.</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={handleSuggestSegments} disabled={suggesting}>
                    <Sparkles className="mr-2 h-4 w-4" />
                    {suggesting ? 'Suggesting...' : 'Suggest Segments'}
                </Button>
            </div>
        </CardHeader>
        <CardContent className="space-y-6">
            {segments.map((segment, index) => (
                <div key={index} className="space-y-4 p-4 border rounded-lg relative">
                     <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => removeSegment(index)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                     </Button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor={`segment-title-${index}`}>Segment Title</Label>
                            <Input id={`segment-title-${index}`} value={segment.title} onChange={e => handleSegmentChange(index, 'title', e.target.value)} placeholder="e.g., Happy Memories" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor={`segment-duration-${index}`}>Duration (seconds)</Label>
                            <Input id={`segment-duration-${index}`} type="number" value={segment.duration} onChange={e => handleSegmentChange(index, 'duration', parseInt(e.target.value))} placeholder="e.g., 30" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor={`segment-guide-${index}`}>Guide Text / Prompt</Label>
                        <Textarea id={`segment-guide-${index}`} value={segment.guideText} onChange={e => handleSegmentChange(index, 'guideText', e.target.value)} placeholder="e.g., Share a favorite memory you have with John." />
                    </div>
                </div>
            ))}
            <Button variant="outline" className="w-full" onClick={addSegment}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Segment
            </Button>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline" asChild><Link href="/admin/events">Cancel</Link></Button>
        <Button onClick={handleCreateEvent} disabled={loading || userLoading}>
        {loading ? "Creating..." : "Create Event"}
        </Button>
      </div>
    </div>
  )
}
