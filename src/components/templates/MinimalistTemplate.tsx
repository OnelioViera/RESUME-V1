'use client'

import { ResumeFormData } from '@/types/resume'

interface MinimalistTemplateProps {
  resumeData: ResumeFormData
}

export default function MinimalistTemplate({ resumeData }: MinimalistTemplateProps) {
  return (
    <div className="resume-preview bg-white p-8 max-w-4xl mx-auto">
      <style jsx>{`
        .resume-preview {
          font-family: 'Helvetica Neue', Arial, sans-serif;
        }
        .header {
          background: white;
          color: #1a202c;
          padding: 60px 40px 40px 40px;
          border-bottom: 3px solid #1a202c;
        }
        .resume-preview h1 {
          font-size: 36px;
          margin-bottom: 8px;
          font-weight: 300;
          letter-spacing: 2px;
          text-transform: uppercase;
        }
        .title {
          font-size: 16px;
          color: #4a5568;
          margin-bottom: 30px;
          font-weight: 400;
          letter-spacing: 1px;
        }
        .contact-info {
          display: flex;
          flex-wrap: wrap;
          gap: 30px;
          font-size: 13px;
          color: #718096;
          font-weight: 300;
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .content {
          padding: 50px 40px;
        }
        .section {
          margin-bottom: 50px;
        }
        .section-title {
          font-size: 18px;
          color: #1a202c;
          margin-bottom: 25px;
          font-weight: 400;
          text-transform: uppercase;
          letter-spacing: 2px;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 10px;
        }
        .summary-text {
          color: #4a5568;
          line-height: 1.8;
          font-size: 14px;
          font-weight: 300;
        }
        .job {
          margin-bottom: 35px;
          padding-bottom: 25px;
          border-bottom: 1px solid #f7fafc;
        }
        .job:last-child {
          border-bottom: none;
        }
        .job-header {
          margin-bottom: 15px;
        }
        .job-title {
          font-size: 16px;
          color: #1a202c;
          font-weight: 500;
          margin-bottom: 4px;
        }
        .company {
          font-size: 14px;
          color: #4a5568;
          font-weight: 400;
          margin-bottom: 4px;
        }
        .date {
          color: #a0aec0;
          font-size: 12px;
          font-weight: 300;
          font-style: italic;
        }
        .job-description {
          color: #4a5568;
          line-height: 1.7;
          margin-top: 15px;
        }
        .job-description ul {
          list-style: none;
          padding: 0;
        }
        .job-description li {
          padding: 4px 0;
          padding-left: 20px;
          position: relative;
          font-size: 13px;
          font-weight: 300;
        }
        .job-description li::before {
          content: '—';
          position: absolute;
          left: 0;
          color: #a0aec0;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 8px;
        }
        .skill-item {
          background: #f7fafc;
          color: #2d3748;
          padding: 8px 12px;
          border: 1px solid #e2e8f0;
          font-size: 12px;
          font-weight: 400;
          text-align: center;
        }
        .education-item {
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid #f7fafc;
        }
        .education-item:last-child {
          border-bottom: none;
        }
        .degree {
          font-size: 14px;
          font-weight: 500;
          color: #1a202c;
          margin-bottom: 4px;
        }
        .school {
          color: #4a5568;
          font-size: 13px;
          font-weight: 400;
          margin-bottom: 2px;
        }
        .cert-item {
          background: #f7fafc;
          padding: 12px 15px;
          margin-bottom: 8px;
          border-left: 2px solid #e2e8f0;
        }
        .cert-name {
          font-weight: 500;
          color: #1a202c;
          font-size: 13px;
          margin-bottom: 2px;
        }
        .cert-date {
          color: #a0aec0;
          font-size: 11px;
          font-weight: 300;
        }
      `}</style>
      
      <div className="header">
        <h1>{resumeData.contactInfo.name}</h1>
        <div className="title">{resumeData.contactInfo.title}</div>
        <div className="contact-info">
          {resumeData.contactInfo.additionalFields.map((field, index) => (
            <div key={index} className="contact-item">
              {field.type === 'url' ? (
                <a href={field.value} style={{ color: '#4a5568', textDecoration: 'none' }}>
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
