'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Application } from '@/types/database';
import { formatDate } from '@/lib/utils';
import { Eye } from 'lucide-react';

interface ApplicationsTableProps {
  applications: Application[];
  onViewApplication?: (applicationId: string) => void;
  showJobTitle?: boolean;
  showCandidateName?: boolean;
}

export function ApplicationsTable({ 
  applications, 
  onViewApplication,
  showJobTitle = true,
  showCandidateName = false
}: ApplicationsTableProps) {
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

  if (applications.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No applications found
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {showJobTitle && <TableHead>Job Title</TableHead>}
          {showCandidateName && <TableHead>Candidate</TableHead>}
          <TableHead>Status</TableHead>
          <TableHead>Applied Date</TableHead>
          <TableHead>Last Update</TableHead>
          {onViewApplication && <TableHead>Actions</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {applications.map((application) => (
          <TableRow key={application.id}>
            {showJobTitle && (
              <TableCell className="font-medium">
                {(application as any).jobs?.title || 'Job Title'}
              </TableCell>
            )}
            {showCandidateName && (
              <TableCell>
                {(application as any).candidates?.first_name} {(application as any).candidates?.last_name}
              </TableCell>
            )}
            <TableCell>
              <Badge className={getStatusColor(application.status)}>
                {application.status}
              </Badge>
            </TableCell>
            <TableCell>{formatDate(application.applied_at)}</TableCell>
            <TableCell>{formatDate(application.updated_at)}</TableCell>
            {onViewApplication && (
              <TableCell>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewApplication(application.id)}
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}