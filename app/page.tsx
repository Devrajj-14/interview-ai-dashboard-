import Link from 'next/link';
import { Users, Briefcase } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen flex">
      {/* Candidate Dashboard - Left Half */}
      <Link href="/dashboard/candidate" className="w-1/2 bg-blue-500">
        <div className="h-screen flex flex-col items-center justify-center text-white">
          <Users className="w-24 h-24 mb-6" />
          <h2 className="text-6xl font-bold mb-2 text-center">
            Candidate
          </h2>
          <h3 className="text-2xl text-center">
            Dashboard
          </h3>
        </div>
      </Link>

      {/* Recruiter Dashboard - Right Half */}
      <Link href="/dashboard/recruiter" className="w-1/2 bg-green-500">
        <div className="h-screen flex flex-col items-center justify-center text-white">
          <Briefcase className="w-24 h-24 mb-6" />
          <h2 className="text-6xl font-bold mb-2 text-center">
            Recruiter
          </h2>
          <h3 className="text-2xl text-center">
            Dashboard
          </h3>
        </div>
      </Link>
    </div>
  );
}