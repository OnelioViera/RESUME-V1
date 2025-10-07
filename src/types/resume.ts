export interface ContactField {
  id: string
  label: string
  value: string
  type: 'text' | 'email' | 'phone' | 'url'
}

export interface ContactInfo {
  name: string
  title: string
  additionalFields: ContactField[]
}

export interface JobExperience {
  id: string
  jobTitle: string
  company: string
  startDate: string
  endDate: string
  isCurrentJob: boolean
  description: string[]
}

export interface Education {
  id: string
  degree: string
  school: string
  location?: string
  graduationDate?: string
  isCurrent?: boolean
}

export interface Certification {
  id: string
  name: string
  date: string
  description?: string
}

export interface Resume {
  _id?: string
  userId?: string
  contactInfo: ContactInfo
  professionalSummary: string
  coreCompetencies: string[]
  professionalExperience: JobExperience[]
  education: Education[]
  certifications: Certification[]
  createdAt?: Date
  updatedAt?: Date
}

export interface ResumeFormData {
  contactInfo: ContactInfo
  professionalSummary: string
  coreCompetencies: string[]
  professionalExperience: JobExperience[]
  education: Education[]
  certifications: Certification[]
}

export type ResumeTemplate = 'classic' | 'modern' | 'minimalist' | 'professional'

export interface ResumeFormDataWithTemplate extends ResumeFormData {
  selectedTemplate: ResumeTemplate
}
