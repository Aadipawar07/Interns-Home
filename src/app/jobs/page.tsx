import { JobFilters } from "@/components/jobs/job-filters";
import { JobCard } from "@/components/jobs/job-card";
import { PageWrapper } from "@/components/page-wrapper";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images.json";
import { AiJobMatcher } from "@/components/jobs/ai-job-matcher";

const jobData = [
  {
    title: "Frontend Developer",
    company: "TechCorp",
    location: "Remote",
    type: "Full-time",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend Engineer",
    company: "DataWorks",
    location: "Austin, TX",
    type: "Full-time",
    tags: ["Node.js", "PostgreSQL", "AWS"],
  },
  {
    title: "UX/UI Designer",
    company: "PixelPerfect",
    location: "Remote",
    type: "Part-time",
    tags: ["Figma", "User Research", "Prototyping"],
  },
  {
    title: "DevOps Engineer",
    company: "CloudScale",
    location: "Seattle, WA",
    type: "Full-time",
    tags: ["Kubernetes", "Docker", "Terraform"],
  },
];

export default function JobsPage() {
  const heroImage = placeholderImages.find(p => p.id === 'job-listings-hero');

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
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl font-headline">Find Your Dream Job</h1>
            <p className="mt-4 text-lg text-white/80">
              Browse thousands of job openings or let our AI find the perfect match for your skills and career goals.
            </p>
          </div>
        </div>
        
        <AiJobMatcher />

        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 mt-12">
          <JobFilters />
          <div className="space-y-6">
            {jobData.map((job, index) => (
              <JobCard key={index} {...job} />
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
