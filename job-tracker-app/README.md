# Job Tracker Application - Frontend

A comprehensive web application for tracking job applications and preparing for behavioral interviews. Built with Next.js, TypeScript, React, and Tailwind CSS.

## Features

### Job Tracking
- Add job applications by pasting the job URL
- Auto-populate company name and job description from URL
- Track multiple interview rounds for each job
- Filter and search through your applications
- View detailed job information and status

### Interview Preparation
- Add and manage interview rounds
- Track interview status, type, and details
- Store interviewer information and notes
- Generate AI-powered behavioral questions based on job description
- Practice answering behavioral questions

### Dashboard
- Overview statistics of all applications
- Filter jobs by status, company, and date
- Quick access to all job applications
- Visual status indicators

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Date Handling**: date-fns
- **HTTP Client**: Fetch API

## Project Structure

```
job-tracker-app/
├── src/
│   ├── components/
│   │   ├── ui/                    # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── Spinner.tsx
│   │   ├── jobs/                  # Job-related components
│   │   │   ├── JobCard.tsx
│   │   │   ├── JobForm.tsx
│   │   │   ├── JobList.tsx
│   │   │   └── JobFilters.tsx
│   │   ├── interviews/            # Interview components
│   │   │   ├── InterviewCard.tsx
│   │   │   ├── InterviewForm.tsx
│   │   │   └── InterviewList.tsx
│   │   ├── behavioral-questions/  # Question components
│   │   │   ├── BehavioralQuestionCard.tsx
│   │   │   └── BehavioralQuestionList.tsx
│   │   └── layout/                # Layout components
│   │       ├── Layout.tsx
│   │       └── Navbar.tsx
│   ├── pages/
│   │   ├── index.tsx              # Dashboard page
│   │   ├── jobs/
│   │   │   ├── new.tsx            # Add job page
│   │   │   └── [id].tsx           # Job details page
│   │   ├── _app.tsx
│   │   └── _document.tsx
│   ├── hooks/
│   │   ├── useJobs.ts             # Job-related hooks
│   │   └── useInterviews.ts       # Interview hooks
│   ├── types/
│   │   └── index.ts               # TypeScript type definitions
│   ├── utils/
│   │   ├── apiClient.ts           # API client utility
│   │   └── dateUtils.ts           # Date formatting utilities
│   └── styles/
│       └── globals.css            # Global styles
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd job-tracker-app
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Create a `.env.local` file in the root directory:
```bash
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Components

### UI Components

- **Button**: Customizable button with variants (primary, secondary, danger, ghost) and loading states
- **Card**: Container component with header, title, and content sections
- **Input**: Form input with label, error handling, and validation
- **Textarea**: Multi-line text input
- **Select**: Dropdown select component
- **Modal**: Accessible modal dialog
- **Badge**: Status indicator badges
- **Spinner**: Loading spinner

### Feature Components

- **JobCard**: Display job application summary
- **JobForm**: Form for adding/editing job applications
- **JobList**: Grid layout of job cards
- **JobFilters**: Filter jobs by status, company, and date
- **InterviewCard**: Display interview round details
- **InterviewForm**: Form for adding/editing interviews
- **InterviewList**: List of interview rounds
- **BehavioralQuestionCard**: Display and practice behavioral questions
- **BehavioralQuestionList**: List of AI-generated questions

## API Integration

The frontend expects the following API endpoints:

### Jobs
- `GET /api/jobs` - Get all jobs
- `POST /api/jobs` - Create a new job
- `GET /api/jobs/:id` - Get a specific job
- `PATCH /api/jobs/:id` - Update a job
- `DELETE /api/jobs/:id` - Delete a job
- `POST /api/jobs/scrape` - Scrape job data from URL
- `POST /api/jobs/:id/generate-questions` - Generate behavioral questions

### Interviews
- `GET /api/jobs/:jobId/interviews` - Get all interviews for a job
- `POST /api/jobs/:jobId/interviews` - Create a new interview
- `PATCH /api/interviews/:id` - Update an interview
- `DELETE /api/interviews/:id` - Delete an interview

## Type Definitions

### Key Types

- **Job**: Job application data including company, title, description, status, and related interviews
- **Interview**: Interview round details including type, status, date, and notes
- **BehavioralQuestion**: AI-generated behavioral questions with category and difficulty
- **JobStatus**: Enum for job statuses (APPLIED, INTERVIEWING, OFFER, REJECTED, WITHDRAWN)
- **InterviewType**: Enum for interview types (PHONE_SCREEN, TECHNICAL, BEHAVIORAL, etc.)
- **InterviewStatus**: Enum for interview statuses (SCHEDULED, COMPLETED, CANCELLED, PENDING)

## Customization

### Tailwind Configuration

The project uses a custom Tailwind configuration with a primary color palette. You can modify the colors in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    50: '#f0f9ff',
    // ... other shades
  },
}
```

### Adding New Features

1. Create new components in the appropriate directory
2. Define TypeScript interfaces in `src/types/index.ts`
3. Create custom hooks in `src/hooks/` for API calls
4. Add new pages in `src/pages/`

## Best Practices

- All components are typed with TypeScript
- Form validation is handled client-side
- Error boundaries catch and display errors gracefully
- Responsive design works on mobile and desktop
- Accessibility features included (ARIA labels, keyboard navigation)

## Future Enhancements

- User authentication
- Email notifications for interviews
- Calendar integration
- Resume upload and management
- Interview preparation resources
- Analytics and insights dashboard

## License

This project is part of a job application tracking system.
