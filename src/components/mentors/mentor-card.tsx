"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MessageSquare } from "lucide-react";
import { useState } from "react";

type MentorCardProps = {
  name: string;
  title: string;
  company: string;
  rating: number;
  expertise: string[];
  imageUrl: string;
  imageHint: string;
};

export function MentorCard({ name, title, company, rating, expertise, imageUrl, imageHint }: MentorCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="perspective-1000 w-full h-96" onMouseEnter={() => setIsFlipped(true)} onMouseLeave={() => setIsFlipped(false)}>
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Front of card */}
        <div className="absolute w-full h-full backface-hidden">
          <Card className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-card/60 backdrop-blur-sm border border-primary/10 shadow-lg">
            <Image
              src={imageUrl}
              width={128}
              height={128}
              alt={`Profile of ${name}`}
              data-ai-hint={imageHint}
              className="rounded-full border-4 border-primary/20 mb-4"
            />
            <h3 className="text-xl font-bold">{name}</h3>
            <p className="text-primary">{title}</p>
            <p className="text-muted-foreground text-sm">{company}</p>
            <div className="flex items-center gap-1 mt-2">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="font-semibold">{rating.toFixed(1)}</span>
            </div>
          </Card>
        </div>

        {/* Back of card */}
        <div className="absolute w-full h-full backface-hidden" style={{ transform: "rotateY(180deg)" }}>
          <Card className="w-full h-full flex flex-col p-6 bg-primary/90 text-primary-foreground backdrop-blur-sm border border-primary/10 shadow-xl">
            <h4 className="text-lg font-semibold mb-2">Expertise</h4>
            <div className="flex flex-wrap gap-2 mb-4">
              {expertise.map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>
            <p className="text-sm text-primary-foreground/80 flex-1">
              "{name} is a seasoned professional passionate about mentoring the next generation of talent in the tech industry."
            </p>
            <div className="flex flex-col gap-2 mt-4">
              <Button variant="secondary">Book a Session</Button>
              <Button variant="ghost" className="hover:bg-primary-foreground/10">
                <MessageSquare className="w-4 h-4 mr-2" />
                Send a Message
              </Button>
            </div>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}
