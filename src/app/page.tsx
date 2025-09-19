import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Briefcase, Lightbulb, UserCheck, BarChart3, Bot, Puzzle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { PageWrapper } from '@/components/page-wrapper';

const features = [
  {
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    title: 'AI Job Matching',
    description: 'Let our AI find the perfect job or internship for you based on your unique skills and aspirations.',
    link: '/jobs'
  },
  {
    icon: <UserCheck className="w-8 h-8 text-primary" />,
    title: 'Expert Mentorship',
    description: 'Connect with industry professionals for one-on-one guidance and career advice.',
    link: '/mentors'
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-primary" />,
    title: 'Skill Gap Analysis',
    description: 'Identify your strengths and weaknesses to get a clear path for skill development.',
    link: '/resources'
  },
  {
    icon: <Puzzle className="w-8 h-8 text-primary" />,
    title: 'Personalized Career Roadmap',
    description: 'Generate a step-by-step career roadmap to achieve your long-term goals.',
    link: '/dashboard'
  },
  {
    icon: <Bot className="w-8 h-8 text-primary" />,
    title: 'Interactive Resume Builder',
    description: 'Craft a professional resume with our intuitive builder and AI-powered suggestions.',
    link: '/resume-builder'
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-primary" />,
    title: 'Job Market Heatmap',
    description: 'Visualize in-demand jobs and skills across different industries and locations.',
    link: '/heatmap'
  },
]

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === 'hero-home');
  return (
    <PageWrapper>
      <div className="flex flex-col">
        <main className="flex-1">
          <section className="relative w-full py-24 md:py-32 lg:py-40 overflow-hidden">
            <div 
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/10 via-accent/10 to-background bg-400% animate-gradient -z-10"
            />
            <div className="container px-4 md:px-6">
              <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px]">
                <div className="flex flex-col justify-center space-y-4">
                  <div className="space-y-4">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      Transform Your Career with Opportunities that Define the Future
                    </h1>
                    <p className="max-w-[600px] text-muted-foreground md:text-xl">
                      InternsHome is your AI-powered copilot for navigating the journey from education to a thriving career. Discover opportunities, gain skills, and connect with mentors.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 min-[400px]:flex-row">
                    <Button asChild size="lg">
                      <Link href="/jobs">
                        Explore Jobs
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="secondary">
                      <Link href="/internships">
                        Find Internships
                      </Link>
                    </Button>
                  </div>
                </div>
                {heroImage && <Image
                  src={heroImage.imageUrl}
                  width={600}
                  height={400}
                  alt={heroImage.description}
                  data-ai-hint={heroImage.imageHint}
                  priority
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last shadow-2xl shadow-primary/10"
                />}
              </div>
            </div>
          </section>

          <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Your Complete Career Toolkit</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From finding your first internship to mapping out your entire career trajectory, we've got the tools you need to succeed.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <Card key={index} className="flex flex-col transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 bg-card/60 backdrop-blur-sm border border-primary/10">
                    <CardHeader className="flex flex-row items-center gap-4 pb-4">
                      {feature.icon}
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <CardDescription>{feature.description}</CardDescription>
                    </CardContent>
                    <CardFooter>
                      <Button asChild variant="link" className="p-0 h-auto text-primary">
                        <Link href={feature.link}>
                          Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </PageWrapper>
  );
}
