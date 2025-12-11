'use client';

import { useState } from 'react';
import { useAdminUsers, useUpdateUserRole } from '@/hooks/useAdminUsers';
import { useFiltersStore } from '@/stores/useFiltersStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { formatDate } from '@/lib/utils';
import { Search, MoreHorizontal, Eye, UserCheck, UserX } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function AdminUsersPage() {
  const { userFilters, setUserFilters } = useFiltersStore();
  const { data: users, isLoading } = useAdminUsers(userFilters);
  const { mutate: updateUserRole, isPending } = useUpdateUserRole();

  const handleRoleChange = (userId: string, role: 'candidate' | 'recruiter' | 'admin') => {
    updateUserRole(
      { userId, role },
      {
        onSuccess: () => {
          toast.success(`User role updated to ${role}`);
        },
        onError: () => {
          toast.error('Failed to update user role');
        },
      }
    );
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800';
      case 'recruiter':
        return 'bg-blue-100 text-blue-800';
      case 'candidate':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">User Management</h1>
        <p className="text-muted-foreground">
          Manage user accounts and permissions
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Users ({users?.length || 0})</CardTitle>
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={userFilters.search}
                  onChange={(e) => setUserFilters({ search: e.target.value })}
                  className="pl-10 w-64"
                />
              </div>
              <Select
                value={userFilters.role}
                onValueChange={(value) => setUserFilters({ role: value })}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All roles</SelectItem>
                  <SelectItem value="candidate">Candidates</SelectItem>
                  <SelectItem value="recruiter">Recruiters</SelectItem>
                  <SelectItem value="admin">Admins</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {users && users.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.email}</TableCell>
                    <TableCell>
                      <Badge className={getRoleColor(user.role)}>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatDate(user.created_at)}</TableCell>
                    <TableCell>{formatDate(user.updated_at)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" disabled={isPending}>
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/admin/users/${user.id}`}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          {user.role !== 'candidate' && (
                            <DropdownMenuItem 
                              onClick={() => handleRoleChange(user.id, 'candidate')}
                            >
                              <UserCheck className="w-4 h-4 mr-2" />
                              Make Candidate
                            </DropdownMenuItem>
                          )}
                          {user.role !== 'recruiter' && (
                            <DropdownMenuItem 
                              onClick={() => handleRoleChange(user.id, 'recruiter')}
                            >
                              <UserCheck className="w-4 h-4 mr-2" />
                              Make Recruiter
                            </DropdownMenuItem>
                          )}
                          {user.role !== 'admin' && (
                            <DropdownMenuItem 
                              onClick={() => handleRoleChange(user.id, 'admin')}
                            >
                              <UserCheck className="w-4 h-4 mr-2" />
                              Make Admin
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem className="text-red-600">
                            <UserX className="w-4 h-4 mr-2" />
                            Ban User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <div className="text-muted-foreground">
                No users found
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}