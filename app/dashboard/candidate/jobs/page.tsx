'use client';

import { useState } from 'react';
import { useJobs } from '@/hooks/useJobs';
import { useFiltersStore } from '@/stores/useFiltersStore';
import { JobCard } from '@/components/dashboard/JobCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, Filter, X, MapPin, Briefcase, DollarSign } from 'lucide-react';
import { getDemoData } from '@/lib/demo-data';
import { toast } from 'sonner';

export default function CandidateJobsPage() {
  const { jobFilters, setJobFilters, resetJobFilters } = useFiltersStore();
  const [showFilters, setShowFilters] = useState(false);
  
  // Use demo data and apply filters
  const demoData = getDemoData();
  const allJobs = demoData.jobs;
  
  // Apply filters to demo data
  const jobs = allJobs.filter(job => {
    if (jobFilters.search && !job.title.toLowerCase().includes(jobFilters.search.toLowerCase()) && 
        !job.description.toLowerCase().includes(jobFilters.search.toLowerCase())) {
      return false;
    }
    if (jobFilters.location && !job.location.toLowerCase().includes(jobFilters.location.toLowerCase())) {
      return false;
    }
    if (jobFilters.employmentType && job.employment_type !== jobFilters.employmentType) {
      return false;
    }
    if (jobFilters.tags.length > 0 && !jobFilters.tags.some(tag => job.tags.includes(tag))) {
      return false;
    }
    return true;
  });
  
  const isLoading = false;

  const handleApply = (jobId: string) => {
    // Mock application logic
    toast.success('Application submitted successfully!');
    console.log('Apply to job:', jobId);
  };

  const clearFilter = (filterKey: keyof typeof jobFilters) => {
    setJobFilters({ [filterKey]: filterKey === 'tags' ? [] : '' });
  };

  const hasActiveFilters = Object.values(jobFilters).some(value => 
    Array.isArray(value) ? value.length > 0 : Boolean(value)
  );

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Browse Jobs</h1>
          <p className="text-muted-foreground">
            Find your next opportunity from {jobs?.length || 0} available positions
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {showFilters && (
        <Card>
          <CardHeader>
            <CardTitle>Filter Jobs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Job title or keywords"
                    value={jobFilters.search}
                    onChange={(e) => setJobFilters({ search: e.target.value })}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Input
                  placeholder="City, state, or remote"
                  value={jobFilters.location}
                  onChange={(e) => setJobFilters({ location: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Employment Type</label>
                <Select
                  value={jobFilters.employmentType}
                  onValueChange={(value) => setJobFilters({ employmentType: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any type</SelectItem>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Salary Range</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={jobFilters.salaryMin || ''}
                    onChange={(e) => setJobFilters({ salaryMin: e.target.value ? Number(e.target.value) : null })}
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={jobFilters.salaryMax || ''}
                    onChange={(e) => setJobFilters({ salaryMax: e.target.value ? Number(e.target.value) : null })}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex flex-wrap gap-2">
                {jobFilters.search && (
                  <Badge variant="secondary" className="gap-1">
                    Search: {jobFilters.search}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => clearFilter('search')}
                    />
                  </Badge>
                )}
                {jobFilters.location && (
                  <Badge variant="secondary" className="gap-1">
                    Location: {jobFilters.location}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => clearFilter('location')}
                    />
                  </Badge>
                )}
                {jobFilters.employmentType && (
                  <Badge variant="secondary" className="gap-1">
                    Type: {jobFilters.employmentType}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => clearFilter('employmentType')}
                    />
                  </Badge>
                )}
              </div>
              
              {hasActiveFilters && (
                <Button variant="ghost" onClick={resetJobFilters}>
                  Clear All
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs && jobs.length > 0 ? (
          jobs.map((job) => (
            <JobCard 
              key={job.id} 
              job={job} 
              onApply={handleApply}
              showApplyButton={true}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <div className="text-muted-foreground">
              No jobs found matching your criteria
            </div>
            {hasActiveFilters && (
              <Button 
                variant="outline" 
                onClick={resetJobFilters}
                className="mt-4"
              >
                Clear Filters
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}