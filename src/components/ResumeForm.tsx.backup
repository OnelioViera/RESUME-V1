'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Plus, Trash2, Save, Eye, Download } from 'lucide-react'
import { Resume, ResumeFormData, ContactInfo, ContactField, JobExperience, Education, Certification } from '@/types/resume'
import { toast } from 'sonner'

const initialResumeData: ResumeFormData = {
  contactInfo: {
    name: 'ONELIO VIERA',
    title: 'CAD Designer & Industrial Drafter',
    additionalFields: [
      { id: '1', label: 'Location', value: 'Colorado Springs, CO 80904', type: 'text' },
      { id: '2', label: 'Phone', value: '(813) 731-3013', type: 'phone' },
      { id: '3', label: 'Email', value: 'ojvwebdesign@gmail.com', type: 'email' },
      { id: '4', label: 'Portfolio', value: 'https://bold.pro/my/310d-220419084849/253', type: 'url' }
    ]
  },
  professionalSummary: 'Accomplished CAD Designer and Drafter with over 27 years of diverse experience spanning industrial power plant operations and commercial design. Demonstrated expertise in AutoCAD drafting, scaffolding, shoring, piping, and structural design across major power facilities including Florida Power and Duke Energy. Successfully transitioned from field operations to technical design roles, delivering precision engineering solutions for complex industrial projects. Proven track record of managing large-scale power plant outages and collaborating with cross-functional teams to optimize project outcomes.',
  coreCompetencies: [
    'AutoCAD 2D & 3D Design',
    'AutoCAD Plant 3D',
    'AutoCAD Electrical',
    'ArcGIS Pro',
    'Engineering Blueprints',
    'Mechanical Drawings',
    'Scaffold System Design',
    'Shoring Systems',
    'Structural Design',
    'Piping Systems',
    'Project Estimation',
    'Client Relations'
  ],
  professionalExperience: [
    {
      id: '1',
      jobTitle: 'AutoCAD Drafter & Designer',
      company: 'Brace Industrial Group',
      startDate: 'January 2017',
      endDate: 'June 2022',
      isCurrentJob: false,
      description: [
        'Designed and drafted complex scaffold and shoring systems using AutoCAD for industrial power plant projects',
        'Prepared technical blueprints and schematics for large-scale commercial and industrial installations',
        'Collaborated with architects, engineers, and clients to resolve planning and construction challenges efficiently',
        'Created comprehensive 2D and 3D presentations, elevation drawings, and engineering isometrics',
        'Maintained accuracy and compliance with industry standards across all technical documentation'
      ]
    },
    {
      id: '2',
      jobTitle: 'Project Estimator',
      company: 'Brace Industrial Group',
      startDate: 'December 2015',
      endDate: 'January 2017',
      isCurrentJob: false,
      description: [
        'Estimated materials, labor, and timelines for large-scale power plant outages and maintenance projects',
        'Analyzed field measurements, survey plans, and plot plans to develop accurate project proposals',
        'Prepared comprehensive estimates for management to support planning, organizing, and scheduling operations',
        'Coordinated with clients and project teams to establish objectives, budgets, and schedules',
        'Optimized project plans to adapt to changing site conditions and client requirements'
      ]
    }
  ],
  education: [
    {
      id: '1',
      degree: 'AutoCAD Training',
      school: 'Hillsborough Community College, Tampa, FL',
      graduationDate: '1997'
    },
    {
      id: '2',
      degree: 'Mechanic Insulation Certification',
      school: 'Hillsborough Trade School, Insulators Local 67',
      graduationDate: '1991'
    }
  ],
  certifications: [
    {
      id: '1',
      name: 'AutoCAD Plant 3D Essential Training',
      date: 'January 2024 • 5 hours 49 minutes'
    },
    {
      id: '2',
      name: 'AutoCAD Electrical',
      date: 'Current Certification'
    }
  ]
}

export default function ResumeForm() {
  const [resumeData, setResumeData] = useState<ResumeFormData>(initialResumeData)
  const [isLoading, setIsLoading] = useState(false)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const handleContactInfoChange = (field: keyof ContactInfo, value: string) => {
    setResumeData(prev => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        [field]: value
      }
    }))
  }

  const handleContactFieldChange = (index: number, field: keyof ContactField, value: string) => {
    const newFields = [...resumeData.contactInfo.additionalFields]
    newFields[index] = {
      ...newFields[index],
      [field]: value
    }
    setResumeData(prev => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        additionalFields: newFields
      }
    }))
  }

  const addContactField = () => {
    const newField: ContactField = {
      id: Date.now().toString(),
      label: 'New Field',
      value: '',
      type: 'text'
    }
    setResumeData(prev => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        additionalFields: [...prev.contactInfo.additionalFields, newField]
      }
    }))
  }

  const removeContactField = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        additionalFields: prev.contactInfo.additionalFields.filter((_, i) => i !== index)
      }
    }))
  }

  const handleCompetencyChange = (index: number, value: string) => {
    const newCompetencies = [...resumeData.coreCompetencies]
    newCompetencies[index] = value
    setResumeData(prev => ({
      ...prev,
      coreCompetencies: newCompetencies
    }))
  }

  const addCompetency = () => {
    setResumeData(prev => ({
      ...prev,
      coreCompetencies: [...prev.coreCompetencies, '']
    }))
  }

  const removeCompetency = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      coreCompetencies: prev.coreCompetencies.filter((_, i) => i !== index)
    }))
  }

  const handleJobChange = (index: number, field: keyof JobExperience, value: string | boolean | string[]) => {
    const newJobs = [...resumeData.professionalExperience]
    newJobs[index] = {
      ...newJobs[index],
      [field]: value
    }
    setResumeData(prev => ({
      ...prev,
      professionalExperience: newJobs
    }))
  }

  const addJob = () => {
    const newJob: JobExperience = {
      id: Date.now().toString(),
      jobTitle: '',
      company: '',
      startDate: '',
      endDate: '',
      isCurrentJob: false,
      description: ['']
    }
    setResumeData(prev => ({
      ...prev,
      professionalExperience: [...prev.professionalExperience, newJob]
    }))
  }

  const removeJob = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      professionalExperience: prev.professionalExperience.filter((_, i) => i !== index)
    }))
  }

  const handleEducationChange = (index: number, field: keyof Education, value: string) => {
    const newEducation = [...resumeData.education]
    newEducation[index] = {
      ...newEducation[index],
      [field]: value
    }
    setResumeData(prev => ({
      ...prev,
      education: newEducation
    }))
  }

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      degree: '',
      school: '',
      graduationDate: ''
    }
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newEducation]
    }))
  }

  const removeEducation = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }))
  }

  const handleCertificationChange = (index: number, field: keyof Certification, value: string) => {
    const newCerts = [...resumeData.certifications]
    newCerts[index] = {
      ...newCerts[index],
      [field]: value
    }
    setResumeData(prev => ({
      ...prev,
      certifications: newCerts
    }))
  }

  const addCertification = () => {
    const newCert: Certification = {
      id: Date.now().toString(),
      name: '',
      date: ''
    }
    setResumeData(prev => ({
      ...prev,
      certifications: [...prev.certifications, newCert]
    }))
  }

  const removeCertification = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index)
    }))
  }

  const handleSave = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resumeData),
      })

      if (response.ok) {
        toast.success('Resume saved successfully!')
      } else {
        toast.error('Failed to save resume')
      }
    } catch (error) {
      toast.error('Error saving resume')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownloadPDF = () => {
    window.print()
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Resume Editor</h1>
        <div className="flex gap-2">
          <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Resume Preview</DialogTitle>
              </DialogHeader>
              <ResumePreview resumeData={resumeData} />
            </DialogContent>
          </Dialog>
          <Button onClick={handleDownloadPDF} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
          <Button onClick={handleSave} disabled={isLoading}>
            <Save className="w-4 h-4 mr-2" />
            {isLoading ? 'Saving...' : 'Save Resume'}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="contact" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="contact">Contact</TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="certifications">Certifications</TabsTrigger>
        </TabsList>

        <TabsContent value="contact" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                Contact Information
                <Button onClick={addContactField} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Field
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={resumeData.contactInfo.name}
                    onChange={(e) => handleContactInfoChange('name', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="title">Professional Title</Label>
                  <Input
                    id="title"
                    value={resumeData.contactInfo.title}
                    onChange={(e) => handleContactInfoChange('title', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <Label className="text-sm font-medium">Additional Contact Fields</Label>
                {resumeData.contactInfo.additionalFields.map((field, index) => (
                  <div key={field.id} className="flex gap-2 items-end">
                    <div className="flex-1">
                      <Label>Label</Label>
                      <Input
                        value={field.label}
                        onChange={(e) => handleContactFieldChange(index, 'label', e.target.value)}
                        placeholder="e.g., Location, Phone, Email"
                      />
                    </div>
                    <div className="flex-1">
                      <Label>Value</Label>
                      <Input
                        value={field.value}
                        onChange={(e) => handleContactFieldChange(index, 'value', e.target.value)}
                        placeholder="Enter the value"
                        type={field.type === 'email' ? 'email' : field.type === 'url' ? 'url' : 'text'}
                      />
                    </div>
                    <div className="w-24">
                      <Label>Type</Label>
                      <select
                        value={field.type}
                        onChange={(e) => handleContactFieldChange(index, 'type', e.target.value)}
                        className="w-full h-10 px-3 py-2 text-sm border border-input bg-background rounded-md"
                      >
                        <option value="text">Text</option>
                        <option value="email">Email</option>
                        <option value="phone">Phone</option>
                        <option value="url">URL</option>
                      </select>
                    </div>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Remove Contact Field</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to remove this contact field? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => removeContactField(index)}>
                            Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="summary" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Professional Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={resumeData.professionalSummary}
                onChange={(e) => setResumeData(prev => ({ ...prev, professionalSummary: e.target.value }))}
                rows={6}
                placeholder="Write your professional summary..."
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                Core Competencies
                <Button onClick={addCompetency} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Skill
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {resumeData.coreCompetencies.map((competency, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={competency}
                    onChange={(e) => handleCompetencyChange(index, e.target.value)}
                    placeholder="Enter a skill or competency"
                  />
                  <Button
                    onClick={() => removeCompetency(index)}
                    variant="outline"
                    size="sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="experience" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                Professional Experience
                <Button onClick={addJob} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Job
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {resumeData.professionalExperience.map((job, index) => (
                  <AccordionItem key={job.id} value={job.id}>
                    <AccordionTrigger>
                      {job.jobTitle || 'Untitled Position'} at {job.company || 'Unknown Company'}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Job Title</Label>
                          <Input
                            value={job.jobTitle}
                            onChange={(e) => handleJobChange(index, 'jobTitle', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Company</Label>
                          <Input
                            value={job.company}
                            onChange={(e) => handleJobChange(index, 'company', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Start Date</Label>
                          <Input
                            value={job.startDate}
                            onChange={(e) => handleJobChange(index, 'startDate', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>End Date</Label>
                          <Input
                            value={job.endDate}
                            onChange={(e) => handleJobChange(index, 'endDate', e.target.value)}
                            disabled={job.isCurrentJob}
                          />
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={`current-${index}`}
                          checked={job.isCurrentJob}
                          onChange={(e) => handleJobChange(index, 'isCurrentJob', e.target.checked)}
                        />
                        <Label htmlFor={`current-${index}`}>Current Job</Label>
                      </div>
                      <div>
                        <Label>Job Description</Label>
                        {job.description.map((desc, descIndex) => (
                          <div key={descIndex} className="flex gap-2 mt-2">
                            <Textarea
                              value={desc}
                              onChange={(e) => {
                                const newDesc = [...job.description]
                                newDesc[descIndex] = e.target.value
                                handleJobChange(index, 'description', newDesc)
                              }}
                              rows={2}
                              placeholder="Describe your responsibilities and achievements..."
                            />
                            <Button
                              onClick={() => {
                                const newDesc = job.description.filter((_, i) => i !== descIndex)
                                handleJobChange(index, 'description', newDesc)
                              }}
                              variant="outline"
                              size="sm"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                        <Button
                          onClick={() => {
                            const newDesc = [...job.description, '']
                            handleJobChange(index, 'description', newDesc)
                          }}
                          variant="outline"
                          size="sm"
                          className="mt-2"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add Description
                        </Button>
                      </div>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" size="sm">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Remove Job
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Remove Job Experience</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to remove this job experience? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => removeJob(index)}>
                              Remove
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="education" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                Education
                <Button onClick={addEducation} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Education
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {resumeData.education.map((edu, index) => (
                  <AccordionItem key={edu.id} value={edu.id}>
                    <AccordionTrigger>
                      {edu.degree || 'Untitled Degree'} from {edu.school || 'Unknown School'}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Degree/Certification</Label>
                          <Input
                            value={edu.degree}
                            onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>School/Institution</Label>
                          <Input
                            value={edu.school}
                            onChange={(e) => handleEducationChange(index, 'school', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Location</Label>
                          <Input
                            value={edu.location || ''}
                            onChange={(e) => handleEducationChange(index, 'location', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Graduation Date</Label>
                          <Input
                            value={edu.graduationDate || ''}
                            onChange={(e) => handleEducationChange(index, 'graduationDate', e.target.value)}
                          />
                        </div>
                      </div>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" size="sm">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Remove Education
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Remove Education</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to remove this education entry? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => removeEducation(index)}>
                              Remove
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="certifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                Certifications
                <Button onClick={addCertification} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Certification
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {resumeData.certifications.map((cert, index) => (
                  <AccordionItem key={cert.id} value={cert.id}>
                    <AccordionTrigger>
                      {cert.name || 'Untitled Certification'}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Certification Name</Label>
                          <Input
                            value={cert.name}
                            onChange={(e) => handleCertificationChange(index, 'name', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Date/Details</Label>
                          <Input
                            value={cert.date}
                            onChange={(e) => handleCertificationChange(index, 'date', e.target.value)}
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Description (Optional)</Label>
                        <Textarea
                          value={cert.description || ''}
                          onChange={(e) => handleCertificationChange(index, 'description', e.target.value)}
                          rows={2}
                          placeholder="Additional details about this certification..."
                        />
                      </div>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" size="sm">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Remove Certification
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Remove Certification</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to remove this certification? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => removeCertification(index)}>
                              Remove
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Resume Preview Component
function ResumePreview({ resumeData }: { resumeData: ResumeFormData }) {
  return (
    <div className="resume-preview bg-white p-8 max-w-4xl mx-auto">
      <style jsx>{`
        .resume-preview {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .header {
          background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
          color: white;
          padding: 50px 40px;
          position: relative;
          overflow: hidden;
        }
        .header::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          animation: pulse 15s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .header-content {
          position: relative;
          z-index: 1;
        }
        .resume-preview h1 {
          font-size: 42px;
          margin-bottom: 10px;
          font-weight: 700;
          letter-spacing: 1px;
        }
        .title {
          font-size: 20px;
          color: #3498db;
          margin-bottom: 25px;
          font-weight: 500;
        }
        .contact-info {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          font-size: 14px;
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .contact-item::before {
          content: '●';
          color: #3498db;
        }
        .content {
          padding: 40px;
        }
        .section {
          margin-bottom: 35px;
        }
        .section-title {
          font-size: 24px;
          color: #2c3e50;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 3px solid #3498db;
          font-weight: 700;
        }
        .summary-text {
          color: #555;
          line-height: 1.8;
          font-size: 15px;
        }
        .job {
          margin-bottom: 25px;
          padding-left: 20px;
          border-left: 3px solid #3498db;
        }
        .job-header {
          margin-bottom: 12px;
        }
        .job-title {
          font-size: 18px;
          color: #2c3e50;
          font-weight: 600;
          margin-bottom: 5px;
        }
        .company {
          font-size: 16px;
          color: #3498db;
          font-weight: 500;
        }
        .date {
          color: #7f8c8d;
          font-size: 14px;
          font-style: italic;
        }
        .job-description {
          color: #555;
          line-height: 1.7;
          margin-top: 10px;
        }
        .job-description ul {
          list-style: none;
          padding: 0;
        }
        .job-description li {
          padding: 6px 0;
          padding-left: 20px;
          position: relative;
        }
        .job-description li::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: #3498db;
          font-weight: bold;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 12px;
        }
        .skill-item {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 12px 18px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
        }
        .education-item {
          margin-bottom: 20px;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 8px;
          border-left: 4px solid #3498db;
        }
        .degree {
          font-size: 16px;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 5px;
        }
        .school {
          color: #3498db;
          font-size: 15px;
          margin-bottom: 3px;
        }
        .cert-item {
          background: #e8f4f8;
          padding: 12px 18px;
          border-radius: 8px;
          margin-bottom: 10px;
          border-left: 4px solid #3498db;
        }
        .cert-name {
          font-weight: 600;
          color: #2c3e50;
          font-size: 15px;
        }
        .cert-date {
          color: #7f8c8d;
          font-size: 13px;
          margin-top: 3px;
        }
      `}</style>
      
      <div className="header">
        <div className="header-content">
          <h1>{resumeData.contactInfo.name}</h1>
          <div className="title">{resumeData.contactInfo.title}</div>
          <div className="contact-info">
            {resumeData.contactInfo.additionalFields.map((field, index) => (
              <div key={index} className="contact-item">
                {field.type === 'url' ? (
                  <a href={field.value} style={{ color: '#3498db', textDecoration: 'none' }}>
                    {field.label}
                  </a>
                ) : (
                  field.value
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="content">
        <div className="section">
          <h2 className="section-title">Professional Summary</h2>
          <p className="summary-text">{resumeData.professionalSummary}</p>
        </div>

        <div className="section">
          <h2 className="section-title">Core Competencies</h2>
          <div className="skills-grid">
            {resumeData.coreCompetencies.map((skill, index) => (
              <div key={index} className="skill-item">{skill}</div>
            ))}
          </div>
        </div>

        <div className="section">
          <h2 className="section-title">Professional Experience</h2>
          {resumeData.professionalExperience.map((job, index) => (
            <div key={index} className="job">
              <div className="job-header">
                <div className="job-title">{job.jobTitle}</div>
                <div className="company">{job.company}</div>
                <div className="date">
                  {job.startDate} - {job.isCurrentJob ? 'Present' : job.endDate}
                </div>
              </div>
              <div className="job-description">
                <ul>
                  {job.description.map((desc, descIndex) => (
                    <li key={descIndex}>{desc}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="section">
          <h2 className="section-title">Education</h2>
          {resumeData.education.map((edu, index) => (
            <div key={index} className="education-item">
              <div className="degree">{edu.degree}</div>
              <div className="school">{edu.school}</div>
              {edu.graduationDate && <div className="date">{edu.graduationDate}</div>}
            </div>
          ))}
        </div>

        <div className="section">
          <h2 className="section-title">Professional Certifications</h2>
          {resumeData.certifications.map((cert, index) => (
            <div key={index} className="cert-item">
              <div className="cert-name">{cert.name}</div>
              <div className="cert-date">{cert.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
