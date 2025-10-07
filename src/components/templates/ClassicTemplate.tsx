'use client'

import { ResumeFormData } from '@/types/resume'

interface ClassicTemplateProps {
  resumeData: ResumeFormData
}

export default function ClassicTemplate({ resumeData }: ClassicTemplateProps) {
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
