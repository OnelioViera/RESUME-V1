'use client'

import { ResumeFormData } from '@/types/resume'

interface ProfessionalTemplateProps {
  resumeData: ResumeFormData
}

export default function ProfessionalTemplate({ resumeData }: ProfessionalTemplateProps) {
  return (
    <div className="resume-preview bg-white p-8 max-w-4xl mx-auto">
      <style jsx>{`
        .resume-preview {
          font-family: 'Georgia', 'Times New Roman', serif;
        }
        .header {
          background: #1e40af;
          color: white;
          padding: 50px 40px;
          position: relative;
        }
        .header::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: #3b82f6;
        }
        .resume-preview h1 {
          font-size: 40px;
          margin-bottom: 12px;
          font-weight: 600;
          letter-spacing: 1px;
        }
        .title {
          font-size: 18px;
          color: #60a5fa;
          margin-bottom: 25px;
          font-weight: 400;
        }
        .contact-info {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          font-size: 14px;
          font-weight: 300;
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .contact-item::before {
          content: '•';
          color: #60a5fa;
        }
        .content {
          padding: 40px;
        }
        .section {
          margin-bottom: 35px;
        }
        .section-title {
          font-size: 22px;
          color: #1e40af;
          margin-bottom: 20px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 2px solid #3b82f6;
          padding-bottom: 8px;
        }
        .summary-text {
          color: #374151;
          line-height: 1.7;
          font-size: 15px;
          font-weight: 400;
        }
        .job {
          margin-bottom: 25px;
          padding: 20px;
          background: #f8fafc;
          border-left: 4px solid #1e40af;
          border-radius: 0 8px 8px 0;
        }
        .job-header {
          margin-bottom: 12px;
        }
        .job-title {
          font-size: 18px;
          color: #1e40af;
          font-weight: 600;
          margin-bottom: 5px;
        }
        .company {
          font-size: 16px;
          color: #374151;
          font-weight: 500;
          margin-bottom: 4px;
        }
        .date {
          color: #6b7280;
          font-size: 13px;
          font-weight: 400;
          font-style: italic;
        }
        .job-description {
          color: #374151;
          line-height: 1.6;
          margin-top: 12px;
        }
        .job-description ul {
          list-style: none;
          padding: 0;
        }
        .job-description li {
          padding: 5px 0;
          padding-left: 20px;
          position: relative;
          font-size: 14px;
        }
        .job-description li::before {
          content: '▶';
          position: absolute;
          left: 0;
          color: #3b82f6;
          font-size: 10px;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 10px;
        }
        .skill-item {
          background: #1e40af;
          color: white;
          padding: 10px 16px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 500;
          text-align: center;
        }
        .education-item {
          margin-bottom: 20px;
          padding: 18px;
          background: #f1f5f9;
          border-radius: 6px;
          border-left: 4px solid #3b82f6;
        }
        .degree {
          font-size: 16px;
          font-weight: 600;
          color: #1e40af;
          margin-bottom: 5px;
        }
        .school {
          color: #374151;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 3px;
        }
        .cert-item {
          background: #eff6ff;
          padding: 15px 18px;
          border-radius: 6px;
          margin-bottom: 10px;
          border-left: 4px solid #60a5fa;
        }
        .cert-name {
          font-weight: 600;
          color: #1e40af;
          font-size: 14px;
          margin-bottom: 3px;
        }
        .cert-date {
          color: #6b7280;
          font-size: 12px;
          font-weight: 400;
        }
      `}</style>
      
      <div className="header">
        <h1>{resumeData.contactInfo.name}</h1>
        <div className="title">{resumeData.contactInfo.title}</div>
        <div className="contact-info">
          {resumeData.contactInfo.additionalFields.map((field, index) => (
            <div key={index} className="contact-item">
              {field.type === 'url' ? (
                <a href={field.value} style={{ color: '#60a5fa', textDecoration: 'none' }}>
                  {field.label}
                </a>
              ) : (
                field.value
              )}
            </div>
          ))}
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
