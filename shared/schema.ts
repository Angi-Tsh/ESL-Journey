import { z } from "zod";

// Data types for EPIK and JET program information
export interface ProgramRequirement {
  category: string;
  details: string;
  saSpecific?: boolean;
}

export interface TimelineEvent {
  phase: string;
  timing: string;
  details: string;
}

export interface DocumentItem {
  name: string;
  description: string;
  phase: 'initial' | 'post-interview' | 'final';
  saSpecific?: boolean;
}

export interface BenefitItem {
  category: string;
  epik: string;
  jet: string;
}

export interface ApplicationStep {
  step: number;
  title: string;
  description: string;
  saNote?: string;
}
