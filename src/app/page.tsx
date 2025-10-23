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
      title: "A Gift of Gratitude",
      description: "Create a heartfelt and memorable video tribute that expresses community, faith, and gratitude.",
      image: PlaceHolderImages.find(p => p.id === 'gift'),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <ClientOnly>
        <Header />
        <main className="flex-grow">
          <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
            <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6 text-center md:text-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tight text-primary">
                  Create Meaningful Video Tributes, Together.
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground">
                  A unique way to celebrate life's special moments. Invite friends and family to share memories and create a beautiful, collective video greeting.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Button asChild size="lg" className="font-bold">
                    <Link href="/login">Get Started for Free</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="font-bold">
                    <Link href="#features">Learn More</Link>
                  </Button>
                </div>
              </div>
              <div className="relative h-64 md:h-auto md:aspect-square rounded-xl overflow-hidden shadow-2xl">
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
              </div>
            </div>
          </section>

          <section id="features" className="w-full py-20 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
              <div className="space-y-4 text-center mb-12">
                <span className="text-accent font-semibold">Our Features</span>
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">How It Works</h2>
                <p className="max-w-2xl mx-auto text-muted-foreground">
                  We've simplified the process of creating a group video into three easy steps.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                  <Card key={index} className="overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                    {feature.image && (
                      <div className="w-full h-48 relative">
                        <Image
                          src={feature.image.imageUrl}
                          alt={feature.image.description}
                          fill
                          className="object-cover"
                          data-ai-hint={feature.image.imageHint}
                        />
                      </div>
                    )}
                    <CardHeader className="flex flex-row items-center gap-4 p-4">
                      <div className="bg-secondary p-3 rounded-full">
                        {feature.icon}
                      </div>
                      <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </ClientOnly>
    </div>
  );
}
