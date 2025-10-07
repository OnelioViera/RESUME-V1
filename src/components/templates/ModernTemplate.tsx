'use client'

import { ResumeFormData } from '@/types/resume'

interface ModernTemplateProps {
  resumeData: ResumeFormData
}

export default function ModernTemplate({ resumeData }: ModernTemplateProps) {
  return (
    <div className="resume-preview bg-white p-8 max-w-4xl mx-auto">
      <style jsx>{`
        .resume-preview {
          font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 60px 40px;
          position: relative;
          overflow: hidden;
          border-radius: 20px 20px 0 0;
        }
        .header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.1) 100%);
          animation: shimmer 3s ease-in-out infinite;
        }
        @keyframes shimmer {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
        }
        .header-content {
          position: relative;
          z-index: 1;
        }
        .resume-preview h1 {
          font-size: 48px;
          margin-bottom: 15px;
          font-weight: 800;
          letter-spacing: -1px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .title {
          font-size: 22px;
          color: #f093fb;
          margin-bottom: 30px;
          font-weight: 600;
          opacity: 0.9;
        }
        .contact-info {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          font-size: 15px;
          font-weight: 500;
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.1);
          padding: 8px 16px;
          border-radius: 25px;
          backdrop-filter: blur(10px);
        }
        .content {
          padding: 50px 40px;
          background: #fafbfc;
        }
        .section {
          margin-bottom: 40px;
          background: white;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }
        .section-title {
          font-size: 28px;
          color: #667eea;
          margin-bottom: 25px;
          font-weight: 800;
          position: relative;
        }
        .section-title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #667eea, #f093fb);
          border-radius: 2px;
        }
        .summary-text {
          color: #4a5568;
          line-height: 1.8;
          font-size: 16px;
          font-weight: 400;
        }
        .job {
          margin-bottom: 30px;
          padding: 25px;
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
          border-radius: 12px;
          border-left: 5px solid #667eea;
        }
        .job-header {
          margin-bottom: 15px;
        }
        .job-title {
          font-size: 20px;
          color: #2d3748;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .company {
          font-size: 18px;
          color: #667eea;
          font-weight: 600;
          margin-bottom: 5px;
        }
        .date {
          color: #718096;
          font-size: 14px;
          font-weight: 500;
          background: #e2e8f0;
          padding: 4px 12px;
          border-radius: 20px;
          display: inline-block;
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
          padding: 8px 0;
          padding-left: 25px;
          position: relative;
          font-weight: 400;
        }
        .job-description li::before {
          content: '◆';
          position: absolute;
          left: 0;
          color: #f093fb;
          font-weight: bold;
          font-size: 12px;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
        }
        .skill-item {
          background: linear-gradient(135deg, #667eea 0%, #f093fb 100%);
          color: white;
          padding: 15px 20px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          text-align: center;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
          transition: transform 0.2s ease;
        }
        .skill-item:hover {
          transform: translateY(-2px);
        }
        .education-item {
          margin-bottom: 25px;
          padding: 20px;
          background: linear-gradient(135deg, #f0f4ff 0%, #e6f3ff 100%);
          border-radius: 12px;
          border-left: 5px solid #f093fb;
        }
        .degree {
          font-size: 18px;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 8px;
        }
        .school {
          color: #667eea;
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 5px;
        }
        .cert-item {
          background: linear-gradient(135deg, #fef5e7 0%, #fed7aa 100%);
          padding: 20px;
          border-radius: 12px;
          margin-bottom: 15px;
          border-left: 5px solid #f093fb;
        }
        .cert-name {
          font-weight: 700;
          color: #2d3748;
          font-size: 16px;
          margin-bottom: 5px;
        }
        .cert-date {
          color: #718096;
          font-size: 14px;
          font-weight: 500;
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
                  <a href={field.value} style={{ color: 'white', textDecoration: 'none' }}>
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
