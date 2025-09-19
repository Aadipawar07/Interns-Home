import Image from 'next/image';
import { HeatmapChart } from "@/components/heatmap/heatmap-chart";
import { PageWrapper } from "@/components/page-wrapper";
import { placeholderImages } from '@/lib/placeholder-images.json';

export default function HeatmapPage() {
  const heroImage = placeholderImages.find(p => p.id === 'heatmap-hero');

  return (
    <PageWrapper>
      <div className="container py-12">
        <div className="relative rounded-xl overflow-hidden mb-12 p-8 md:p-12 min-h-[300px] flex items-center bg-card">
          {heroImage && <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl font-headline">Job Market Heatmap</h1>
            <p className="mt-4 text-lg text-white/80">
              Visualize job demand across different industries to make informed career decisions.
            </p>
          </div>
        </div>
        
        <HeatmapChart />
      </div>
    </PageWrapper>
  );
}
