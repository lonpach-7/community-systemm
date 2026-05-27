// Theme and UI Types
export type Theme = 'light' | 'dark';

export interface ThemeColors {
  primary: string;
  background: string;
  card: string;
  border: string;
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
  shadow: string;
}

// Form Builder Types
export interface FormField {
  id: string;
  type: 'short-answer' | 'paragraph' | 'multiple-choice' | 'checkboxes' | 'dropdown' | 'file-upload' | 'rating';
  title: string;
  description?: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
  };
}

export interface Form {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
  theme?: {
    primaryColor: string;
    darkMode: boolean;
  };
  acceptResponses: boolean;
  limitResponses?: number;
  emailCollection: boolean;
  createdAt: Date;
  updatedAt: Date;
  responseCount: number;
}

export interface FormResponse {
  id: string;
  formId: string;
  responses: Record<string, unknown>;
  submittedAt: Date;
  email?: string;
}

export interface FormTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  fields: FormField[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
}
