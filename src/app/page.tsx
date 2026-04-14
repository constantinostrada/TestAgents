import { Hero } from '@/components/Hero';
import { FeatureGrid } from '@/components/FeatureGrid';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Hero />
      <div className="flex justify-center mb-8">
        <Link
          href="/equipamiento"
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-md"
        >
          <span>💻</span>
          Gestión de Equipamiento
        </Link>
      </div>
      <FeatureGrid />
    </div>
  );
}