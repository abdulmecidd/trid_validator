export type ValidationResult = {
  isValid: boolean;
  errors: ValidationError[];
}

export type ValidationError = {
  code: string;
  message: string;
}