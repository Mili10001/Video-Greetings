import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockEvents } from "@/lib/data"
import { ArrowLeft, Upload, Video } from "lucide-react"
import Link from "next/link"

export default function RecordPage({ params, searchParams }: { params: { id: string }, searchParams: { segment: string } }) {
  const event = mockEvents.find(e => e.id === params.id)
  const segment = event?.segments.find(s => s.id === searchParams.segment)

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
            </CardHeader>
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
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <Video className="h-16 w-16 text-muted-foreground/50" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <Button><Video className="mr-2 h-4 w-4" /> Start Recording</Button>
                    <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> Upload File</Button>
                 </div>
            </CardContent>
        </Card>
      </div>
    </div>
  )
}
