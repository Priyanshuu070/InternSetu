'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { analyzeSkillGaps, SkillGapAnalysisOutput } from '@/ai/flows/skill-gap-analysis';
import type { MatchedInternship, Profile } from '@/lib/types';
import { Loader2, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface SkillGapDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  internship: MatchedInternship;
  profile: Profile;
}

export default function SkillGapDialog({
  open,
  onOpenChange,
  internship,
  profile,
}: SkillGapDialogProps) {
  const [analysis, setAnalysis] = useState<SkillGapAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const candidateProfile = `Skills: ${profile.skills}. Education & Experience: ${profile.education}. Preferences: ${profile.preferences}`;
      const targetInternships = `Title: ${internship.title} at ${internship.company}. Description: ${internship.description}. Required Skills: ${internship.requiredSkills.join(', ')}`;
      
      const result = await analyzeSkillGaps({ candidateProfile, targetInternships });
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setError('An error occurred while analyzing the skill gap. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChange = (isOpen: boolean) => {
    onOpenChange(isOpen);
    if (!isOpen) {
      // Reset state when closing
      setAnalysis(null);
      setError(null);
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">
            Skill Gap Analysis for {internship.title}
          </DialogTitle>
          <DialogDescription>
            Here's an AI-powered analysis of how your profile aligns with this
            internship and where you can improve.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6">
          {!analysis && !isLoading && !error && (
             <div className="text-center p-8 flex flex-col items-center justify-center bg-secondary rounded-lg">
                <Wand2 className="h-12 w-12 text-primary mb-4"/>
                <p className="text-muted-foreground mb-4">Click the button below to generate your personalized skill gap analysis.</p>
                <Button onClick={handleAnalyze}>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Analyze Now
                </Button>
             </div>
          )}

          {isLoading && (
            <div className="flex items-center justify-center p-8 space-x-2 text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
              <span className="font-medium">AI is analyzing...</span>
            </div>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertTitle>Analysis Failed</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {analysis && (
            <div className="space-y-4 animate-in fade-in-50">
              <div>
                <h3 className="font-headline font-semibold text-lg mb-2">Identified Skill Gaps</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{analysis.skillGaps}</p>
              </div>
              <div>
                <h3 className="font-headline font-semibold text-lg mb-2">Recommendations for You</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{analysis.recommendations}</p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
