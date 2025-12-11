import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { CandidateProfile } from '@/types/database';
import { CandidateProfileFormData } from '@/lib/validations';

export function useCandidateProfile(userId?: string) {
  return useQuery({
    queryKey: ['candidateProfile', userId],
    queryFn: async (): Promise<CandidateProfile | null> => {
      if (!userId) return null;

      const { data, error } = await supabase
        .from('candidate_profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data;
    },
    enabled: !!userId,
  });
}

export function useUpdateCandidateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      userId, 
      data 
    }: { 
      userId: string; 
      data: CandidateProfileFormData 
    }) => {
      const { data: profile, error } = await supabase
        .from('candidate_profiles')
        .upsert({
          user_id: userId,
          ...data,
        })
        .select()
        .single();

      if (error) throw error;
      return profile;
    },
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: ['candidateProfile', userId] });
    },
  });
}