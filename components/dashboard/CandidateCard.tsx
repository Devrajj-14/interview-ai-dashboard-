'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CandidateProfile } from '@/types/database';
import { User, MapPin, Briefcase, Star } from 'lucide-react';

interface CandidateCardProps {
  candidate: CandidateProfile;
  onViewProfile?: (candidateId: string) => void;
  showActions?: boolean;
}

export function CandidateCard({ 
  candidate, 
  onViewProfile, 
  showActions = true 
}: CandidateCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold">
                {candidate.first_name} {candidate.last_name}
              </h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                {candidate.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{candidate.location}</span>
                  </div>
                )}
                {candidate.experience_years && (
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-3 h-3" />
                    <span>{candidate.experience_years} years</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-medium">4.8</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {candidate.skills && candidate.skills.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {candidate.skills.slice(0, 3).map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {candidate.skills.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{candidate.skills.length - 3} more
              </Badge>
            )}
          </div>
        )}
        
        {showActions && onViewProfile && (
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => onViewProfile(candidate.id)}
          >
            View Profile
          </Button>
        )}
      </CardContent>
    </Card>
  );
}