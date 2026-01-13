import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import 'katex/dist/katex.min.css';
import { AdBanner } from '@/components/ad-banner';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';

export const metadata: Metadata = {
  title: 'Toolbox Central',
  description: 'Your one-stop platform for powerful digital tools.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <SidebarProvider>
            <SidebarInset>
              <div className="flex min-h-screen flex-col">
                <Header />
                <main className="flex-grow flex">
                  <div className="flex-1">{children}</div>
                  <aside className="w-64 hidden md:block border-l p-4">
                    <div className="sticky top-20 space-y-4">
                      <AdBanner
                        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || ''}
                        data-ad-slot="1234567890" // Replace with your ad slot ID
                      />
                      <AdBanner
                        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || ''}
                        data-ad-slot="1234567891" // Replace with another ad slot ID
                      />
                    </div>
                  </aside>
                </main>
                <Footer />
              </div>
              <Toaster />
            </SidebarInset>
          </SidebarProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
