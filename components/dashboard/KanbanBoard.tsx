'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Application } from '@/types/database';
import { formatDate } from '@/lib/utils';
import { User, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface KanbanBoardProps {
  applications: Application[];
  onUpdateStatus?: (applicationId: string, status: string) => void;
  onViewCandidate?: (candidateId: string) => void;
}

const statusColumns = [
  { id: 'applied', title: 'Applied', color: 'bg-blue-100 text-blue-800' },
  { id: 'screening', title: 'Screening', color: 'bg-yellow-100 text-yellow-800' },
  { id: 'interview', title: 'Interview', color: 'bg-purple-100 text-purple-800' },
  { id: 'offer', title: 'Offer', color: 'bg-green-100 text-green-800' },
  { id: 'hired', title: 'Hired', color: 'bg-green-100 text-green-800' },
  { id: 'rejected', title: 'Rejected', color: 'bg-red-100 text-red-800' },
];

export function KanbanBoard({ 
  applications, 
  onUpdateStatus, 
  onViewCandidate 
}: KanbanBoardProps) {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const getApplicationsByStatus = (status: string) => {
    return applications.filter(app => app.status === status);
  };

  const handleDragStart = (applicationId: string) => {
    setDraggedItem(applicationId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, status: string) => {
    e.preventDefault();
    if (draggedItem && onUpdateStatus) {
      onUpdateStatus(draggedItem, status);
    }
    setDraggedItem(null);
  };

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {statusColumns.map((column) => {
        const columnApplications = getApplicationsByStatus(column.id);
        
        return (
          <div
            key={column.id}
            className="flex-shrink-0 w-80"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">{column.title}</h3>
                <Badge variant="secondary" className="text-xs">
                  {columnApplications.length}
                </Badge>
              </div>
            </div>
            
            <div className="space-y-3 min-h-[200px]">
              {columnApplications.map((application) => (
                <Card
                  key={application.id}
                  className="cursor-move hover:shadow-md transition-shadow"
                  draggable
                  onDragStart={() => handleDragStart(application.id)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <div className="font-medium text-sm">
                            {(application as any).candidates?.first_name} {(application as any).candidates?.last_name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {(application as any).jobs?.title}
                          </div>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {onViewCandidate && (
                            <DropdownMenuItem 
                              onClick={() => onViewCandidate(application.candidate_id)}
                            >
                              View Candidate
                            </DropdownMenuItem>
                          )}
                          {statusColumns
                            .filter(col => col.id !== application.status)
                            .map(col => (
                              <DropdownMenuItem
                                key={col.id}
                                onClick={() => onUpdateStatus?.(application.id, col.id)}
                              >
                                Move to {col.title}
                              </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground">
                        Applied {formatDate(application.applied_at)}
                      </div>
                      {application.future_score && (
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">AI Score</span>
                          <Badge variant="outline" className="text-xs">
                            {application.future_score}%
                          </Badge>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {columnApplications.length === 0 && (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No applications
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}