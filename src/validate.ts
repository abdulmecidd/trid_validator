// Turkish National ID Validation Algorithm
// 
// Rules:
// 1. Turkish ID must be 11 digits
// 2. All digits must be numbers
// 3. First digit cannot be 0
// 4. 10th digit = ((d1+d3+d5+d7+d9) * 7 - (d2+d4+d6+d8)) % 10
// 5. 11th digit = (d1+d2+d3+d4+d5+d6+d7+d8+d9+d10) % 10

import { ValidationResult } from "./interfaces";


export function validateTRID(tc: string): boolean {
  if (tc.length !== 11) return false;

  const d = new Array<number>(11);
  for (let i = 0; i < 11; i++) {
    const code = tc.charCodeAt(i) - 48;
    if (code < 0 || code > 9) return false;
    d[i] = code;
  }

  if (d[0] === 0) return false;

  const oddSum = d[0] + d[2] + d[4] + d[6] + d[8];
  const evenSum = d[1] + d[3] + d[5] + d[7];
  if (((oddSum * 7 - evenSum) % 10 + 10) % 10 !== d[9]) return false;

  const totalSum = d[0] + d[1] + d[2] + d[3] + d[4] + d[5] + d[6] + d[7] + d[8] + d[9];
  if (totalSum % 10 !== d[10]) return false;

  return true;
}

export function validateTRIDDetailed(tc: string): ValidationResult {
  if (tc.length !== 11) return {
    isValid: false,
    errors: [
      {
        code: 'LENGTH_ERROR',
        message: 'TC ID must be 11 digits',
      },
    ],
  };

  const d = new Array<number>(11);
  for (let i = 0; i < 11; i++) {
    const code = tc.charCodeAt(i) - 48;
    if (code < 0 || code > 9) return {
        isValid: false,
        errors: [
            {
                code: 'INVALID_CHARACTER',
                message: 'TC ID must contain only digits',
            },
        ],
    };
    d[i] = code;
  }

  if (d[0] === 0) return {
    isValid: false,
    errors: [
      {
        code: 'INVALID_FIRST_DIGIT',
        message: 'TC ID cannot start with 0',
      },
    ],
  };

  const oddSum = d[0] + d[2] + d[4] + d[6] + d[8];
  const evenSum = d[1] + d[3] + d[5] + d[7];
  if (((oddSum * 7 - evenSum) % 10 + 10) % 10 !== d[9]) return {
    isValid: false,
    errors: [
      {
        code: 'INVALID_TENTH_DIGIT',
        message: 'TC ID 10th digit is invalid',
      },
    ],
  };

  const totalSum = d[0] + d[1] + d[2] + d[3] + d[4] + d[5] + d[6] + d[7] + d[8] + d[9];
  if (totalSum % 10 !== d[10]) return {
    isValid: false,
    errors: [
      {
        code: 'INVALID_ELEVENTH_DIGIT',
        message: 'TC ID 11th digit is invalid',
      },
    ],
  };

  return {
    isValid: true,
    errors: [],
  };
}