"use client";

import { useAuth } from "@/hooks/use-auth";
import StudyGuideGenerator from "./StudyGuideGenerator";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function StudyGuidePage() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold">Access Denied</h2>
        <p className="mt-2 text-muted-foreground">Please sign in to generate a personalized study guide.</p>
        <Button asChild className="mt-4">
          <Link href="/sign-in">Sign In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-center gap-4 mb-8">
        <BookOpen className="h-12 w-12 text-primary" />
        <div>
          <h1 className="text-4xl font-bold font-headline">AI-Powered Study Guide</h1>
          <p className="text-muted-foreground">Get a personalized study plan based on your needs and quiz performance.</p>
        </div>
      </div>
      <StudyGuideGenerator />
    </div>
  );
}
