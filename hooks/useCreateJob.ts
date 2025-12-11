import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { JobFormData } from '@/lib/validations';
import { useAuthStore } from '@/stores/useAuthStore';

export function useCreateJob() {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  return useMutation({
    mutationFn: async (data: JobFormData) => {
      if (!user) throw new Error('User not authenticated');

      const { data: job, error } = await supabase
        .from('jobs')
        .insert({
          ...data,
          recruiter_id: user.id,
          status: 'active',
        })
        .select()
        .single();

      if (error) throw error;
      return job;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });
}