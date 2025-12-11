import { z } from 'zod';

export const jobSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  requirements: z.array(z.string()).min(1, 'At least one requirement is needed'),
  location: z.string().min(1, 'Location is required'),
  salary_min: z.number().optional(),
  salary_max: z.number().optional(),
  employment_type: z.enum(['full-time', 'part-time', 'contract', 'internship']),
  tags: z.array(z.string()),
});

export const candidateProfileSchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  phone: z.string().optional(),
  location: z.string().optional(),
  skills: z.array(z.string()),
  experience_years: z.number().optional(),
});

export const applicationSchema = z.object({
  job_id: z.string().uuid(),
  cover_letter: z.string().optional(),
});

export type JobFormData = z.infer<typeof jobSchema>;
export type CandidateProfileFormData = z.infer<typeof candidateProfileSchema>;
export type ApplicationFormData = z.infer<typeof applicationSchema>;