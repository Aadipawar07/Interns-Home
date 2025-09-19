import { JobFilters } from "@/components/jobs/job-filters";
import { JobCard } from "@/components/jobs/job-card";
import { PageWrapper } from "@/components/page-wrapper";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images.json";
import { AiJobMatcher } from "@/components/jobs/ai-job-matcher";

const internshipData = [
  {
    title: "Software Engineer Intern",
    company: "Innovate Inc.",
    location: "Remote",
    type: "Internship",
    tags: ["React", "Node.js", "TypeScript"],
  },
  {
    title: "Product Design Intern",
    company: "Creative Solutions",
    location: "New York, NY",
    type: "Internship",
    tags: ["Figma", "UX", "UI"],
  },
  {
    title: "Data Science Intern",
    company: "DataDriven Corp.",
    location: "San Francisco, CA",
    type: "Internship",
    tags: ["Python", "Pandas", "SQL"],
  },
  {
    title: "Marketing Intern",
    company: "Growth Gurus",
    location: "Remote",
    type: "Internship",
tags: ["SEO", "Content", "Social Media"],
  },
];

export default function InternshipsPage() {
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
            <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl font-headline">Find Your Next Internship</h1>
            <p className="mt-4 text-lg text-white/80">
              Kickstart your career with valuable hands-on experience. Browse and apply for internships from top companies.
            </p>
          </div>
        </div>
        
        <AiJobMatcher />

        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 mt-12">
          <JobFilters />
          <div className="space-y-6">
            {internshipData.map((job, index) => (
              <JobCard key={index} {...job} />
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
