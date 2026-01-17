import { Suspense } from 'react';
import { Filters } from '@/components/Filters';
import { CharacterGrid } from '@/components/CharacterGrid';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800">
            Character Management
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            View and filter characters
          </p>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="space-y-6">
          {/* Filters */}
          <Suspense fallback={<div className="bg-white p-4 rounded shadow">Loading filters...</div>}>
            <Filters />
          </Suspense>

          {/* Character Grid */}
          <Suspense fallback={<div className="text-center py-10">Loading characters...</div>}>
            <CharacterGrid />
          </Suspense>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white mt-10">
        <div className="max-w-6xl mx-auto px-4 py-4 text-center text-sm text-gray-500">
          <p>© 2026 Character Management. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
