import React from 'react';
import { Construction } from 'lucide-react';
import PageShell from './PageShell';

interface PlaceholderPageProps {
  title: string;
  subtitle?: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title, subtitle }) => {
  return (
    <PageShell title={title} subtitle={subtitle}>
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[hsl(210,90%,55%)]/15 flex items-center justify-center mb-6">
          <Construction className="w-8 h-8 text-[hsl(210,90%,55%)]" />
        </div>
        <h2 className="text-xl font-bold text-white font-heading mb-2">Coming Soon</h2>
        <p className="text-white/40 text-sm max-w-sm">
          Use Meku to generate content for this page.
        </p>
      </div>
    </PageShell>
  );
};

export default PlaceholderPage;