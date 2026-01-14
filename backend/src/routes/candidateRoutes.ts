import { Router } from 'express';
import upload from '../middleware/uploadMiddleware';
import { validateCandidate } from '../validators/candidateValidator';
import { createCandidateHandler } from '../controllers/candidateController';

const router = Router();

router.post('/', upload.single('cv'), validateCandidate, createCandidateHandler);

export default router;
