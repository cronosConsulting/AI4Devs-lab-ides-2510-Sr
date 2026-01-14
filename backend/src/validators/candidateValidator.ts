import { body } from 'express-validator';

const parseJsonField = (fieldName: string) =>
  body(fieldName)
    .optional({ nullable: true })
    .customSanitizer((value) => {
      if (typeof value !== 'string') return value;
      const trimmed = value.trim();
      if (!trimmed) return undefined;
      try {
        return JSON.parse(trimmed);
      } catch (err) {
        throw new Error(`${fieldName} must be valid JSON`);
      }
    })
    .custom((value) => {
      if (value === undefined) return true;
      const isObject = typeof value === 'object' && value !== null;
      if (!isObject) {
        throw new Error(`${fieldName} must be an object or array`);
      }
      return true;
    });

export const validateCandidate = [
  body('firstName').notEmpty().withMessage('firstName is required'),
  body('lastName').notEmpty().withMessage('lastName is required'),
  body('email').isEmail().withMessage('email must be valid'),
  body('phone').optional({ nullable: true }).isString().withMessage('phone must be a string'),
  body('address').optional({ nullable: true }).isString().withMessage('address must be a string'),
  parseJsonField('education'),
  parseJsonField('workExperience'),
];
