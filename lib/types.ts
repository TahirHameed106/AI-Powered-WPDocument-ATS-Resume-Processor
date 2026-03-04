export interface UserPreferences {
  _id?: string;
  userId: string;
  fontFamily: string;
  fontSize: number;
  lineSpacing: number;
  marginTop: number;
  marginBottom: number;
  marginLeft: number;
  marginRight: number;
  primaryColor: string;
  secondaryColor: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DocumentChunk {
  index: number;
  content: string;
  wordCount: number;
}

export interface BatchEditRequest {
  documentText: string;
  command: string;
  preferences?: UserPreferences;
}

export interface BatchEditResponse {
  editedText: string;
  changesApplied: string[];
  tokensUsed?: number;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
  };
  summary?: string;
  experience: Array<{
    company: string;
    title: string;
    startDate: string;
    endDate: string;
    description: string[];
    keywords?: string[];
  }>;
  education: Array<{
    institution: string;
    degree: string;
    field: string;
    graduationDate: string;
    gpa?: string;
  }>;
  projects: Array<{
    name: string;
    description: string;
    technologies: string[];
    url?: string;
  }>;
  skills: {
    technical: string[];
    soft: string[];
    tools: string[];
  };
  certifications?: Array<{
    name: string;
    issuer: string;
    date: string;
  }>;
}

export interface ATSOptimizationResult {
  atsScore: number;
  optimizedResume: ResumeData;
  missingSkills: string[];
  matchedKeywords: string[];
  recommendations: string[];
  isProjectFirst: boolean;
}

export interface UploadedDocument {
  fileName: string;
  fileType: 'pdf' | 'docx' | 'txt';
  content: string;
  wordCount: number;
  uploadedAt: Date;
}
