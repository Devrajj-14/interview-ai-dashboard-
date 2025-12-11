'use client';

import { useAuthStore } from '@/stores/useAuthStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Users, 
  Briefcase, 
  FileText, 
  User, 
  Settings,
  BarChart3,
  Building
} from 'lucide-react';
import { useEffect } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, setUser } = useAuthStore();

  // Mock user for demo purposes - always set a demo user
  useEffect(() => {
    const mockUser = {
      id: 'demo-user-id',
      email: 'demo@example.com',
      role: pathname.includes('/admin') ? 'admin' as const : 
            pathname.includes('/recruiter') ? 'recruiter' as const : 
            'candidate' as const,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setUser(mockUser);
  }, [pathname, setUser]);

  const getNavigationItems = () => {
    if (pathname.includes('/admin')) {
      return [
        { href: '/dashboard/admin', label: 'Overview', icon: Home },
        { href: '/dashboard/admin/users', label: 'Users', icon: Users },
        { href: '/dashboard/admin/jobs', label: 'Jobs', icon: Briefcase },
        { href: '/dashboard/admin/applications', label: 'Applications', icon: FileText },
        { href: '/dashboard/admin/settings/pipeline', label: 'Settings', icon: Settings },
      ];
    } else if (pathname.includes('/recruiter')) {
      return [
        { href: '/dashboard/recruiter', label: 'Overview', icon: Home },
        { href: '/dashboard/recruiter/jobs', label: 'Jobs', icon: Briefcase },
        { href: '/dashboard/recruiter/candidates', label: 'Candidates', icon: Users },
        { href: '/dashboard/recruiter/analytics', label: 'Analytics', icon: BarChart3 },
      ];
    } else {
      return [
        { href: '/dashboard/candidate', label: 'Overview', icon: Home },
        { href: '/dashboard/candidate/jobs', label: 'Browse Jobs', icon: Briefcase },
        { href: '/dashboard/candidate/applications', label: 'Applications', icon: FileText },
        { href: '/dashboard/candidate/profile', label: 'Profile', icon: User },
      ];
    }
  };

  const navigationItems = getNavigationItems();
  const currentRole = pathname.includes('/admin') ? 'Admin' : 
                     pathname.includes('/recruiter') ? 'Recruiter' : 
                     'Candidate';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Demo Banner */}
      <div className="bg-blue-600 text-white text-center py-2 px-4">
        <p className="text-sm">
          🎯 <strong>Demo Mode</strong> - Explore all features freely! No login required. 
          <Link href="/" className="underline ml-2">← Back to Home</Link>
        </p>
      </div>
      
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-sm border-r min-h-screen">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-8">
              <Building className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="font-bold text-lg">Interview AI</h1>
                <p className="text-xs text-muted-foreground">{currentRole} Portal</p>
              </div>
            </div>
            
            <nav className="space-y-2">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                
                return (
                  <Button
                    key={item.href}
                    asChild
                    variant={isActive ? "default" : "ghost"}
                    className="w-full justify-start"
                  >
                    <Link href={item.href}>
                      <Icon className="w-4 h-4 mr-3" />
                      {item.label}
                    </Link>
                  </Button>
                );
              })}
            </nav>
            
            {/* Role Switcher */}
            <div className="mt-8 pt-4 border-t">
              <p className="text-xs text-muted-foreground mb-2 px-3">Switch Role</p>
              <div className="space-y-1">
                <Button
                  asChild
                  variant={pathname.includes('/candidate') ? "default" : "ghost"}
                  size="sm"
                  className="w-full justify-start"
                >
                  <Link href="/dashboard/candidate">
                    <Users className="w-3 h-3 mr-2" />
                    Candidate
                  </Link>
                </Button>
                <Button
                  asChild
                  variant={pathname.includes('/recruiter') ? "default" : "ghost"}
                  size="sm"
                  className="w-full justify-start"
                >
                  <Link href="/dashboard/recruiter">
                    <Building className="w-3 h-3 mr-2" />
                    Recruiter
                  </Link>
                </Button>
                <Button
                  asChild
                  variant={pathname.includes('/admin') ? "default" : "ghost"}
                  size="sm"
                  className="w-full justify-start"
                >
                  <Link href="/dashboard/admin">
                    <Settings className="w-3 h-3 mr-2" />
                    Admin
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-6 left-6 right-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-sm">
                  <div className="font-medium">Demo User</div>
                  <div className="text-muted-foreground capitalize">{currentRole}</div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3" asChild>
                  <Link href="/">
                    <Home className="w-3 h-3 mr-2" />
                    Back to Home
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="p-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}