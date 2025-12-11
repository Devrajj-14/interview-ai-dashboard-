'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CandidateProfile } from '@/types/database';

interface ProfileStrengthCardProps {
  profile: CandidateProfile | null;
}

export function ProfileStrengthCard({ profile }: ProfileStrengthCardProps) {
  const calculateStrength = () => {
    if (!profile) return 0;
    
    let score = 0;
    const maxScore = 100;
    
    if (profile.first_name && profile.last_name) score += 20;
    if (profile.phone) score += 15;
    if (profile.location) score += 15;
    if (profile.resume_url) score += 25;
    if (profile.skills && profile.skills.length > 0) score += 20;
    if (profile.experience_years) score += 5;
    
    return Math.min(score, maxScore);
  };

  const strength = calculateStrength();
  
  const getStrengthColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRecommendations = () => {
    if (!profile) return ['Complete your profile to get started'];
    
    const recommendations = [];
    if (!profile.phone) recommendations.push('Add your phone number for better visibility');
    if (!profile.location) recommendations.push('Add your location to find local opportunities');
    if (!profile.resume_url) recommendations.push('Upload your resume to stand out');
    if (!profile.skills || profile.skills.length === 0) recommendations.push('Add your skills to match with jobs');
    if (!profile.experience_years) recommendations.push('Add your experience level');
    if (profile.skills && profile.skills.length < 5) recommendations.push('Add more skills to improve matching');
    
    return recommendations.length > 0 ? recommendations.slice(0, 3) : ['Your profile looks excellent! 🎉'];
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Strength</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Completion</span>
            <span className={`text-sm font-bold ${getStrengthColor(strength)}`}>
              {strength}%
            </span>
          </div>
          <Progress value={strength} className="h-2" />
        </div>
        
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Recommendations:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            {getRecommendations().map((rec, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                {rec}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}