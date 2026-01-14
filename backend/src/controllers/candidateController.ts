import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { createCandidate } from '../services/candidateService';

export const createCandidateHandler = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const file = req.file;

  try {
    const candidate = await createCandidate({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
      education: req.body.education,
      workExperience: req.body.workExperience,
      cvFilePath: file?.path,
      cvFileName: file?.filename,
    });

    return res.status(201).json({
      message: 'Candidate created successfully',
      data: candidate,
    });
  } catch (error) {
    console.error('Error creating candidate', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
