'use client';

import { useProfile } from '@/hooks/use-profile';
import { internships } from '@/lib/internships';
import type { MatchedInternship, Profile, Internship } from '@/lib/types';
import { useEffect, useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { FilePlus2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import InternshipList from '@/components/dashboard/internship-list';

const calculateMatches = (
  profile: Profile,
  internshipsData: Internship[]
): MatchedInternship[] => {
  const userSkills = (profile.skills || '')
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean);
    
  const userLocation = (profile.location || '').toLowerCase();

  if (userSkills.length === 0 && !userLocation) {
    return internshipsData.map((internship) => ({
      ...internship,
      matchPercentage: 0,
      matchDescription: 'Add skills and location to your profile to see a match score.',
    }));
  }

  const matches = internshipsData.map((internship) => {
    // Skill matching
    const required = internship.requiredSkills.map((s) => s.toLowerCase());
    const commonSkills = required.filter((skill) => userSkills.includes(skill));
    let matchPercentage =
      required.length > 0
        ? Math.round((commonSkills.length / required.length) * 100)
        : 0;
    
    // Location matching boost
    const internshipLocation = internship.location.toLowerCase();
    if (userLocation && internshipLocation === 'remote') {
        matchPercentage += 10; // Boost for all remote jobs
    } else if (userLocation && userLocation !== 'remote' && internshipLocation.includes(userLocation)) {
        matchPercentage += 15; // Higher boost for local jobs
    }
    matchPercentage = Math.min(matchPercentage, 100); // Cap at 100

    let matchDescription = 'A potential fit based on your profile.';
    if (matchPercentage > 75) {
      matchDescription =
        'An excellent match! Many of your skills align with this role.';
    } else if (matchPercentage > 50) {
      matchDescription =
        'A strong match. You have several key skills for this internship.';
    } else if (matchPercentage > 25) {
        matchDescription =
          'A possible match. You have some of the required skills.';
    }


    return { ...internship, matchPercentage, matchDescription };
  });

  return matches.sort((a, b) => b.matchPercentage - a.matchPercentage);
};

function DashboardSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-48" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="rounded-lg border bg-card p-6 space-y-4">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { profile, isLoading } = useProfile();
  
  const matchedInternships = useMemo(() => {
    if (profile) {
      return calculateMatches(profile, internships);
    }
    return [];
  }, [profile]);

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-full rounded-lg border-2 border-dashed border-border bg-card p-12">
        <FilePlus2 className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-xl font-headline font-semibold">
          Create Your Profile
        </h3>
        <p className="mt-2 mb-4 max-w-sm text-sm text-muted-foreground">
          You have no profile yet. Create one to get personalized internship
          matches from our AI engine.
        </p>
        <Button asChild>
          <Link href="/profile">Create Profile</Link>
        </Button>
      </div>
    );
  }

  return (
    <InternshipList
      internships={matchedInternships}
      profile={profile}
    />
  );
}
