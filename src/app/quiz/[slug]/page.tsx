import { notFound } from "next/navigation";
import { quizzes, disasters } from "@/lib/data";
import QuizClient from "./QuizClient";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return Object.keys(quizzes).map((slug) => ({
    slug,
  }));
}

export default function QuizPage({ params }: { params: { slug: string } }) {
  const quiz = quizzes[params.slug];
  const disaster = disasters.find(d => d.slug === params.slug);

  if (!quiz || !disaster) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
        <Button variant="ghost" asChild className="mb-4">
            <Link href={`/disasters/${disaster.slug}`}>
                <ArrowLeft className="mr-2 h-4 w-4"/>
                Back to {disaster.name} Guide
            </Link>
        </Button>
        <div className="flex items-center gap-4 mb-8">
             <disaster.Icon className="h-12 w-12 text-primary flex-shrink-0" />
            <div>
                <h1 className="text-4xl font-bold font-headline">{quiz.title}</h1>
                <p className="text-muted-foreground">Test your knowledge and learn to stay safe.</p>
            </div>
        </div>
        <QuizClient quiz={quiz} slug={params.slug} />
    </div>
  );
}
