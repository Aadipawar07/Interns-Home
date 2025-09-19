
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { analyzeSkillGap } from '@/ai/flows/ai-skill-gap-analysis';
import type { SkillGapAnalysisOutput } from '@/ai/flows/ai-skill-gap-analysis';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Zap, BrainCircuit, Lightbulb } from 'lucide-react';

const formSchema = z.object({
  currentSkills: z.string().min(3, { message: 'Please enter at least one skill.' }),
  careerGoal: z.string().min(3, { message: 'Please enter a career goal.' }),
});

export function SkillGapAnalyzer() {
  const [analysis, setAnalysis] = useState<SkillGapAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentSkills: '',
      careerGoal: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysis(null);
    try {
      const result = await analyzeSkillGap(values);
      setAnalysis(result);
    } catch (error) {
      console.error("Error analyzing skill gap:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card className="bg-card/60 backdrop-blur-sm border border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><BrainCircuit className="w-6 h-6 text-primary" />Interactive Skill Gap Analyzer</CardTitle>
          <CardDescription>Enter your skills and goals to get AI-powered suggestions on what to learn next.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="currentSkills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Current Skills (comma-separated)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., HTML, CSS, JavaScript" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="careerGoal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Career Goal</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Full-Stack Developer" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
                Analyze My Skills
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex justify-center items-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2">Analyzing your skills...</p>
        </div>
      )}

      {analysis && (
        <Card className="bg-card/60 backdrop-blur-sm border border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lightbulb className="w-6 h-6 text-primary" />Analysis Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Suggested Skills to Learn</h3>
              <div className="flex flex-wrap gap-2">
                {analysis.suggestedSkills.split(',').map((skill, index) => (
                  <div key={index} className="bg-primary/10 text-primary-foreground rounded-full px-3 py-1 text-sm font-medium text-primary">
                    {skill.trim()}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Reasoning</h3>
              <p className="text-muted-foreground">{analysis.reasoning}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
