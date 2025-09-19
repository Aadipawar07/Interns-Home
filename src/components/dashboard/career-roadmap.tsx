
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateCareerRoadmap } from '@/ai/flows/personalized-career-roadmap';
import type { CareerRoadmapOutput } from '@/ai/flows/personalized-career-roadmap';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Zap, Milestone, GraduationCap } from 'lucide-react';

const formSchema = z.object({
  careerPath: z.string().min(3, { message: 'Please enter a career path.' }),
  currentSkills: z.string().optional(),
});

export function CareerRoadmap() {
  const [roadmap, setRoadmap] = useState<CareerRoadmapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      careerPath: '',
      currentSkills: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRoadmap(null);
    try {
      const result = await generateCareerRoadmap({
        chosenCareerPath: values.careerPath,
        userSkills: values.currentSkills?.split(',').map(s => s.trim()).filter(Boolean) || [],
      });
      setRoadmap(result);
    } catch (error) {
      console.error("Error generating career roadmap:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card className="bg-card/60 backdrop-blur-sm border border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Zap className="w-6 h-6 text-primary" />AI Personalized Career Roadmap</CardTitle>geo
          <CardDescription>Enter your desired career and current skills to generate a custom step-by-step roadmap.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="careerPath"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Desired Career Path</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., AI/ML Engineer, UX Designer" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="currentSkills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Current Skills (comma-separated)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Python, React, Figma" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
                Generate Roadmap
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex justify-center items-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2">Generating your personalized roadmap...</p>
        </div>
      )}

      {roadmap && (
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="md:col-span-2 bg-card/60 backdrop-blur-sm border border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Milestone className="w-6 h-6 text-primary" />Roadmap Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {roadmap.roadmapSteps.map((step, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">{index + 1}</div>
                    <p className="pt-1">{step}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="md:col-span-1 bg-card/60 backdrop-blur-sm border border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><GraduationCap className="w-6 h-6 text-primary" />Suggested Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {roadmap.suggestedSkills.map((skill, index) => (
                  <div key={index} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm font-medium">
                    {skill}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
