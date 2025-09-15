"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Profile } from '@/lib/types';

const PROFILE_KEY = 'internsetu-profile';

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(PROFILE_KEY);
      if (item) {
        setProfile(JSON.parse(item));
      }
    } catch (error) {
      console.error('Failed to parse profile from localStorage', error);
      setProfile(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveProfile = useCallback((newProfile: Profile) => {
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(newProfile));
      setProfile(newProfile);
    } catch (error) {
      console.error('Failed to save profile to localStorage', error);
    }
  }, []);

  const clearProfile = useCallback(() => {
    try {
      window.localStorage.removeItem(PROFILE_KEY);
      setProfile(null);
    } catch (error) {
      console.error('Failed to clear profile from localStorage', error);
    }
  }, []);

  return { profile, saveProfile, clearProfile, isLoading };
}
