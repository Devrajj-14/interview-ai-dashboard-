'use client';

import { useAuthStore } from '@/stores/useAuthStore';
import { useApplications } from '@/hooks/useApplications';
import { useFiltersStore } from '@/stores/useFiltersStore';
import { ApplicationsTable } from '@/components/dashboard/ApplicationsTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';
import { getDemoData } from '@/lib/demo-data';

export default function CandidateApplicationsPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { applicationFilters, setApplicationFilters } = useFiltersStore();
  
  // Use demo data
  const demoData = getDemoData();
  const allApplications = demoData.applications.map(app => ({
    ...app,
    jobs: demoData.jobs.find(job => job.id === app.job_id),
  }));
  
  // Apply filters
  const applications = allApplications.filter(app => {
    if (applicationFilters.status && app.status !== applicationFilters.status) {
      return false;
    }
    return true;
  });
  
  const isLoading = false;

  const handleViewApplication = (applicationId: string) => {
    router.push(`/dashboard/candidate/applications/${applicationId}`);
  };

  const getStatusCounts = () => {
    if (!applications) return {};
    
    return applications.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  };

  const statusCounts = getStatusCounts();

  if (isLoading) {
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Applications</h1>
        <p className="text-muted-foreground">
          Track the status of your job applications
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
            <CardTitle className="text-sm font-medium">In Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(statusCounts.screening || 0) + (statusCounts.interview || 0)}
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
            <CardTitle>Applications</CardTitle>
            <div className="flex gap-4">
              <Select
                value={applicationFilters.status}
                onValueChange={(value) => setApplicationFilters({ status: value })}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All statuses</SelectItem>
                  <SelectItem value="applied">Applied</SelectItem>
                  <SelectItem value="screening">Screening</SelectItem>
                  <SelectItem value="interview">Interview</SelectItem>
                  <SelectItem value="offer">Offer</SelectItem>
                  <SelectItem value="hired">Hired</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ApplicationsTable
            applications={applications || []}
            onViewApplication={handleViewApplication}
            showJobTitle={true}
            showCandidateName={false}
          />
        </CardContent>
      </Card>
    </div>
  );
}