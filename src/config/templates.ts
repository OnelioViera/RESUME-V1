export type ResumeTemplate = 'classic' | 'modern' | 'minimalist' | 'professional'

export interface TemplateConfig {
  id: ResumeTemplate
  name: string
  description: string
  colors: {
    primary: string
    secondary: string
    accent: string
  }
}

export const templates: Record<ResumeTemplate, TemplateConfig> = {
  classic: {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional resume with professional gradient header',
    colors: {
      primary: '#2c3e50',
      secondary: '#34495e',
      accent: '#3498db'
    }
  },
  modern: {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary design with vibrant purple gradients',
    colors: {
      primary: '#667eea',
      secondary: '#764ba2',
      accent: '#f093fb'
    }
  },
  minimalist: {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Clean and simple black and white layout',
    colors: {
      primary: '#1a202c',
      secondary: '#2d3748',
      accent: '#4a5568'
    }
  },
  professional: {
    id: 'professional',
    name: 'Professional',
    description: 'Corporate-style with navy blue color scheme',
    colors: {
      primary: '#1e40af',
      secondary: '#3b82f6',
      accent: '#60a5fa'
    }
  }
}
