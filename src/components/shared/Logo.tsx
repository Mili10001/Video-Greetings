import Link from "next/link";
import { Gift } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2" aria-label="Video Greeting Home">
      <Gift className="h-6 w-6 text-primary" />
      <span className="font-bold font-headline text-lg text-primary">
        Video Greeting
      </span>
    </Link>
  );
}
