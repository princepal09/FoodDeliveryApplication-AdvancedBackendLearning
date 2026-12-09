export interface ValidationErrorDetail {
  path: string;
  message: string;
}

export interface ErrorDetails {
  code: string;
  message: string;
  details?: ValidationErrorDetail[];
}

export interface ErrorResponse {
  success: false;
  error: ErrorDetails;
  requestId?: string;
  correlationId?: string;
  timestamp?: string;
}
