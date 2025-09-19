'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Siren, ShieldAlert, PlusCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { AuthButton } from '../auth/AuthButton';
import { EmergencyDialog } from '../EmergencyDialog';
import { useAuth } from '@/hooks/use-auth';

const navLinks = [
  { href: '/disasters', label: 'Disasters' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/study-guide', label: 'Study Guide', role: 'student' },
];

export function Header() {
  const pathname = usePathname();
  const { user } = useAuth();

  const filteredNavLinks = navLinks.filter(link => !link.role || link.role === user?.role);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 font-bold text-2xl text-primary">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8"
            >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
            </svg>
          <span className="font-headline">Edusafe</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {filteredNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                pathname === link.href ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
           {user?.role === 'faculty' && (
            <Link
              href="/add-quiz"
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                pathname === '/add-quiz' ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              Add Quiz
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-2">
          <EmergencyDialog>
             <Button variant="destructive" className="gap-2">
              <Siren className="h-4 w-4" />
              <span className="hidden sm:inline">Emergency</span>
            </Button>
          </EmergencyDialog>
          <div className="hidden md:block">
            <AuthButton />
          </div>
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex h-full flex-col">
                 <Link href="/" className="flex items-center gap-3 font-bold text-2xl text-primary mb-8">
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-8 w-8"
                    >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                    </svg>
                  <span className="font-headline">Edusafe</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {filteredNavLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        'text-lg font-medium transition-colors hover:text-primary',
                        pathname === link.href ? 'text-primary' : 'text-foreground'
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  {user?.role === 'faculty' && (
                    <Link
                      href="/add-quiz"
                      className={cn(
                        'text-lg font-medium transition-colors hover:text-primary',
                        pathname === '/add-quiz' ? 'text-primary' : 'text-foreground'
                      )}
                    >
                      Add Quiz
                    </Link>
                  )}
                </nav>
                <div className="mt-auto">
                  <AuthButton />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
