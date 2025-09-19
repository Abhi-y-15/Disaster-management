import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/hooks/use-auth';
import { DisasterProvider } from '@/hooks/use-disasters';

export const metadata: Metadata = {
  title: 'Edusafe - Disaster Preparedness',
  description: 'Your guide to staying safe during natural disasters.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          <DisasterProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-grow bg-background">{children}</main>
              <Footer />
            </div>
            <Toaster />
          </DisasterProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
