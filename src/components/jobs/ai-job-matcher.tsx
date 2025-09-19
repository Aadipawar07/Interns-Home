
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { aiJobMatching } from '@/ai/flows/ai-job-matching';
import type { AIJobMatchingOutput } from '@/ai/flows/ai-job-matching';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Zap } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  userProfile: z.string().min(20, { message: 'Please provide a more detailed profile.' }),
  jobPreferences: z.string().min(10, { message: 'Please describe your job preferences.' }),
});

export function AiJobMatcher() {
  const [matches, setMatches] = useState<AIJobMatchingOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userProfile: '',
      jobPreferences: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setMatches(null);
    setError(null);
    try {
      const result = await aiJobMatching(values);
      setMatches(result);
    } catch (e) {
      console.error("Error matching jobs:", e);
      setError("Failed to match jobs. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-headline">
          <Zap className="w-6 h-6 text-primary" />
          AI Job Matcher
        </CardTitle>
        <CardDescription>Describe yourself and your ideal job. Our AI will find the best opportunities for you.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="userProfile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Profile</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your skills, experience, and education..." className="min-h-[120px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="jobPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Preferences</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your desired job titles, industries, and locations..." className="min-h-[120px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
              Find My Matches
            </Button>
          </form>
        </Form>
        
        {isLoading && (
          <div className="mt-6 flex justify-center items-center text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Searching for opportunities...
          </div>
        )}

        {error && (
          <Alert variant="destructive" className="mt-6">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {matches && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">Your Top AI-Matched Opportunities:</h3>
            <div className="space-y-2">
              {matches.jobOpportunities.map((job, index) => (
                <div key={index} className="p-3 bg-secondary rounded-lg text-sm">
                  {job}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
