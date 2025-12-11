'use client';

import { useJob } from '@/hooks/useJobs';
import { useUpdateJobStatus } from '@/hooks/useUpdateJob';
import { useUIStore } from '@/stores/useUIStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate, formatSalary } from '@/lib/utils';
import { ArrowLeft, Edit, Users, Eye, Play, Square } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

interface JobDetailPageProps {
  params: {
    id: string;
  };
}

export default function JobDetailPage({ params }: JobDetailPageProps) {
  const { data: job, isLoading } = useJob(params.id);
  const { mutate: updateJobStatus, isPending } = useUpdateJobStatus();
  const { setEditJobDialogOpen } = useUIStore();

  const handleStatusChange = (status: 'active' | 'closed') => {
    updateJobStatus(
      { id: params.id, status },
      {
        onSuccess: () => {
          toast.success(`Job ${status === 'active' ? 'activated' : 'closed'} successfully`);
        },
        onError: () => {
          toast.error('Failed to update job status');
        },
      }
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-red-100 text-red-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Skeleton className="h-96" />
          </div>
          <div>
            <Skeleton className="h-64" />
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="text-center py-12">
        <div className="text-muted-foreground">Job not found</div>
        <Button asChild className="mt-4">
          <Link href="/dashboard/recruiter/jobs">
            Back to Jobs
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/recruiter/jobs">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Jobs
            </Link>
          </Button>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setEditJobDialogOpen(true, job.id)}
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit Job
          </Button>
          <Button asChild>
            <Link href={`/dashboard/recruiter/jobs/${job.id}/applications`}>
              <Users className="w-4 h-4 mr-2" />
              View Applications
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <CardTitle className="text-2xl">{job.title}</CardTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{job.location}</span>
                    <span className="capitalize">{job.employment_type.replace('-', ' ')}</span>
                    <span>Posted {formatDate(job.created_at)}</span>
                  </div>
                </div>
                <Badge className={getStatusColor(job.status)}>
                  {job.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Job Description</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {job.description}
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Requirements</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {job.requirements?.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <div className="text-sm font-medium">Salary Range</div>
                  <div className="text-muted-foreground">
                    {formatSalary(job.salary_min, job.salary_max)}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium">Employment Type</div>
                  <div className="text-muted-foreground capitalize">
                    {job.employment_type.replace('-', ' ')}
                  </div>
                </div>
              </div>

              {job.tags && job.tags.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Job Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm">Total Views</span>
                <span className="text-sm font-medium">234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Applications</span>
                <span className="text-sm font-medium">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">In Review</span>
                <span className="text-sm font-medium">5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Interviews</span>
                <span className="text-sm font-medium">2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Offers</span>
                <span className="text-sm font-medium">1</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Job Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {job.status === 'active' ? (
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={() => handleStatusChange('closed')}
                  disabled={isPending}
                >
                  <Square className="w-4 h-4 mr-2" />
                  Close Job
                </Button>
              ) : (
                <Button
                  className="w-full"
                  onClick={() => handleStatusChange('active')}
                  disabled={isPending}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Activate Job
                </Button>
              )}
              
              <Button variant="outline" className="w-full">
                <Eye className="w-4 h-4 mr-2" />
                Start Pipeline (Mock)
              </Button>
              
              <Button asChild variant="outline" className="w-full">
                <Link href={`/dashboard/recruiter/jobs/${job.id}/applications`}>
                  <Users className="w-4 h-4 mr-2" />
                  Manage Applications
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="text-sm font-medium">Job ID</div>
                <div className="text-sm text-muted-foreground font-mono">
                  {job.id.slice(0, 8)}...
                </div>
              </div>
              <div>
                <div className="text-sm font-medium">Created</div>
                <div className="text-sm text-muted-foreground">
                  {formatDate(job.created_at)}
                </div>
              </div>
              <div>
                <div className="text-sm font-medium">Last Updated</div>
                <div className="text-sm text-muted-foreground">
                  {formatDate(job.updated_at)}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}