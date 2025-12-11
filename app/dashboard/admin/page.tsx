'use client';

import { useAdminUsers } from '@/hooks/useAdminUsers';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { AnalyticsChart } from '@/components/dashboard/AnalyticsChart';
import { Users, Briefcase, TrendingUp, Activity } from 'lucide-react';

export default function AdminDashboard() {
  const { data: users, isLoading } = useAdminUsers();

  const getSystemAnalytics = () => {
    // Mock data for demonstration
    return {
      applicationsPerWeek: [
        { date: '2024-01-01', applications: 45 },
        { date: '2024-01-08', applications: 52 },
        { date: '2024-01-15', applications: 38 },
        { date: '2024-01-22', applications: 67 },
        { date: '2024-01-29', applications: 71 },
        { date: '2024-02-05', applications: 58 },
        { date: '2024-02-12', applications: 84 },
      ],
      jobPostsTrend: [
        { date: '2024-01-01', jobs: 12 },
        { date: '2024-01-08', jobs: 15 },
        { date: '2024-01-15', jobs: 8 },
        { date: '2024-01-22', jobs: 22 },
        { date: '2024-01-29', jobs: 18 },
        { date: '2024-02-05', jobs: 25 },
        { date: '2024-02-12', jobs: 20 },
      ],
      conversionFunnel: [
        { stage: 'Applications', count: 1250 },
        { stage: 'Screening', count: 875 },
        { stage: 'Interview', count: 425 },
        { stage: 'Offer', count: 125 },
        { stage: 'Hired', count: 89 },
      ],
    };
  };

  const analytics = getSystemAnalytics();
  const usersByRole = users?.reduce((acc, user) => {
    acc[user.role] = (acc[user.role] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">System Analytics</h1>
        <p className="text-muted-foreground">
          Overview of platform performance and user activity
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              Registered users
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Candidates</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usersByRole.candidate || 0}</div>
            <p className="text-xs text-muted-foreground">
              Active candidates
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recruiters</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usersByRole.recruiter || 0}</div>
            <p className="text-xs text-muted-foreground">
              Active recruiters
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">84</div>
            <p className="text-xs text-muted-foreground">
              New applications
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Applications per Week</CardTitle>
          </CardHeader>
          <CardContent>
            <AnalyticsChart 
              data={analytics.applicationsPerWeek}
              xKey="date"
              yKey="applications"
              title="Weekly Applications"
              color="#3b82f6"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Job Posts Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <AnalyticsChart 
              data={analytics.jobPostsTrend}
              xKey="date"
              yKey="jobs"
              title="Job Posts per Week"
              color="#10b981"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analytics.conversionFunnel.map((stage, index) => {
                const percentage = index === 0 ? 100 : Math.round((stage.count / analytics.conversionFunnel[0].count) * 100);
                return (
                  <div key={stage.stage} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{stage.stage}</span>
                      <span className="font-medium">{stage.count} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Platform Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-500" />
                  <span className="text-sm">System Status</span>
                </div>
                <span className="text-sm font-medium text-green-600">Healthy</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Database</span>
                <span className="text-sm font-medium text-green-600">Online</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">API Response Time</span>
                <span className="text-sm font-medium">245ms</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Uptime</span>
                <span className="text-sm font-medium">99.9%</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Active Sessions</span>
                <span className="text-sm font-medium">1,247</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}