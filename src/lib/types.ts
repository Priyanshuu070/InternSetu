export type Profile = {
  skills: string;
  education: string;
  preferences: string;
  location: string;
};

export type Internship = {
  id: string;
  title: string;
  company: string;
  description: string;
  requiredSkills: string[];
  location: string;
};

export type MatchedInternship = Internship & {
  matchPercentage: number;
  matchDescription: string;
};
