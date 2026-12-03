export interface ApiResponse<T> {
  success: boolean;
  message?: string | null;
  data?: T | null;
  metadata?: { count?: number | null } | null;
  traceId?: string | null;
}

export interface OperationResponse {
  success: boolean;
  message?: string | null;
  traceId?: string | null;
  data?: { id?: number | null } | null;
}

export interface ProblemDetails {
  title?: string;
  detail?: string;
  status?: number;
  code?: string;
  traceId?: string;
  errors?: Record<string, string[]>;
}

export function problemMessage(error: any, fallback: string): string {
  const problem = error?.error as ProblemDetails | undefined;
  const validation = problem?.errors && Object.values(problem.errors).flat().find(Boolean);
  return validation || problem?.detail || problem?.title || fallback;
}

/** Get the first settings record when the API returns a collection. */
export function securityPolicyData<T>(data: T | T[] | null | undefined): T | undefined {
  return Array.isArray(data) ? data[0] : data ?? undefined;
}

/** Adapt the API's password policy to the existing form-control model. */
export function passwordPolicyView(policy: any): any {
  return {
    ...policy,
    PasswordValidationRequired: policy.passwordValidationRequired,
    MinimumLength: policy.minimumLength,
    Numbers: policy.numbers,
    UppercaseCharacters: policy.uppercaseCharacters,
    LowercaseCharacters: policy.lowercaseCharacters,
    SpecialCharacters: policy.specialCharacters,
  };
}
