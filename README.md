# Resume Editor App

A modern, intuitive resume editing application built with Next.js, shadcn/ui, and MongoDB Atlas.

## Features

- ✨ Modern, responsive UI with shadcn/ui components
- 📝 Comprehensive resume editing with multiple sections
- 👁️ Live preview of your resume
- 💾 Save and load resume data from MongoDB
- 📄 PDF export functionality
- 🎨 Beautiful, professional resume design matching your original HTML

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **UI Components**: shadcn/ui, Tailwind CSS
- **Database**: MongoDB Atlas
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (free tier available)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd RESUME-V1
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory with:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/resume-app?retryWrites=true&w=majority
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Create a database user
4. Get your connection string
5. Replace the placeholder in `.env.local` with your actual connection string

## Usage

1. **Edit Contact Information**: Update your name, title, location, phone, email, and portfolio
2. **Professional Summary**: Write a compelling summary of your experience
3. **Core Competencies**: Add your key skills and competencies
4. **Professional Experience**: Add your work history with detailed descriptions
5. **Education**: List your educational background
6. **Certifications**: Add any professional certifications
7. **Preview**: Use the preview button to see how your resume looks
8. **Save**: Save your resume to the database
9. **Export**: Download your resume as a PDF

## Project Structure

```
src/
├── app/
│   ├── api/resume/          # API routes for CRUD operations
│   └── page.tsx             # Main page
├── components/
│   ├── ui/                  # shadcn/ui components
│   └── ResumeForm.tsx       # Main resume editing form
├── lib/
│   └── mongodb.ts           # MongoDB connection
└── types/
    └── resume.ts            # TypeScript types
```

## API Endpoints

- `GET /api/resume` - Fetch all resumes
- `POST /api/resume` - Create a new resume
- `PUT /api/resume` - Update an existing resume
- `DELETE /api/resume?id=<id>` - Delete a resume

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.