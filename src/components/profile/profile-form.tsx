"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useProfile } from '@/hooks/use-profile';
import { Loader2, Upload, MapPin } from 'lucide-react';
import { Input } from '../ui/input';
import React from 'react';
import { parseResume } from '@/ai/flows/resume-parser';
import { Separator } from '../ui/separator';

const profileSchema = z.object({
  skills: z
    .string()
    .min(10, "Please list some of your key skills (e.g., React, Python, Figma).")
    .max(500, "Please keep your skills summary under 500 characters."),
  education: z
    .string()
    .min(10, "Please provide some details about your education.")
    .max(500, "Please keep your education summary under 500 characters."),
  preferences: z
    .string()
    .min(10, "Describe your ideal internship (e.g., remote, frontend, startup).")
    .max(500, "Please keep your preferences under 500 characters."),
  location: z
    .string()
    .min(2, "Please enter your location or 'Remote'.")
    .max(100, "Location should be under 100 characters."),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfileForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { profile, saveProfile, isLoading } = useProfile();
  const [isParsing, setIsParsing] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      skills: '',
      education: '',
      preferences: '',
      location: '',
    },
    values: profile || undefined, // Pre-fill form if profile exists
  });

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsParsing(true);
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const text = e.target?.result as string;
        if (!text) {
          toast({ variant: 'destructive', title: 'Could not read file.' });
          setIsParsing(false);
          return;
        }
        
        try {
          const parsedProfile = await parseResume({ resumeText: text });
          form.setValue('skills', parsedProfile.skills, { shouldValidate: true });
          form.setValue('education', parsedProfile.education, { shouldValidate: true });
          toast({
            title: 'Resume Parsed!',
            description: "Your skills and education have been pre-filled. Please review and add your preferences.",
          });
        } catch (error) {
           console.error('Error parsing resume', error);
           toast({
             variant: 'destructive',
             title: 'Parsing Failed',
             description: 'The AI could not parse your resume. Please try a different file or fill the form manually.',
           });
        } finally {
          setIsParsing(false);
        }
      };
      reader.readAsText(file);
    } catch (error) {
      console.error('Error handling file change', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Something went wrong while processing your resume.',
      });
      setIsParsing(false);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };


  const onSubmit = (data: ProfileFormValues) => {
    saveProfile(data);
    toast({
      title: "Profile Saved!",
      description: "We're now finding the best internships for you.",
    });
    router.push('/dashboard');
  };

  if (isLoading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <Form {...form}>
      <div className="space-y-4">
        <Input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".txt,.md,.pdf,.docx"
          />
        <Button 
          variant="outline" 
          onClick={() => fileInputRef.current?.click()}
          disabled={isParsing}
          className="w-full"
        >
          {isParsing ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Upload className="mr-2 h-4 w-4" />
          )}
          {isParsing ? 'Parsing Resume...' : 'Upload & Parse Resume'}
        </Button>
        <div className="flex items-center gap-4">
          <Separator className="flex-1" />
          <span className="text-sm text-muted-foreground">OR</span>
          <Separator className="flex-1" />
        </div>
      </div>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mt-4">
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your Location</FormLabel>
              <FormControl>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="e.g., New York, NY or Remote" {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormDescription>
                Enter your city or type "Remote" if you only want remote roles.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="skills"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Skills</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., React, Node.js, Python, Figma, Market Research..."
                  {...field}
                />
              </FormControl>
              <FormDescription>
                List your technical and soft skills, separated by commas.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="education"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Education & Experience</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., B.S. in Computer Science at University X (2025). Previous intern at Y."
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Briefly describe your educational background and any relevant experience.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="preferences"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Internship Preferences</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., Looking for a remote frontend development role in a fast-paced startup."
                  {...field}
                />
              </FormControl>
              <FormDescription>
                What kind of role, company, and environment are you looking for?
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={form.formState.isSubmitting || isParsing}>
          {(form.formState.isSubmitting || isParsing) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save and Find Internships
        </Button>
      </form>
    </Form>
  );
}
