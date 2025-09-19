import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase, Bookmark, ArrowRight } from "lucide-react";

type JobCardProps = {
  title: string;
  company: string;
  location: string;
  type: string;
  tags: string[];
};

export function JobCard({ title, company, location, type, tags }: JobCardProps) {
  return (
    <Card className="transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 bg-card/60 backdrop-blur-sm border border-primary/10">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl">{title}</CardTitle>
            <CardDescription className="flex items-center gap-2 pt-1">
              <Briefcase className="w-4 h-4" /> {company}
            </CardDescription>
          </div>
          <Badge variant={type === "Full-time" ? "default" : "secondary"}>{type}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center text-sm text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 mr-2" /> {location}
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <Badge key={index} variant="outline">{tag}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="ghost" size="sm">
          <Bookmark className="w-4 h-4 mr-2" />
          Save
        </Button>
        <Button>
          Apply Now <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </CardFooter>
    </Card>
  );
}
