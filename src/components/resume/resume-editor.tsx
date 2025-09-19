"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/componentsui/card';
import { Bot, User, Briefcase, GraduationCap, Award, Plus, Trash2 } from 'lucide-react';

export function ResumeEditor() {
  const [name, setName] = useState('Your Name');
  const [title, setTitle] = useState('Your Title');
  const [summary, setSummary] = useState('A brief professional summary about you.');
  const [experiences, setExperiences] = useState([{ company: 'Company Name', role: 'Your Role', duration: 'Date Range', description: 'Key achievements and responsibilities.' }]);
  const [education, setEducation] = useState([{ institution: 'University Name', degree: 'Your Degree', duration: 'Date Range' }]);
  const [skills, setSkills] = useState(['Skill 1', 'Skill 2', 'Skill 3']);

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-1 space-y-6">
        <Card className="bg-card/60 backdrop-blur-sm border border-primary/10">
          <CardHeader>
            <CardTitle>Resume Sections</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Professional Title</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="summary">Summary</Label>
              <Textarea id="summary" value={summary} onChange={(e) => setSummary(e.target.value)} />
            </div>
            <Button className="w-full">
              <Bot className="mr-2 h-4 w-4" /> AI Feedback
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2 p-8 bg-card rounded-lg shadow-lg">
        <header className="text-center mb-8 border-b pb-4">
          <h1 className="text-4xl font-bold font-headline">{name}</h1>
          <p className="text-lg text-primary">{title}</p>
        </header>
        <main className="space-y-8">
          <section>
            <h2 className="flex items-center gap-2 text-2xl font-semibold mb-4 border-b pb-2 text-primary">
              <User className="w-6 h-6" /> Summary
            </h2>
            <p className="text-muted-foreground">{summary}</p>
          </section>

          <section>
            <h2 className="flex items-center gap-2 text-2xl font-semibold mb-4 border-b pb-2 text-primary">
              <Briefcase className="w-6 h-6" /> Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp, index) => (
                <div key={index}>
                  <h3 className="font-bold">{exp.role}</h3>
                  <p className="font-medium text-muted-foreground">{exp.company} | {exp.duration}</p>
                  <p className="text-sm">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 text-2xl font-semibold mb-4 border-b pb-2 text-primary">
              <GraduationCap className="w-6 h-6" /> Education
            </h2>
            <div className="space-y-2">
              {education.map((edu, index) => (
                <div key={index}>
                  <h3 className="font-bold">{edu.degree}</h3>
                  <p className="font-medium text-muted-foreground">{edu.institution} | {edu.duration}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 text-2xl font-semibold mb-4 border-b pb-2 text-primary">
              <Award className="w-6 h-6" /> Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

// Dummy Label component for type compatibility
const Label = (props: React.LabelHTMLAttributes<HTMLLabelElement>) => <label {...props} />;
