"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDisasters } from '@/hooks/use-disasters';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, FileQuestion, Pencil } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';

function YouTubeEmbed({ videoUrl }: { videoUrl: string }) {
    const getYouTubeVideoId = (url: string) => {
        let videoId = '';
        const patterns = [
            /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([^&]+)/,
            /(?:https?:\/\/)?(?:www\.)?youtu\.be\/([^?]+)/,
        ];
        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match && match[1]) {
                videoId = match[1];
                break;
            }
        }
        return videoId;
    };

    const videoId = getYouTubeVideoId(videoUrl);

    if (!videoId) {
        return <p className="text-red-500">Invalid YouTube URL provided.</p>;
    }

    return (
        <div className="aspect-w-16 aspect-h-9">
            <iframe
                src={`https://www.youtube.com/embed/${videoId}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
            ></iframe>
        </div>
    );
}


export default function DisasterDetailPage() {
  const params = useParams();
  const { getDisasterBySlug } = useDisasters();
  const { user } = useAuth();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  const disaster = getDisasterBySlug(slug);

  if (!disaster) {
    return notFound();
  }
  
  const image = PlaceHolderImages.find(p => p.id === disaster.imageId);

  const instructionSections = [
    { title: 'Before', instructions: disaster.safetyInstructions.before },
    { title: 'During', instructions: disaster.safetyInstructions.during },
    { title: 'After', instructions: disaster.safetyInstructions.after },
  ];
  
  const DisasterIcon = disaster.Icon;

  return (
    <div>
      <section className="relative h-[40vh] w-full text-white">
        {image && (
          <Image
            src={disaster.imageUrl || image.imageUrl}
            alt={disaster.name}
            fill
            className="object-cover"
            priority
            data-ai-hint={image.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative container mx-auto px-4 z-10 flex h-full flex-col items-start justify-center text-left">
          <div className="flex items-center gap-4">
            <DisasterIcon className="h-16 w-16" />
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl font-headline">
              {disaster.name} Safety
            </h1>
          </div>
          <p className="mt-4 max-w-3xl text-lg text-gray-200">
            {disaster.description}
          </p>
           {user?.role === 'faculty' && (
                <Button asChild variant="secondary" size="sm" className="mt-4">
                    <Link href={`/edit-disaster/${disaster.slug}`}>
                        <Pencil className="mr-2 h-4 w-4" /> Edit Disaster
                    </Link>
                </Button>
            )}
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {instructionSections.map(section => (
            <Card key={section.title} className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-headline">{section.title} a {disaster.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {section.instructions.map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {disaster.videoUrl && (
            <div className="mt-12">
                <h2 className="text-3xl font-bold text-center mb-6 font-headline">Watch and Learn</h2>
                <Card className="overflow-hidden shadow-lg">
                    <CardContent className="p-0">
                        <YouTubeEmbed videoUrl={disaster.videoUrl} />
                    </CardContent>
                </Card>
            </div>
        )}

        <Card className="mt-12 bg-primary/10 border-primary/20">
          <CardHeader className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white">
                <FileQuestion className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="mt-4 text-2xl font-headline">Test Your Knowledge</CardTitle>
            <CardContent className="mt-2 text-muted-foreground max-w-xl mx-auto">
              <p>Are you prepared? Take our interactive quiz to test your knowledge of {disaster.name} safety and learn even more critical tips.</p>
              <Button asChild size="lg" className="mt-6">
                <Link href={`/quiz/${disaster.slug}`}>Take the {disaster.name} Quiz</Link>
              </Button>
            </CardContent>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
