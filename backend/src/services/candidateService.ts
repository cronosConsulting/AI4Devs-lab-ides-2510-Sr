import { Prisma, Candidate } from '@prisma/client';
import prisma from '../prisma';

export interface CreateCandidateInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  education?: Prisma.InputJsonValue;
  workExperience?: Prisma.InputJsonValue;
  cvFilePath?: string;
  cvFileName?: string;
}

export const createCandidate = async (
  data: CreateCandidateInput
): Promise<Candidate> => {
  return prisma.candidate.create({
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      address: data.address,
      education: data.education,
      workExperience: data.workExperience,
      cvFilePath: data.cvFilePath,
      cvFileName: data.cvFileName,
    },
  });
};
