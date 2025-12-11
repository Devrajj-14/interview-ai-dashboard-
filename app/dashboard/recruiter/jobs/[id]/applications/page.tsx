'use client';

import { useJob } from '@/hooks/useJobs';
import { useApplications } from '@/hooks/useApplications';
import { KanbanBoard } from '@/components/dashboard/KanbanBoard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Users } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface JobApplicationsPageProps {
  params: {
    id: string;
  };
}

export default function JobApplicationsPage({ params }: JobApplicationsPageProps) {
  const router = useRouter();
  const { data: job, isLoading: jobLoading } = useJob(params.id);
  const { data: applications, isLoading: applicationsLoading } = useApplications({
    jobId: params.id,
  });

  const handleUpdateStatus = async (applicationId: string, status: string) => {
    // TODO: Implement status update with Supabase
    // For now, just show a toast
    toast.success(`Application moved to ${status}`);
    console.log('Update application status:', applicationId, status);
  };

  const handleViewCandidate = (candidateId: string) => {
    router.push(`/dashboard/recruiter/candidates/${candidateId}`);
  };

  if (jobLoading || applicationsLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <Skeleton className="h-96" />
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

  const getStatusCounts = () => {
    if (!applications) return {};
    
    return applications.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  };

  const statusCounts = getStatusCounts();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/dashboard/recruiter/jobs/${params.id}`}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Job
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{job.title}</h1>
            <p className="text-muted-foreground">
              Manage applications for this position
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{applications?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Applied</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {statusCounts.applied || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Screening</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {statusCounts.screening || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Interview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {statusCounts.interview || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {statusCounts.offer || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Hired</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {statusCounts.hired || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Applications Pipeline
            </CardTitle>
            <div className="text-sm text-muted-foreground">
              Drag cards to move between stages
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {applications && applications.length > 0 ? (
            <KanbanBoard
              applications={applications}
              onUpdateStatus={handleUpdateStatus}
              onViewCandidate={handleViewCandidate}
            />
          ) : (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <div className="text-muted-foreground mb-2">
                No applications yet
              </div>
              <div className="text-sm text-muted-foreground">
                Applications will appear here once candidates apply to this job
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}