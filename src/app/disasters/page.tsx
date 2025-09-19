"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useDisasters } from '@/hooks/use-disasters';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlusCircle, Pencil } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export default function DisastersPage() {
  const { disasters } = useDisasters();
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline">Disaster Preparedness Guides</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Select a disaster to learn how to prepare, react, and recover.
        </p>
        {user?.role === 'faculty' && (
            <Button asChild className="mt-6">
                <Link href="/edit-disaster/new">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Add New Disaster
                </Link>
            </Button>
        )}
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
        {disasters.map((disaster) => {
          const DisasterIcon = disaster.Icon;
          return (
            <div key={disaster.slug} className="group relative">
                <Link href={`/disasters/${disaster.slug}`} >
                  <Card className="flex flex-col md:flex-row overflow-hidden h-full transition-shadow duration-300 hover:shadow-xl">
                    <div className="md:w-1/3 bg-primary/10 flex items-center justify-center p-6">
                      <DisasterIcon className="h-20 w-20 text-primary" />
                    </div>
                    <div className="md:w-2/3 flex flex-col">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                           <CardTitle className="text-2xl font-headline">{disaster.name}</CardTitle>
                        </div>
                        <CardDescription className="pt-2">{disaster.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow flex flex-col justify-end">
                         <div className="text-primary underline-offset-4 hover:underline flex items-center">
                          Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </Link>
                 {user?.role === 'faculty' && (
                    <Button asChild variant="secondary" size="sm" className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/edit-disaster/${disaster.slug}`}>
                            <Pencil className="mr-2 h-4 w-4" /> Edit
                        </Link>
                    </Button>
                )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
