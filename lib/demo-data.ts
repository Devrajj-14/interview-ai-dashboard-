import { Job, Application, CandidateProfile, RecruiterProfile, User } from '@/types/database';

// Demo users
export const demoUsers: User[] = [
  {
    id: 'user-1',
    email: 'john.candidate@example.com',
    role: 'candidate',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
  {
    id: 'user-2',
    email: 'jane.recruiter@example.com',
    role: 'recruiter',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z',
  },
  {
    id: 'user-3',
    email: 'admin@example.com',
    role: 'admin',
    created_at: '2024-01-01T10:00:00Z',
    updated_at: '2024-01-01T10:00:00Z',
  },
];

// Demo candidate profiles
export const demoCandidateProfiles: CandidateProfile[] = [
  {
    id: 'candidate-1',
    user_id: 'user-1',
    first_name: 'John',
    last_name: 'Doe',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    resume_url: 'https://example.com/resume.pdf',
    skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'Python'],
    experience_years: 5,
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
];

// Demo recruiter profiles
export const demoRecruiterProfiles: RecruiterProfile[] = [
  {
    id: 'recruiter-1',
    user_id: 'user-2',
    first_name: 'Jane',
    last_name: 'Smith',
    company: 'TechCorp Inc.',
    phone: '+1 (555) 987-6543',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z',
  },
];

// Demo jobs
export const demoJobs: Job[] = [
  {
    id: 'job-1',
    recruiter_id: 'user-2',
    title: 'Senior Frontend Developer',
    description: 'We are looking for an experienced Frontend Developer to join our team. You will be responsible for building user-facing features using modern web technologies.',
    requirements: [
      '5+ years of experience with React',
      'Strong knowledge of JavaScript/TypeScript',
      'Experience with modern CSS frameworks',
      'Understanding of web performance optimization',
      'Experience with testing frameworks',
    ],
    location: 'San Francisco, CA',
    salary_min: 120000,
    salary_max: 180000,
    employment_type: 'full-time',
    status: 'active',
    tags: ['React', 'JavaScript', 'Frontend', 'Remote'],
    created_at: '2024-01-20T10:00:00Z',
    updated_at: '2024-01-20T10:00:00Z',
  },
  {
    id: 'job-2',
    recruiter_id: 'user-2',
    title: 'Full Stack Engineer',
    description: 'Join our engineering team to build scalable web applications. You will work on both frontend and backend systems.',
    requirements: [
      'Experience with React and Node.js',
      'Knowledge of databases (PostgreSQL, MongoDB)',
      'Understanding of RESTful APIs',
      'Experience with cloud platforms (AWS, GCP)',
      'Strong problem-solving skills',
    ],
    location: 'New York, NY',
    salary_min: 100000,
    salary_max: 150000,
    employment_type: 'full-time',
    status: 'active',
    tags: ['Full Stack', 'React', 'Node.js', 'AWS'],
    created_at: '2024-01-18T10:00:00Z',
    updated_at: '2024-01-18T10:00:00Z',
  },
  {
    id: 'job-3',
    recruiter_id: 'user-2',
    title: 'UI/UX Designer',
    description: 'We are seeking a creative UI/UX Designer to create intuitive and engaging user experiences.',
    requirements: [
      'Portfolio demonstrating UI/UX design skills',
      'Proficiency in Figma, Sketch, or Adobe XD',
      'Understanding of user-centered design principles',
      'Experience with prototyping tools',
      'Knowledge of HTML/CSS is a plus',
    ],
    location: 'Remote',
    salary_min: 80000,
    salary_max: 120000,
    employment_type: 'full-time',
    status: 'active',
    tags: ['Design', 'UI/UX', 'Figma', 'Remote'],
    created_at: '2024-01-16T10:00:00Z',
    updated_at: '2024-01-16T10:00:00Z',
  },
];

// Demo applications
export const demoApplications: Application[] = [
  {
    id: 'app-1',
    job_id: 'job-1',
    candidate_id: 'candidate-1',
    status: 'applied',
    cover_letter: 'I am excited to apply for the Senior Frontend Developer position. With 5 years of experience in React and modern web technologies, I believe I would be a great fit for your team.',
    applied_at: '2024-01-21T10:00:00Z',
    updated_at: '2024-01-21T10:00:00Z',
    future_score: 85,
  },
  {
    id: 'app-2',
    job_id: 'job-2',
    candidate_id: 'candidate-1',
    status: 'screening',
    cover_letter: 'I am interested in the Full Stack Engineer role and would love to contribute to your engineering team.',
    applied_at: '2024-01-19T10:00:00Z',
    updated_at: '2024-01-22T10:00:00Z',
    future_score: 78,
  },
];

export const getDemoData = () => ({
  users: demoUsers,
  candidateProfiles: demoCandidateProfiles,
  recruiterProfiles: demoRecruiterProfiles,
  jobs: demoJobs,
  applications: demoApplications,
});