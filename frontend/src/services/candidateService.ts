import { CandidateFormData, Education, WorkExperience } from '../types/candidate';

const API_URL = 'http://localhost:3010/api/candidates';

const sanitizeEntries = <T extends Education | WorkExperience>(entries: T[]): T[] =>
  entries
    .map((entry) => {
      const trimmed: T = { ...entry };
      (Object.keys(trimmed) as Array<keyof T>).forEach((key) => {
        const value = trimmed[key];
        if (typeof value === 'string') {
          trimmed[key] = value.trim() as T[keyof T];
        }
      });
      return trimmed;
    })
    .filter((entry) =>
      Object.values(entry).some((value) => (typeof value === 'string' ? value.trim() !== '' : !!value))
    );

export const createCandidate = async (data: CandidateFormData) => {
  const formData = new FormData();

  formData.append('firstName', data.firstName.trim());
  formData.append('lastName', data.lastName.trim());
  formData.append('email', data.email.trim());
  if (data.phone) formData.append('phone', data.phone.trim());
  if (data.address) formData.append('address', data.address.trim());

  const sanitizedEducation = sanitizeEntries(data.education);
  const sanitizedWork = sanitizeEntries(data.workExperience);

  if (sanitizedEducation.length) {
    formData.append('education', JSON.stringify(sanitizedEducation));
  }

  if (sanitizedWork.length) {
    formData.append('workExperience', JSON.stringify(sanitizedWork));
  }

  if (data.cv) {
    formData.append('cv', data.cv);
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const message = errorBody?.message || 'Error al crear el candidato';
    throw new Error(message);
  }

  return response.json();
};
