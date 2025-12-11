import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { RecruiterProfile } from '@/types/database';

export function useRecruiterProfile(userId?: string) {
  return useQuery({
    queryKey: ['recruiterProfile', userId],
    queryFn: async (): Promise<RecruiterProfile | null> => {
      if (!userId) return null;

      const { data, error } = await supabase
        .from('recruiter_profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data;
    },
    enabled: !!userId,
  });
}

export function useUpdateRecruiterProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      userId, 
      data 
    }: { 
      userId: string; 
      data: Partial<RecruiterProfile> 
    }) => {
      const { data: profile, error } = await supabase
        .from('recruiter_profiles')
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
      queryClient.invalidateQueries({ queryKey: ['recruiterProfile', userId] });
    },
  });
}