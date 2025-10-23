"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import React from "react"
import Link from "next/link"
import { useFirestore } from "@/firebase"
import { addDoc, collection, Timestamp } from "firebase/firestore"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export default function NewEventPage() {
  const [title, setTitle] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [date, setDate] = React.useState<Date>()
  const [loading, setLoading] = React.useState(false)

  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const handleCreateEvent = async () => {
    if (!title || !description || !date) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please fill out all fields to create an event.",
        });
        return;
    }
    setLoading(true);
    try {
        await addDoc(collection(firestore, "events"), {
            title,
            description,
            deadline: Timestamp.fromDate(date),
            status: 'open',
            segments: [],
            submissions: [],
        });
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
        setLoading(false);
    }
  }

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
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
           <div className="flex justify-end gap-2">
             <Button variant="outline" asChild><Link href="/admin/events">Cancel</Link></Button>
             <Button onClick={handleCreateEvent} disabled={loading}>
                {loading ? "Creating..." : "Create Event"}
             </Button>
           </div>
        </CardContent>
      </Card>
    </div>
  )
}
