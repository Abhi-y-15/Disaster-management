import type { LucideIcon, LucideProps } from "lucide-react";
import React from "react";

export interface Disaster {
  slug: string;
  name: string;
  description: string;
  Icon: React.FC<LucideProps>;
  imageId: string;
  imageUrl?: string;
  videoUrl?: string;
  safetyInstructions: {
    before: string[];
    during: string[];
    after: string[];
  };
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Quiz {
  title: string;
  questions: Question[];
}

export interface EmergencyContact {
  name: string;
  number: string;
  description: string;
}
