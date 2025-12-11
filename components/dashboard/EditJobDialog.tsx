'use client';

import { useEffect } from 'react';
import { useUIStore } from '@/stores/useUIStore';
import { useJob } from '@/hooks/useJobs';
import { useCreateJob } from '@/hooks/useCreateJob';
import { useUpdateJob } from '@/hooks/useUpdateJob';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { jobSchema, JobFormData } from '@/lib/validations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Plus, X, Save } from 'lucide-react';
import { useState } from 'react';

export function EditJobDialog() {
  const { 
    editJobDialogOpen, 
    createJobDialogOpen,
    selectedJobId, 
    setEditJobDialogOpen, 
    setCreateJobDialogOpen 
  } = useUIStore();
  
  const { data: job } = useJob(selectedJobId || '');
  const { mutate: createJob, isPending: isCreating } = useCreateJob();
  const { mutate: updateJob, isPending: isUpdating } = useUpdateJob();
  
  const [newRequirement, setNewRequirement] = useState('');
  const [newTag, setNewTag] = useState('');

  const isOpen = editJobDialogOpen || createJobDialogOpen;
  const isEditing = editJobDialogOpen && !!selectedJobId;
  const isPending = isCreating || isUpdating;

  const form = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      title: '',
      description: '',
      requirements: [],
      location: '',
      salary_min: undefined,
      salary_max: undefined,
      employment_type: 'full-time',
      tags: [],
    },
  });

  useEffect(() => {
    if (job && isEditing) {
      form.reset({
        title: job.title,
        description: job.description,
        requirements: job.requirements || [],
        location: job.location,
        salary_min: job.salary_min || undefined,
        salary_max: job.salary_max || undefined,
        employment_type: job.employment_type,
        tags: job.tags || [],
      });
    } else if (!isEditing) {
      form.reset({
        title: '',
        description: '',
        requirements: [],
        location: '',
        salary_min: undefined,
        salary_max: undefined,
        employment_type: 'full-time',
        tags: [],
      });
    }
  }, [job, isEditing, form]);

  const onSubmit = (data: JobFormData) => {
    if (isEditing && selectedJobId) {
      updateJob(
        { id: selectedJobId, data },
        {
          onSuccess: () => {
            toast.success('Job updated successfully');
            handleClose();
          },
          onError: (error) => {
            toast.error('Failed to update job');
            console.error(error);
          },
        }
      );
    } else {
      createJob(data, {
        onSuccess: () => {
          toast.success('Job created successfully');
          handleClose();
        },
        onError: (error) => {
          toast.error('Failed to create job');
          console.error(error);
        },
      });
    }
  };

  const handleClose = () => {
    setEditJobDialogOpen(false);
    setCreateJobDialogOpen(false);
    form.reset();
    setNewRequirement('');
    setNewTag('');
  };

  const addRequirement = () => {
    if (!newRequirement.trim()) return;
    
    const currentRequirements = form.getValues('requirements');
    if (!currentRequirements.includes(newRequirement.trim())) {
      form.setValue('requirements', [...currentRequirements, newRequirement.trim()]);
      setNewRequirement('');
    }
  };

  const removeRequirement = (reqToRemove: string) => {
    const currentRequirements = form.getValues('requirements');
    form.setValue('requirements', currentRequirements.filter(req => req !== reqToRemove));
  };

  const addTag = () => {
    if (!newTag.trim()) return;
    
    const currentTags = form.getValues('tags');
    if (!currentTags.includes(newTag.trim())) {
      form.setValue('tags', [...currentTags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    const currentTags = form.getValues('tags');
    form.setValue('tags', currentTags.filter(tag => tag !== tagToRemove));
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Edit Job' : 'Create New Job'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Job Title</Label>
            <Input
              id="title"
              {...form.register('title')}
              placeholder="e.g. Senior Software Engineer"
            />
            {form.formState.errors.title && (
              <p className="text-sm text-red-500">
                {form.formState.errors.title.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Job Description</Label>
            <Textarea
              id="description"
              {...form.register('description')}
              placeholder="Describe the role, responsibilities, and what you're looking for..."
              rows={4}
            />
            {form.formState.errors.description && (
              <p className="text-sm text-red-500">
                {form.formState.errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                {...form.register('location')}
                placeholder="e.g. San Francisco, CA or Remote"
              />
              {form.formState.errors.location && (
                <p className="text-sm text-red-500">
                  {form.formState.errors.location.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="employment_type">Employment Type</Label>
              <Select
                value={form.watch('employment_type')}
                onValueChange={(value: any) => form.setValue('employment_type', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="salary_min">Minimum Salary</Label>
              <Input
                id="salary_min"
                type="number"
                {...form.register('salary_min', { valueAsNumber: true })}
                placeholder="e.g. 80000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="salary_max">Maximum Salary</Label>
              <Input
                id="salary_max"
                type="number"
                {...form.register('salary_max', { valueAsNumber: true })}
                placeholder="e.g. 120000"
              />
            </div>
          </div>

          <div className="space-y-4">
            <Label>Requirements</Label>
            <div className="flex gap-2">
              <Input
                value={newRequirement}
                onChange={(e) => setNewRequirement(e.target.value)}
                placeholder="Add a requirement"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addRequirement())}
              />
              <Button type="button" onClick={addRequirement} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-2">
              {form.watch('requirements').map((req, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded">
                  <span className="text-sm">{req}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeRequirement(req)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <Label>Tags</Label>
            <div className="flex gap-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add a tag"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              />
              <Button type="button" onClick={addTag} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {form.watch('tags').map((tag) => (
                <Badge key={tag} variant="secondary" className="gap-1">
                  {tag}
                  <X 
                    className="w-3 h-3 cursor-pointer" 
                    onClick={() => removeTag(tag)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              <Save className="w-4 h-4 mr-2" />
              {isPending ? 'Saving...' : isEditing ? 'Update Job' : 'Create Job'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}