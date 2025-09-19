"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { useEffect, useState } from "react";
import { disasters, quizzes as allQuizzes } from "@/lib/data";
import { ArrowRight, BookOpen, PlusCircle, User, Users, Copy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import type { User as UserType } from "@/hooks/use-auth";

type QuizScores = Record<string, number>;

const StudentDashboard = ({ scores }: { scores: QuizScores | null }) => {
    const { user, linkToFaculty } = useAuth();
    const { toast } = useToast();
    const [facultyCode, setFacultyCode] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleLinkFaculty = async () => {
        if (!facultyCode.trim()) {
            toast({
                title: "Error",
                description: "Please enter a faculty code.",
                variant: "destructive"
            });
            return;
        }
        setIsSubmitting(true);
        try {
            await linkToFaculty(facultyCode);
            toast({
                title: "Success!",
                description: "You've been successfully linked to your faculty.",
            });
        } catch (error: any) {
             toast({
                title: "Error",
                description: error.message || "Could not find a faculty with that code. Please check the code and try again.",
                variant: "destructive"
            });
        } finally {
            setIsSubmitting(false);
        }
    };
    
    if (user?.role === 'student' && !user.facultyId) {
        return (
            <Card className="md:col-span-2">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Link to Your Faculty</CardTitle>
                    <CardDescription>Enter the unique code provided by your faculty member to link your account.</CardDescription>
                </CardHeader>
                <CardContent className="flex gap-2">
                    <Input 
                        placeholder="Enter Faculty Code" 
                        value={facultyCode}
                        onChange={(e) => setFacultyCode(e.target.value)}
                        disabled={isSubmitting}
                    />
                    <Button onClick={handleLinkFaculty} disabled={isSubmitting}>
                        {isSubmitting ? "Linking..." : "Submit"}
                    </Button>
                </CardContent>
            </Card>
        )
    }

    return (
    <>
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">My Quiz Scores</CardTitle>
                <CardDescription>Review your scores and retake quizzes to improve.</CardDescription>
            </CardHeader>
            <CardContent>
                {scores === null ? (
                    <p>Loading scores...</p>
                ) : Object.keys(disasters).length > 0 ? (
                    <div className="space-y-6">
                        {disasters.map((disaster) => {
                            const score = scores[disaster.slug];
                            const hasTakenQuiz = score !== undefined;
                            return (
                                <div key={disaster.slug}>
                                    <div className="flex justify-between mb-1">
                                        <h3 className="font-semibold">{disaster.name}</h3>
                                        {hasTakenQuiz ? (
                                             <span className="text-sm font-medium text-primary">{score}%</span>
                                        ) : (
                                            <span className="text-sm font-medium text-muted-foreground">Not taken</span>
                                        )}
                                    </div>
                                    <Progress value={score ?? 0} aria-label={`${disaster.name} quiz score: ${score ?? 'not taken'}`} />
                                    <div className="text-right mt-2">
                                        <Button variant="link" size="sm" asChild className="p-0 h-auto">
                                            <Link href={`/quiz/${disaster.slug}`}>
                                                {hasTakenQuiz ? 'Review Quiz' : 'Take Quiz'} <ArrowRight className="ml-1 h-3 w-3" />
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <p className="text-muted-foreground">You haven&apos;t taken any quizzes yet.</p>
                        <Button asChild className="mt-4">
                            <Link href="/disasters">Explore Disasters</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
        
        <Card className="bg-primary/10 border-primary/20 md:col-span-2">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <BookOpen className="h-6 w-6"/>
                        </div>
                    </div>
                    <div>
                        <CardTitle className="font-headline text-xl">Personalized AI Study Guide</CardTitle>
                        <CardDescription>Struggling with a topic? Let our AI create a custom study guide based on your quiz results and learning needs.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-center">
                    <Button asChild size="lg">
                        <Link href="/study-guide">Generate My Study Guide</Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
    </>
    )
};

const FacultyDashboard = () => {
    const { user } = useAuth();
    const { toast } = useToast();
    const [students, setStudents] = useState<UserType[]>([]);
    const [scores, setScores] = useState<Record<string, QuizScores>>({});

    useEffect(() => {
        if (user?.role === 'faculty') {
            const allUsers: UserType[] = JSON.parse(localStorage.getItem('edusafe_all_users') || '[]');
            const facultyStudents = allUsers.filter(u => u.role === 'student' && u.facultyId === user.id);
            setStudents(facultyStudents);

            const allScores: Record<string, QuizScores> = {};
            facultyStudents.forEach(student => {
                 const studentScores = JSON.parse(localStorage.getItem(`quiz_scores_${student.id}`) || '{}');
                 allScores[student.id] = studentScores;
            });
            setScores(allScores);
        }
    }, [user]);

    const copyFacultyCode = () => {
        if (user?.id) {
            navigator.clipboard.writeText(user.id);
            toast({
                title: "Copied!",
                description: "Your faculty code has been copied to the clipboard.",
            });
        }
    };

    return (
        <>
            <Card className="md:col-span-2">
                <CardHeader>
                    <div className="flex items-center justify-between">
                         <CardTitle className="font-headline text-2xl">My Faculty Code</CardTitle>
                         <Button variant="outline" size="sm" onClick={copyFacultyCode}>
                            <Copy className="mr-2 h-4 w-4" />
                            Copy Code
                         </Button>
                    </div>
                    <CardDescription>Share this code with your students so they can link to your dashboard.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="bg-muted text-center p-3 rounded-md">
                        <p className="text-2xl font-bold font-mono tracking-widest text-primary">{user?.id}</p>
                    </div>
                </CardContent>
            </Card>

            <Card className="md:col-span-2">
                <CardHeader>
                     <div className="flex items-center gap-4">
                        <div className="flex-shrink-0">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                <Users className="h-6 w-6"/>
                            </div>
                        </div>
                        <div>
                            <CardTitle className="font-headline text-2xl">My Students</CardTitle>
                            <CardDescription>Review the progress of students linked to your account.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                   {students.length > 0 ? (
                     <Accordion type="single" collapsible className="w-full">
                        {students.map(student => (
                            <AccordionItem value={student.id} key={student.id}>
                                <AccordionTrigger>
                                    <div className="flex items-center gap-3">
                                        <User className="h-5 w-5 text-muted-foreground"/>
                                        <span className="font-semibold">{student.name}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Disaster</TableHead>
                                                <TableHead className="text-right">Score</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {Object.keys(allQuizzes).map(slug => {
                                                const studentScores = scores[student.id] || {};
                                                const score = studentScores[slug];
                                                const disaster = disasters.find(d => d.slug === slug);
                                                
                                                return (
                                                    <TableRow key={slug}>
                                                        <TableCell>{disaster?.name || slug}</TableCell>
                                                        <TableCell className="text-right font-medium">
                                                            {score !== undefined ? `${score}%` : "Not Taken"}
                                                        </TableCell>
                                                    </TableRow>
                                                )
                                            })}
                                        </TableBody>
                                    </Table>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                   ) : (
                    <p className="text-center text-muted-foreground py-4">No students have linked to your account yet.</p>
                   )}
                </CardContent>
            </Card>
            
            <Card className="md:col-span-2">
                <CardHeader>
                     <div className="flex items-center gap-4">
                        <div className="flex-shrink-0">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                <PlusCircle className="h-6 w-6"/>
                            </div>
                        </div>
                        <div>
                            <CardTitle className="font-headline text-2xl">Manage Quizzes</CardTitle>
                            <CardDescription>As a faculty member, you can add new questions to the disaster preparedness quizzes.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="text-center">
                    <Button asChild size="lg">
                        <Link href="/add-quiz">Add New Quiz Question</Link>
                    </Button>
                </CardContent>
            </Card>
        </>
    )
};

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const [scores, setScores] = useState<QuizScores | null>(null);

  useEffect(() => {
    // This runs only on the client
    if (user?.role === 'student') {
      try {
        const storedScores = localStorage.getItem(`quiz_scores_${user.id}`);
        setScores(storedScores ? JSON.parse(storedScores) : {});
      } catch (error) {
        console.error("Failed to parse scores from localStorage", error);
        setScores({});
      }
    }
  }, [user]);

  if (loading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold">Access Denied</h2>
        <p className="mt-2 text-muted-foreground">Please sign in to view your dashboard.</p>
        <Button asChild className="mt-4">
          <Link href="/sign-in">Sign In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline">Welcome, {user.name}!</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        You are signed in as a <span className="font-semibold text-primary">{user.role}</span>.
      </p>
      
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        {user.role === 'student' ? (
            <StudentDashboard scores={scores} />
        ) : (
            <FacultyDashboard />
        )}
      </div>
    </div>
  );
}

    