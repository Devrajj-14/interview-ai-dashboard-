'use client';

import { useApplication } from '@/hooks/useApplications';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate, formatSalary } from '@/lib/utils';
import { ArrowLeft, MapPin, Clock, Building, FileText } from 'lucide-react';
import Link from 'next/link';

interface ApplicationDetailPageProps {
  params: {
    id: string;
  };
}

export default function ApplicationDetailPage({ params }: ApplicationDetailPageProps) {
  const { data: application, isLoading } = useApplication(params.id);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-64" />
            <Skeleton className="h-48" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-32" />
            <Skeleton className="h-48" />
          </div>
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="text-center py-12">
        <div className="text-muted-foreground">Application not found</div>
        <Button asChild className="mt-4">
          <Link href="/dashboard/candidate/applications">
            Back to Applications
          </Link>
        </Button>
      </div>
    );
  }

  const job = (application as any).jobs;
  const candidate = (application as any).candidates;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied':
        return 'bg-blue-100 text-blue-800';
      case 'screening':
        return 'bg-yellow-100 text-yellow-800';
      case 'interview':
        return 'bg-purple-100 text-purple-800';
      case 'offer':
        return 'bg-green-100 text-green-800';
      case 'hired':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTimelineSteps = () => {
    const steps = [
      { status: 'applied', label: 'Application Submitted', completed: true },
      { status: 'screening', label: 'Under Review', completed: false },
      { status: 'interview', label: 'Interview Scheduled', completed: false },
      { status: 'offer', label: 'Offer Extended', completed: false },
      { status: 'hired', label: 'Hired', completed: false },
    ];

    const currentIndex = steps.findIndex(step => step.status === application.status);
    
    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      current: index === currentIndex,
    }));
  };

  const timelineSteps = getTimelineSteps();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/candidate/applications">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Applications
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <CardTitle className="text-2xl">{job?.title}</CardTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      <span>Company Name</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{job?.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>Applied {formatDate(application.applied_at)}</span>
                    </div>
                  </div>
                </div>
                <Badge className={getStatusColor(application.status)}>
                  {application.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Job Description</h3>
                <p className="text-muted-foreground">{job?.description}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Requirements</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {job?.requirements?.map((req: string, index: number) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <div className="text-sm font-medium">Salary</div>
                  <div className="text-muted-foreground">
                    {formatSalary(job?.salary_min, job?.salary_max)}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium">Employment Type</div>
                  <div className="text-muted-foreground capitalize">
                    {job?.employment_type?.replace('-', ' ')}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {application.cover_letter && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Cover Letter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {application.cover_letter}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Application Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timelineSteps.map((step, index) => (
                  <div key={step.status} className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      step.completed 
                        ? 'bg-green-500' 
                        : step.current 
                        ? 'bg-blue-500' 
                        : 'bg-gray-300'
                    }`} />
                    <div className="flex-1">
                      <div className={`text-sm font-medium ${
                        step.completed || step.current 
                          ? 'text-foreground' 
                          : 'text-muted-foreground'
                      }`}>
                        {step.label}
                      </div>
                      {step.current && (
                        <div className="text-xs text-muted-foreground">
                          Current status
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Application Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="text-sm font-medium">Application ID</div>
                <div className="text-sm text-muted-foreground font-mono">
                  {application.id.slice(0, 8)}...
                </div>
              </div>
              <div>
                <div className="text-sm font-medium">Applied Date</div>
                <div className="text-sm text-muted-foreground">
                  {formatDate(application.applied_at)}
                </div>
              </div>
              <div>
                <div className="text-sm font-medium">Last Updated</div>
                <div className="text-sm text-muted-foreground">
                  {formatDate(application.updated_at)}
                </div>
              </div>
              {application.future_score && (
                <div>
                  <div className="text-sm font-medium">AI Match Score</div>
                  <div className="text-sm text-muted-foreground">
                    {application.future_score}%
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}