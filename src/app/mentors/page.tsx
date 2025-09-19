import Image from "next/image";
import { MentorCard } from "@/components/mentors/mentor-card";
import { PageWrapper } from "@/components/page-wrapper";
import { placeholderImages } from '@/lib/placeholder-images.json';

const mentorData = [
  { name: 'Alice Johnson', title: 'Senior Software Engineer', company: 'Google', rating: 4.9, expertise: ['Career Growth', 'Frontend', 'System Design'], imageId: 'mentor-1' },
  { name: 'Bob Williams', title: 'Product Manager', company: 'Microsoft', rating: 4.8, expertise: ['Product Strategy', 'UX', 'Agile'], imageId: 'mentor-2' },
  { name: 'Charlie Brown', title: 'Data Scientist', company: 'Netflix', rating: 4.9, expertise: ['Machine Learning', 'Python', 'Statistics'], imageId: 'mentor-3' },
  { name: 'Diana Prince', title: 'UX Designer', company: 'Amazon', rating: 4.7, expertise: ['Design Systems', 'Figma', 'User Research'], imageId: 'mentor-4' },
  { name: 'Ethan Hunt', title: 'Cybersecurity Analyst', company: 'Apple', rating: 4.8, expertise: ['Network Security', 'Penetration Testing'], imageId: 'mentor-5' },
  { name: 'Fiona Glenanne', title: 'Cloud Architect', company: 'AWS', rating: 5.0, expertise: ['AWS', 'Serverless', 'DevOps'], imageId: 'mentor-6' },
];

export default function MentorsPage() {
  const heroImage = placeholderImages.find(p => p.id === 'mentors-hero');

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
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl font-headline">Connect with Mentors</h1>
            <p className="mt-4 text-lg text-white/80">
              Get one-on-one guidance from industry experts to accelerate your career growth.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mentorData.map((mentor) => {
            const mentorImage = placeholderImages.find(p => p.id === mentor.imageId);
            return mentorImage ? (
              <MentorCard 
                key={mentor.name}
                name={mentor.name}
                title={mentor.title}
                company={mentor.company}
                rating={mentor.rating}
                expertise={mentor.expertise}
                imageUrl={mentorImage.imageUrl}
                imageHint={mentorImage.imageHint}
              />
            ) : null;
          })}
        </div>
      </div>
    </PageWrapper>
  );
}
