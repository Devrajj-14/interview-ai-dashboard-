'use client';

import { useAuthStore } from '@/stores/useAuthStore';
import { useCandidateProfile } from '@/hooks/useCandidateProfile';
import { useJobs } from '@/hooks/useJobs';
import { useApplications } from '@/hooks/useApplications';
import { ProfileStrengthCard } from '@/components/dashboard/ProfileStrengthCard';
import { JobCard } from '@/components/dashboard/JobCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { FileText, Search, User, Briefcase, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { getDemoData } from '@/lib/demo-data';

export default function CandidateDashboard() {
  const { user } = useAuthStore();
  const { data: profile, isLoading: profileLoading } = useCandidateProfile(user?.id);
  
  // Use demo data for now
  const demoData = getDemoData();
  const jobs = demoData.jobs;
  const applications = demoData.applications;
  const candidateProfile = demoData.candidateProfiles[0];
  
  const isLoading = profileLoading;
  const recommendedJobs = jobs.slice(0, 3);
  
  // Calculate application statistics
  const applicationStats = {
    total: applications.length,
    pending: applications.filter(app => app.status === 'applied').length,
    inReview: applications.filter(app => ['screening', 'interview'].includes(app.status)).length,
    offers: applications.filter(app => app.status === 'offer').length,
    hired: applications.filter(app => app.status === 'hired').length,
  };

  // Calculate profile completion
  const profileCompletion = candidateProfile ? 85 : 0;
  
  // Recent activity
  const recentActivity = [
    { type: 'application', message: 'Applied to Senior Frontend Developer', time: '2 hours ago', status: 'success' },
    { type: 'profile', message: 'Updated skills section', time: '1 day ago', status: 'info' },
    { type: 'view', message: 'Profile viewed by TechCorp Inc.', time: '2 days ago', status: 'warning' },
    { type: 'application', message: 'Application status updated to "Screening"', time: '3 days ago', status: 'success' },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {candidateProfile?.first_name || 'Candidate'}!</h1>
          <p className="text-muted-foreground">
            Here's what's happening with your job search today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-green-600 border-green-200">
            <CheckCircle className="w-3 h-3 mr-1" />
            Profile {profileCompletion}% Complete
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
            <Briefcase className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{applicationStats.total}</div>
            <p className="text-xs text-muted-foreground">
              +2 from last week
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Review</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{applicationStats.inReview}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting response
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Offers</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{applicationStats.offers}</div>
            <p className="text-xs text-muted-foreground">
              Pending decisions
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profile Views</CardTitle>
            <User className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">24</div>
            <p className="text-xs text-muted-foreground">
              This month (+8)
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <ProfileStrengthCard profile={candidateProfile} />
          
          <Card>
            <CardHeader>
              <CardTitle>Application Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Applications Sent</span>
                  <span className="font-medium">{applicationStats.total}/10</span>
                </div>
                <Progress value={(applicationStats.total / 10) * 100} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Response Rate</span>
                  <span className="font-medium">75%</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Interview Success</span>
                  <span className="font-medium">60%</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Recommended Jobs</CardTitle>
                <Button asChild variant="outline">
                  <Link href="/dashboard/candidate/jobs">View All Jobs</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recommendedJobs.map((job) => (
                  <div key={job.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{job.title}</h3>
                        <p className="text-muted-foreground">TechCorp Inc. • {job.location}</p>
                      </div>
                      <Badge variant={job.status === 'active' ? 'default' : 'secondary'}>
                        {job.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {job.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <div className="flex gap-2">
                        {job.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Button size="sm">Apply Now</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        activity.status === 'success' ? 'bg-green-500' :
                        activity.status === 'warning' ? 'bg-yellow-500' :
                        'bg-blue-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{activity.message}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button asChild className="h-16 flex-col">
                    <Link href="/dashboard/candidate/jobs">
                      <Search className="w-5 h-5 mb-1" />
                      <span className="text-xs">Browse Jobs</span>
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-16 flex-col">
                    <Link href="/dashboard/candidate/profile">
                      <User className="w-5 h-5 mb-1" />
                      <span className="text-xs">Update Profile</span>
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-16 flex-col">
                    <Link href="/dashboard/candidate/applications">
                      <FileText className="w-5 h-5 mb-1" />
                      <span className="text-xs">Applications</span>
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-16 flex-col">
                    <Link href="/dashboard/candidate/profile">
                      <Briefcase className="w-5 h-5 mb-1" />
                      <span className="text-xs">Resume</span>
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}