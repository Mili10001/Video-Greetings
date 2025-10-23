"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Footer } from "@/components/shared/Footer";
import { Video, Users, Wind, Heart } from 'lucide-react';
import { Header } from "@/components/shared/Header";
import { ClientOnly } from "@/components/shared/ClientOnly";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  const features = [
    {
      icon: <Video className="w-8 h-8 text-primary" />,
      title: "Guided Recording",
      description: "Easily record or upload video clips with helpful guides and time limits for each segment.",
      image: PlaceHolderImages.find(p => p.id === 'record'),
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Invite Contributors",
      description: "Invite friends and family to contribute their personal messages to create a collective gift.",
      image: PlaceHolderImages.find(p => p.id === 'share'),
    },
    {
      icon: <Wind className="w-8 h-8 text-primary" />,
      title: "Automatic Composition",
      description: "Our app seamlessly stitches together all approved clips into a beautiful final video, ready to share.",
      image: PlaceHolderImages.find(p => p.id === 'compose'),
    },
    {
        icon: <Heart className="w-8 h-8 text-primary" />,
        title: "A Meaningful Gift",
        description: "Deliver a heartfelt video montage that the recipient can cherish for years to come.",
        image: PlaceHolderImages.find(p => p.id === 'gift'),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
       <ClientOnly>
        <Header />
      </ClientOnly>
      <main className="flex-grow">
        <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline text-primary">
                Create Unforgettable Group Video Greetings
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Easily collect video messages from friends and family to create a single, meaningful video gift for any occasion.
              </p>
              <div className="flex gap-2 justify-center md:justify-start">
                <Button asChild size="lg">
                  <Link href="/dashboard">Get Started Free</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="#">Learn More</Link>
                </Button>
              </div>
            </div>
             {heroImage && (
                <div className="relative h-64 md:h-auto md:aspect-square rounded-xl overflow-hidden shadow-2xl">
                    <Image 
                        src={heroImage.imageUrl} 
                        alt={heroImage.description}
                        fill
                        data-ai-hint={heroImage.imageHint}
                        className="object-cover"
                    />
                </div>
             )}
          </div>
        </section>

        <section className="py-20 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">How It Works</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Creating a beautiful video gift is as easy as 1, 2, 3.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <Card key={index}>
                            <CardHeader className="items-center text-center">
                                {feature.icon}
                                <CardTitle className="font-headline pt-2">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="text-center">
                                <p className="text-muted-foreground">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </main>
      <ClientOnly>
        <Footer />
      </ClientOnly>
    </div>
  );
}
