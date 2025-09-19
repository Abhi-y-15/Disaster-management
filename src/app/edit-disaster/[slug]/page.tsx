"use client";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle, Trash2, ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";
import { useDisasters } from "@/hooks/use-disasters";
import * as LucideIcons from "lucide-react";
import { useEffect } from "react";

const disasterFormSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters long."),
  description: z.string().min(10, "Description must be at least 10 characters long."),
  iconName: z.string().min(1, "Please select an icon."),
  imageId: z.string().min(1, "Image ID cannot be empty."),
  imageUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
  videoUrl: z.string().url("Please enter a valid YouTube URL.").optional().or(z.literal('')),
  safetyInstructions: z.object({
    before: z.string().min(10, "Please provide 'before' instructions."),
    during: z.string().min(10, "Please provide 'during' instructions."),
    after: z.string().min(10, "Please provide 'after' instructions."),
  }),
});

type DisasterFormValues = z.infer<typeof disasterFormSchema>;
const iconNames = Object.keys(LucideIcons).filter(key => key.match(/^[A-Z]/));

const EditDisasterPage = () => {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const params = useParams();
  const { getDisasterBySlug, addDisaster, updateDisaster, deleteDisaster, loading: disastersLoading } = useDisasters();
  
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const isNew = slug === 'new';
  const disaster = isNew ? null : getDisasterBySlug(slug);

  const form = useForm<DisasterFormValues>({
    resolver: zodResolver(disasterFormSchema),
    defaultValues: {
      name: "",
      description: "",
      iconName: "AlertTriangle",
      imageId: "",
      imageUrl: "",
      videoUrl: "",
      safetyInstructions: {
        before: "",
        during: "",
        after: "",
      }
    },
  });

  useEffect(() => {
    if (disaster) {
        form.reset({
            name: disaster.name,
            description: disaster.description,
            iconName: (disaster.Icon as any).displayName?.replace("Icon", "") || 'AlertTriangle',
            imageId: disaster.imageId,
            imageUrl: disaster.imageUrl,
            videoUrl: disaster.videoUrl,
            safetyInstructions: {
                before: disaster.safetyInstructions.before.join('\n'),
                during: disaster.safetyInstructions.during.join('\n'),
                after: disaster.safetyInstructions.after.join('\n'),
            }
        });
    }
  }, [disaster, form]);

  const onSubmit = (data: DisasterFormValues) => {
    const payload = {
        ...data,
        safetyInstructions: {
            before: data.safetyInstructions.before.split('\n').filter(s => s.trim()),
            during: data.safetyInstructions.during.split('\n').filter(s => s.trim()),
            after: data.safetyInstructions.after.split('\n').filter(s => s.trim()),
        }
    };

    if (isNew) {
      addDisaster(payload as any);
       toast({
        title: "Disaster Added!",
        description: `The "${data.name}" disaster has been created.`,
      });
    } else {
      updateDisaster(slug, payload as any);
       toast({
        title: "Disaster Updated!",
        description: `The "${data.name}" disaster has been saved.`,
      });
    }
  };
  
  const handleDelete = () => {
    if (!isNew) {
      deleteDisaster(slug);
    }
  };

  const loading = authLoading || disastersLoading;

  if (loading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  }

  if (!user || user.role !== 'faculty') {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold">Access Denied</h2>
        <p className="mt-2 text-muted-foreground">You must be signed in as faculty to edit disasters.</p>
        <Button asChild className="mt-4">
          <Link href="/sign-in">Sign In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
        <Button variant="ghost" asChild className="mb-4">
            <Link href="/disasters">
                <ArrowLeft className="mr-2 h-4 w-4"/>
                Back to Disasters
            </Link>
        </Button>
       <div className="flex items-center gap-4 mb-8">
        <PlusCircle className="h-12 w-12 text-primary" />
        <div>
            <h1 className="text-4xl font-bold font-headline">{isNew ? "Add New Disaster" : "Edit Disaster"}</h1>
            <p className="text-muted-foreground">{isNew ? "Create a new disaster guide." : `Editing the "${disaster?.name}" guide.`}</p>
        </div>
       </div>
       <Card>
        <CardContent className="p-6">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Disaster Name</FormLabel>
                            <FormControl><Input placeholder="e.g., Wildfire" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="description" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl><Textarea placeholder="A brief summary of the disaster." {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="iconName" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Icon</FormLabel>
                             <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger><SelectValue placeholder="Select an icon..." /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {iconNames.map(iconName => (
                                        <SelectItem key={iconName} value={iconName}>{iconName}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormDescription>Select an icon to represent this disaster.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />
                     <FormField control={form.control} name="imageId" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Image ID</FormLabel>
                            <FormControl><Input placeholder="e.g., wildfire" {...field} /></FormControl>
                             <FormDescription>A unique ID for the placeholder image (e.g., 'wildfire').</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="imageUrl" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Custom Cover Image URL</FormLabel>
                            <FormControl><Input placeholder="https://images.unsplash.com/..." {...field} /></FormControl>
                            <FormDescription>Optional. Provide a URL for a custom cover image. If left blank, a default placeholder will be used.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />
                     <FormField control={form.control} name="videoUrl" render={({ field }) => (
                        <FormItem>
                            <FormLabel>YouTube Video URL</FormLabel>
                            <FormControl><Input placeholder="https://www.youtube.com/watch?v=..." {...field} /></FormControl>
                             <FormDescription>Optional. Add a YouTube link to embed a video on the disaster page.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />

                    <h3 className="text-lg font-semibold border-t pt-6">Safety Instructions</h3>
                     <FormField control={form.control} name="safetyInstructions.before" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Before the Disaster</FormLabel>
                            <FormControl><Textarea placeholder="One instruction per line..." {...field} className="min-h-[120px]" /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                     <FormField control={form.control} name="safetyInstructions.during" render={({ field }) => (
                        <FormItem>
                            <FormLabel>During the Disaster</FormLabel>
                            <FormControl><Textarea placeholder="One instruction per line..." {...field} className="min-h-[120px]" /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                     <FormField control={form.control} name="safetyInstructions.after" render={({ field }) => (
                        <FormItem>
                            <FormLabel>After the Disaster</FormLabel>
                            <FormControl><Textarea placeholder="One instruction per line..." {...field} className="min-h-[120px]" /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    
                    <div className="flex justify-between items-center">
                        <Button type="submit">{isNew ? "Add Disaster" : "Save Changes"}</Button>
                        {!isNew && (
                             <Button type="button" variant="destructive" onClick={handleDelete}>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Disaster
                            </Button>
                        )}
                    </div>
                </form>
            </Form>
        </CardContent>
       </Card>
    </div>
  );
};

export default EditDisasterPage;
