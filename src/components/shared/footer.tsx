import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container max-w-screen-2xl py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="font-bold">InternsHome</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Transforming Careers with Opportunities that Define the Future.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/jobs" className="text-sm text-muted-foreground hover:text-primary">Jobs</Link></li>
              <li><Link href="/internships" className="text-sm text-muted-foreground hover:text-primary">Internships</Link></li>
              <li><Link href="/mentors" className="text-sm text-muted-foreground hover:text-primary">Mentors</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/resources" className="text-sm text-muted-foreground hover:text-primary">Skill Analyzer</Link></li>
              <li><Link href="/resume-builder" className="text-sm text-muted-foreground hover:text-primary">Resume Builder</Link></li>
              <li><Link href="/heatmap" className="text-sm text-muted-foreground hover:text-primary">Job Heatmap</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/#" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/#" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
              <li><Link href="/#" className="text-sm text-muted-foreground hover:text-primary">Partnerships</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} InternsHome. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
