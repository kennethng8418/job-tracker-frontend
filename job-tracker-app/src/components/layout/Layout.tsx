import React from 'react';
import Head from 'next/head';
import { Navbar } from './Navbar';

export interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  title = 'Job Tracker',
  description = 'Track your job applications and prepare for interviews',
}) => {
  const fullTitle = title === 'Job Tracker' ? title : `${title} | Job Tracker`;

  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-center text-sm text-gray-500">
              Job Tracker - Track your applications and ace your interviews
            </p>
          </div>
        </footer>
      </div>
    </>
  );
};
