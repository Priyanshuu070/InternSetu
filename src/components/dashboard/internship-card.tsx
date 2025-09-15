'use client';

import { useState } from 'react';
import type { MatchedInternship, Profile } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Building, MapPin } from 'lucide-react';
import SkillGapDialog from './skill-gap-dialog';

interface InternshipCardProps {
  internship: MatchedInternship;
  profile: Profile;
}

export default function InternshipCard({
  internship,
  profile,
}: InternshipCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <Card className="flex flex-col h-full">
        <CardHeader>
          <div className="flex justify-between items-start gap-4">
            <CardTitle className="font-headline text-xl">
              {internship.title}
            </CardTitle>
            <Badge variant="secondary" className="whitespace-nowrap">
              {internship.matchPercentage}% Match
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Building className="h-4 w-4" /> {internship.company}
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {internship.location}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
          <Progress value={internship.matchPercentage} aria-label={`${internship.matchPercentage}% match`} />
          <CardDescription>{internship.matchDescription}</CardDescription>
          <div className="flex flex-wrap gap-2">
            {internship.requiredSkills.slice(0, 4).map((skill) => (
              <Badge key={skill} variant="outline">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={() => setIsDialogOpen(true)}>
            Analyze Skill Gaps
          </Button>
        </CardFooter>
      </Card>
      <SkillGapDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        internship={internship}
        profile={profile}
      />
    </>
  );
}
