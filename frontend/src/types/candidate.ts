export interface Education {
  institution: string;
  degree: string;
  startDate?: string;
  endDate?: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  startDate?: string;
  endDate?: string;
}

export interface CandidateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  education: Education[];
  workExperience: WorkExperience[];
  cv?: File | null;
}
