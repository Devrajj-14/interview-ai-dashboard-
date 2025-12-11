'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Briefcase, 
  Users, 
  Calendar, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Clock,
  CheckCircle,
  X,
  MoreHorizontal,
  Filter,
  Search
} from 'lucide-react';

export default function RecruiterDashboard() {
  const [selectedMonth] = useState('October 2030');

  // New hires data
  const newHires = [
    {
      id: 1,
      name: 'Olivia Smith',
      role: 'HR Manager',
      startDate: 'October 20, 2030',
      status: 'active'
    },
    {
      id: 2,
      name: 'Derek Hughes',
      role: 'Operations Coordinator',
      startDate: 'October 23, 2030',
      status: 'pending'
    }
  ];

  // Progress tracker data
  const progressData = [
    {
      name: 'Olivia Smith',
      role: 'Marketing Strategist',
      progress: 'Orientation Completed',
      status: 'completed'
    },
    {
      name: 'Laura Smith',
      role: 'SEO Specialist',
      progress: 'Training Sessions in Progress',
      status: 'in-progress'
    },
    {
      name: 'Michael Johnson',
      role: 'Copywriter',
      progress: 'Document Submission Completed',
      status: 'completed'
    },
    {
      name: 'Derek Hughes',
      role: 'Social Media Manager',
      progress: 'Orientation in Progress',
      status: 'in-progress'
    }
  ];

  // Schedule data
  const scheduleItems = [
    {
      time: '9:00 AM',
      title: 'Orientation Session',
      person: 'Olivia Smith',
      role: 'HR Manager',
      date: 'October 18, 2030'
    },
    {
      time: '1:00 PM',
      title: 'Technical Training',
      person: 'Michael Johnson',
      role: 'Software Engineer',
      date: 'October 21, 2030'
    },
    {
      time: '11:00 AM',
      title: 'Operations Management Training',
      person: 'Derek Hughes',
      role: 'Operations Coordinator',
      date: 'October 23, 2030'
    },
    {
      time: '10:00 AM',
      title: 'Network Systems Orientation',
      person: 'Laura Smith',
      role: 'Network Administrator',
      date: 'October 23, 2030'
    }
  ];

  // Document submission data
  const documentData = [
    {
      name: 'Olivia Smith',
      id: 'completed',
      contract: 'completed',
      taxForm: 'completed',
      dueDate: 'Oct 25, 2030',
      status: 'Reviewed'
    },
    {
      name: 'Laura Smith',
      id: 'completed',
      contract: 'completed',
      taxForm: 'pending',
      dueDate: 'Oct 24, 2030',
      status: 'Pending'
    },
    {
      name: 'Michael Johnson',
      id: 'completed',
      contract: 'pending',
      taxForm: 'completed',
      dueDate: 'Oct 22, 2030',
      status: 'Overdue'
    },
    {
      name: 'Derek Hughes',
      id: 'completed',
      contract: 'completed',
      taxForm: 'completed',
      dueDate: 'Oct 26, 2030',
      status: 'Reviewed'
    },
    {
      name: 'Anna Lee',
      id: 'pending',
      contract: 'completed',
      taxForm: 'pending',
      dueDate: 'Oct 23, 2030',
      status: 'Pending'
    }
  ];

  // Calendar data
  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const today = 18;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'overdue':
        return <X className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Reviewed':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-900">Onboarding</h1>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Search className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Filter className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-2">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-green-500 text-white text-sm">AS</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <div className="font-medium">Andrew Sebastian</div>
                <div className="text-gray-500">Admin</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r min-h-screen">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold">H</span>
              </div>
              <span className="font-semibold">Hirezy</span>
            </div>
            
            <nav className="space-y-2">
              <div className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <div className="w-4 h-4 bg-gray-400 rounded"></div>
                <span className="text-sm">Dashboard</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <div className="w-4 h-4 bg-gray-400 rounded"></div>
                <span className="text-sm">Inbox</span>
                <div className="w-2 h-2 bg-red-500 rounded-full ml-auto"></div>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Calendar</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Briefcase className="w-4 h-4" />
                <span className="text-sm">Jobs</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Users className="w-4 h-4" />
                <span className="text-sm">Candidates</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <div className="w-4 h-4 bg-gray-400 rounded"></div>
                <span className="text-sm">Recruitment Board</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <div className="w-4 h-4 bg-gray-400 rounded"></div>
                <span className="text-sm">Offers</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span className="text-sm font-medium">Onboarding</span>
              </div>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="grid grid-cols-12 gap-6">
            
            {/* Calendar Section */}
            <div className="col-span-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">{selectedMonth}</CardTitle>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                      <div key={day} className="text-xs text-gray-500 text-center p-1">
                        {day}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {calendarDays.map(day => (
                      <div
                        key={day}
                        className={`text-sm text-center p-2 rounded ${
                          day === today
                            ? 'bg-blue-500 text-white'
                            : day === 21 || day === 23 || day === 24
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {day}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Schedule */}
              <Card className="mt-6">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">Schedule</CardTitle>
                    <Button variant="ghost" size="sm">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {scheduleItems.map((item, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                        <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-xs font-bold">
                          L
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium">{item.title}</div>
                          <div className="text-xs text-gray-500 flex items-center gap-1">
                            <Avatar className="w-4 h-4">
                              <AvatarFallback className="text-xs">{item.person.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            {item.person} • {item.role}
                          </div>
                          <div className="text-xs text-gray-400 mt-1">{item.date} • {item.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* New Hires Profile & Progress Tracker */}
            <div className="col-span-8">
              <div className="grid grid-cols-2 gap-6">
                
                {/* New Hires Profile */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">New Hires Profile</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {newHires.map((hire) => (
                        <div key={hire.id} className="flex items-center gap-3 p-3 border rounded-lg">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-blue-500 text-white">
                              {hire.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="font-medium">{hire.name}</div>
                            <div className="text-sm text-gray-500">{hire.role}</div>
                            <div className="text-xs text-gray-400">{hire.startDate}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-gray-500">Mid-level</div>
                            <div className="text-xs text-gray-500">5+ Years</div>
                            <div className="text-xs text-gray-500">Full-time</div>
                            <div className="text-xs text-gray-500">Remote</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Progress Tracker */}
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">Progress Tracker</CardTitle>
                      <Select defaultValue="marketing">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="marketing">Marketing</SelectItem>
                          <SelectItem value="engineering">Engineering</SelectItem>
                          <SelectItem value="design">Design</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {progressData.map((person, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-gray-500 text-white text-xs">
                              {person.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="text-sm font-medium">{person.name}</div>
                            <div className="text-xs text-gray-500">{person.role}</div>
                            <div className="text-xs text-gray-600 mt-1">
                              Progress: <span className={person.status === 'completed' ? 'text-green-600' : 'text-yellow-600'}>
                                {person.progress}
                              </span>
                            </div>
                          </div>
                          <div className="w-16 h-2 bg-gray-200 rounded-full">
                            <div 
                              className={`h-full rounded-full ${person.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'}`}
                              style={{ width: person.status === 'completed' ? '100%' : '60%' }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Document Submission */}
              <Card className="mt-6">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">Document Submission</CardTitle>
                    <div className="flex gap-2">
                      <Select defaultValue="marketing">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="marketing">Marketing</SelectItem>
                          <SelectItem value="all">All Status</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left text-xs font-medium text-gray-500 pb-2">New Hires Name</th>
                          <th className="text-center text-xs font-medium text-gray-500 pb-2">ID Verification</th>
                          <th className="text-center text-xs font-medium text-gray-500 pb-2">Contract</th>
                          <th className="text-center text-xs font-medium text-gray-500 pb-2">Tax Form</th>
                          <th className="text-center text-xs font-medium text-gray-500 pb-2">Due Date</th>
                          <th className="text-center text-xs font-medium text-gray-500 pb-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {documentData.map((person, index) => (
                          <tr key={index} className="border-b">
                            <td className="py-3">
                              <div className="font-medium text-sm">{person.name}</div>
                            </td>
                            <td className="text-center py-3">
                              {getStatusIcon(person.id)}
                            </td>
                            <td className="text-center py-3">
                              {getStatusIcon(person.contract)}
                            </td>
                            <td className="text-center py-3">
                              {getStatusIcon(person.taxForm)}
                            </td>
                            <td className="text-center py-3">
                              <div className="text-xs text-gray-600">{person.dueDate}</div>
                            </td>
                            <td className="text-center py-3">
                              <Badge className={getStatusColor(person.status)} variant="secondary">
                                {person.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Onboarding Feedback */}
              <Card className="mt-6">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">Onboarding Feedback</CardTitle>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4">
                    {[
                      { name: 'Olivia Smith', role: 'Human Resources', feedback: 'The orientation was well-organized and thorough, providing all the essential information needed to get started effectively.' },
                      { name: 'Derek Hughes', role: 'Operations Coordinator', feedback: 'The onboarding process was efficient, but I would have liked more hands-on training with the systems.' },
                      { name: 'Laura Smith', role: 'Network Administrator', feedback: 'I found the document submission process a bit lengthy, but the overall experience was good.' },
                      { name: 'Michael Johnson', role: 'Software Engineer', feedback: 'The technical training sessions were excellent and comprehensive, covering all the tools and frameworks.' }
                    ].map((feedback, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-blue-500 text-white text-xs">
                              {feedback.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="text-sm font-medium">{feedback.name}</div>
                            <div className="text-xs text-gray-500">{feedback.role}</div>
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">{feedback.feedback}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}