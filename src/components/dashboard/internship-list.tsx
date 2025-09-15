'use client';

import type { MatchedInternship, Profile } from '@/lib/types';
import InternshipCard from '@/components/dashboard/internship-card';

interface InternshipListProps {
  internships: MatchedInternship[];
  profile: Profile;
}

export default function InternshipList({
  internships,
  profile,
}: InternshipListProps) {
  if (internships.length === 0) {
    return (
      <div className="text-center py-16">
        <h3 className="font-headline text-2xl">No Internships Found</h3>
        <p className="text-muted-foreground">
          We couldn't find any internships based on your profile. Try updating
          your skills.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="font-headline text-2xl font-bold tracking-tight">
        Your Top Matches
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {internships.map((internship) => (
          <InternshipCard
            key={internship.id}
            internship={internship}
            profile={profile}
          />
        ))}
      </div>
    </div>
  );
}
