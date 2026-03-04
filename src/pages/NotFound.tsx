import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[hsl(215,35%,8%)] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-[hsl(210,90%,55%)]/15 flex items-center justify-center mx-auto mb-6">
          <Truck className="w-8 h-8 text-[hsl(210,90%,55%)]" />
        </div>
        <h1 className="text-6xl font-bold text-white font-heading mb-4">404</h1>
        <p className="text-white/50 mb-8">This page doesn't exist in the fleet system.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[hsl(210,90%,55%)] text-white font-medium hover:bg-[hsl(210,90%,50%)] transition-all duration-200 hover:scale-105"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}