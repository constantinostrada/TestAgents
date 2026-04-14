import { FeatureCard } from './FeatureCard';
import type { Feature } from '@/types/feature';

const features: Feature[] = [
  {
    id: '1',
    title: 'Next.js 14',
    description: 'Built with the latest Next.js features including App Router and Server Components.',
    icon: '🚀',
  },
  {
    id: '2',
    title: 'TypeScript',
    description: 'Fully typed codebase with strict TypeScript configuration for better development experience.',
    icon: '🔷',
  },
  {
    id: '3',
    title: 'Tailwind CSS',
    description: 'Beautiful, responsive design with utility-first CSS framework.',
    icon: '🎨',
  },
  {
    id: '4',
    title: 'ESLint & Prettier',
    description: 'Code quality and formatting enforced with ESLint and Prettier.',
    icon: '📏',
  },
];

export function FeatureGrid() {
  return (
    <div className="py-16">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
        Built with Modern Technologies
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map(feature => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </div>
  );
}