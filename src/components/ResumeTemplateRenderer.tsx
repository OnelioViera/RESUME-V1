'use client'

import { ResumeFormData, ResumeTemplate } from '@/types/resume'
import ClassicTemplate from './templates/ClassicTemplate'
import ModernTemplate from './templates/ModernTemplate'
import MinimalistTemplate from './templates/MinimalistTemplate'
import ProfessionalTemplate from './templates/ProfessionalTemplate'

interface ResumeTemplateRendererProps {
  resumeData: ResumeFormData
  template: ResumeTemplate
}

export default function ResumeTemplateRenderer({ resumeData, template }: ResumeTemplateRendererProps) {
  switch (template) {
    case 'classic':
      return <ClassicTemplate resumeData={resumeData} />
    case 'modern':
      return <ModernTemplate resumeData={resumeData} />
    case 'minimalist':
      return <MinimalistTemplate resumeData={resumeData} />
    case 'professional':
      return <ProfessionalTemplate resumeData={resumeData} />
    default:
      return <ClassicTemplate resumeData={resumeData} />
  }
}
