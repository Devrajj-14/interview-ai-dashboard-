import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { Application } from '@/types/database';

export function useApplications(filters?: {
  candidateId?: string;
  jobId?: string;
  status?: string;
}) {
  return useQuery({
    queryKey: ['applications', filters],
    queryFn: async (): Promise<Application[]> => {
      let query = supabase
        .from('applications')
        .select(`
          *,
          jobs:job_id (
            id,
            title,
            company:recruiter_profiles!jobs_recruiter_id_fkey (
              company
            )
          ),
          candidates:candidate_profiles!applications_candidate_id_fkey (
            id,
            first_name,
            last_name
          )
        `);

      if (filters?.candidateId) {
        query = query.eq('candidate_id', filters.candidateId);
      }

      if (filters?.jobId) {
        query = query.eq('job_id', filters.jobId);
      }

      if (filters?.status) {
        query = query.eq('status', filters.status);
      }

      query = query.order('applied_at', { ascending: false });

      const { data, error } = await query;

      if (error) throw error;
      return data || [];
    },
  });
}

export function useApplication(id: string) {
  return useQuery({
    queryKey: ['application', id],
    queryFn: async (): Promise<Application | null> => {
      const { data, error } = await supabase
        .from('applications')
        .select(`
          *,
          jobs:job_id (
            id,
            title,
            description,
            requirements,
            location,
            salary_min,
            salary_max,
            employment_type
          ),
          candidates:candidate_profiles!applications_candidate_id_fkey (
            id,
            first_name,
            last_name,
            resume_url,
            skills,
            experience_years
          )
        `)
        .eq('id', id)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });
}