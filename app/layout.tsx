import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GMB Audit Tool — Google My Business Optimization',
  description: 'Analyze your Google My Business listing for local SEO issues and get a step-by-step optimization checklist to rank higher in local search.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3351c7cd-f609-48ac-94b4-06695e26c76a"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
