"use client";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { disasters } from "@/lib/data";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle, Trash2 } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const quizFormSchema = z.object({
  disaster: z.string().min(1, "Please select a disaster type."),
  question: z.string().min(10, "Question must be at least 10 characters long."),
  options: z.array(z.object({ value: z.string().min(1, "Option cannot be empty.") })).min(2, "Please provide at least 2 options."),
  correctAnswer: z.string().min(1, "Please select a correct answer."),
  explanation: z.string().min(10, "Explanation must be at least 10 characters long."),
});

type QuizFormValues = z.infer<typeof quizFormSchema>;

const AddQuizPage = () => {
  const { user, loading } = useAuth();
  const { toast } = useToast();

  const form = useForm<QuizFormValues>({
    resolver: zodResolver(quizFormSchema),
    defaultValues: {
      disaster: "",
      question: "",
      options: [{ value: "" }, { value: "" }],
      correctAnswer: "",
      explanation: "",
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "options",
  });

  const onSubmit = (data: QuizFormValues) => {
    console.log("New quiz question submitted:", data);
    // Here you would typically send the data to your backend/database
    // For this demo, we'll just show a success message
    toast({
      title: "Question Added!",
      description: `Your new question for the ${data.disaster} quiz has been saved.`,
    });
    form.reset();
  };

  if (loading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  }

  if (!user || user.role !== 'faculty') {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold">Access Denied</h2>
        <p className="mt-2 text-muted-foreground">You must be signed in as faculty to add quiz questions.</p>
        <Button asChild className="mt-4">
          <Link href="/sign-in">Sign In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
       <div className="flex items-center gap-4 mb-8">
        <PlusCircle className="h-12 w-12 text-primary" />
        <div>
            <h1 className="text-4xl font-bold font-headline">Add Quiz Question</h1>
            <p className="text-muted-foreground">Create a new question for one of the disaster preparedness quizzes.</p>
        </div>
       </div>
       <Card>
        <CardContent className="p-6">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="disaster"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Disaster Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a disaster..." />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    {disasters.map(d => (
                                        <SelectItem key={d.slug} value={d.slug}>{d.name}</SelectItem>
                                    ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="question"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Question Text</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="e.g., What is the first thing you should do during an earthquake?" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div>
                      <FormLabel>Answer Options</FormLabel>
                      <FormDescription>Provide the possible answers and select the correct one.</FormDescription>
                       <FormField
                        control={form.control}
                        name="correctAnswer"
                        render={({ field }) => (
                          <FormItem className="mt-4">
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value}
                                className="space-y-4"
                                >
                                {fields.map((item, index) => (
                                    <FormField
                                        key={item.id}
                                        control={form.control}
                                        name={`options.${index}.value`}
                                        render={({ field: optionField }) => (
                                        <FormItem className="flex items-center gap-4">
                                            <FormControl>
                                                <div className="flex items-center w-full gap-2">
                                                    <RadioGroupItem value={optionField.value} id={`option-${index}`} />
                                                    <Input {...optionField} placeholder={`Option ${index + 1}`} />
                                                    <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 2}>
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                    </Button>
                                                </div>
                                            </FormControl>
                                        </FormItem>
                                        )}
                                    />
                                ))}
                                </RadioGroup>
                            </FormControl>
                             <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="mt-4"
                        onClick={() => append({ value: "" })}
                      >
                        Add Option
                      </Button>
                    </div>

                    <FormField
                        control={form.control}
                        name="explanation"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Explanation</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Explain why the correct answer is right." {...field} />
                                </FormControl>
                                <FormDescription>This will be shown to the user after they answer the question.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit">Add Question</Button>
                </form>
            </Form>
        </CardContent>
       </Card>
    </div>
  );
};

export default AddQuizPage;
