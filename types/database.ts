export interface User {
  id: string;
  email: string;
  role: 'candidate' | 'recruiter' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface CandidateProfile {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  phone?: string;
  location?: string;
  resume_url?: string;
  skills: string[];
  experience_years?: number;
  created_at: string;
  updated_at: string;
}

export interface RecruiterProfile {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  company: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface Job {
  id: string;
  recruiter_id: string;
  title: string;
  description: string;
  requirements: string[];
  location: string;
  salary_min?: number;
  salary_max?: number;
  employment_type: 'full-time' | 'part-time' | 'contract' | 'internship';
  status: 'active' | 'closed' | 'draft';
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  job_id: string;
  candidate_id: string;
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected' | 'hired';
  cover_letter?: string;
  applied_at: string;
  updated_at: string;
  future_score?: number;
}

export interface Pipeline {
  id: string;
  name: string;
  stages: {
    id: string;
    name: string;
    order: number;
  }[];
  created_at: string;
  updated_at: string;
}

export type Database = {
  public: {
    Tables: {
      users: {
        Row: User;
        Insert: Omit<User, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<User, 'id' | 'created_at' | 'updated_at'>>;
      };
      candidate_profiles: {
        Row: CandidateProfile;
        Insert: Omit<CandidateProfile, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<CandidateProfile, 'id' | 'created_at' | 'updated_at'>>;
      };
      recruiter_profiles: {
        Row: RecruiterProfile;
        Insert: Omit<RecruiterProfile, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<RecruiterProfile, 'id' | 'created_at' | 'updated_at'>>;
      };
      jobs: {
        Row: Job;
        Insert: Omit<Job, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Job, 'id' | 'created_at' | 'updated_at'>>;
      };
      applications: {
        Row: Application;
        Insert: Omit<Application, 'id' | 'applied_at' | 'updated_at'>;
        Update: Partial<Omit<Application, 'id' | 'applied_at' | 'updated_at'>>;
      };
      pipelines: {
        Row: Pipeline;
        Insert: Omit<Pipeline, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Pipeline, 'id' | 'created_at' | 'updated_at'>>;
      };
    };
  };
};