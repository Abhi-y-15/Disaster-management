"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { generatePersonalizedStudyGuide } from "@/ai/flows/personalized-study-guide";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

type QuizScores = Record<string, number>;

const formSchema = z.object({
  learningNeeds: z.string().min(10, "Please describe your learning needs in at least 10 characters."),
});

export default function StudyGuideGenerator() {
  const { user } = useAuth();
  const [quizScores, setQuizScores] = useState<QuizScores>({});
  const [studyGuide, setStudyGuide] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      try {
        const storedScores = localStorage.getItem(`quiz_scores_${user.id}`);
        if (storedScores) {
          setQuizScores(JSON.parse(storedScores));
        }
      } catch (err) {
        console.error("Failed to parse scores from localStorage", err);
      }
    }
  }, [user]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      learningNeeds: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setStudyGuide(null);
    try {
      const result = await generatePersonalizedStudyGuide({
        quizScores: quizScores,
        learningNeeds: values.learningNeeds,
      });
      setStudyGuide(result.studyGuide);
    } catch (err) {
      console.error(err);
      setError("Failed to generate study guide. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="learningNeeds"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">Learning Needs</FormLabel>
                  <FormDescription>
                    Describe any topics you're struggling with or want to focus on. For example, &quot;I want to better understand what to do after an earthquake&quot;.
                  </FormDescription>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us what you want to learn..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Generating..." : "Generate Study Guide"}
            </Button>
          </form>
        </Form>

        {error && (
            <Alert variant="destructive" className="mt-6">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {isLoading && (
          <div className="mt-6 space-y-4">
            <p className="text-center text-muted-foreground">The AI is crafting your personalized guide...</p>
            <div className="space-y-2">
                <div className="w-full h-4 bg-muted rounded animate-pulse"></div>
                <div className="w-5/6 h-4 bg-muted rounded animate-pulse"></div>
                <div className="w-full h-4 bg-muted rounded animate-pulse"></div>
                <div className="w-4/6 h-4 bg-muted rounded animate-pulse"></div>
            </div>
          </div>
        )}

        {studyGuide && (
          <Card className="mt-6">
            <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 font-headline">Your Personalized Study Guide</h3>
                <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: studyGuide.replace(/\n/g, '<br />') }} />
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}

    