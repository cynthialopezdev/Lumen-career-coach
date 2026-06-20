/* Mock dashboard data. Swap for real API responses when the backend exists. */

export const KEYWORDS = [
  { label: 'React', state: 'hit' },
  { label: 'REST APIs', state: 'hit' },
  { label: 'TypeScript', state: 'hit' },
  { label: 'Git', state: 'hit' },
  { label: 'PostgreSQL', state: 'partial' },
  { label: 'Agile', state: 'partial' },
  { label: 'CI/CD', state: 'miss' },
  { label: 'Docker', state: 'miss' },
  { label: 'Kubernetes', state: 'miss' },
]

export const FIXES = [
  {
    title: 'Convert two-column layout to single-column',
    detail: 'ATS parsers read left-to-right. Your skills column is being dropped entirely.',
    severity: 'error',
  },
  {
    title: 'Add 3 missing keywords: CI/CD, Docker, Kubernetes',
    detail: 'The JD names these 4+ times. Add them to a real project bullet, not a skills dump.',
    severity: 'error',
  },
  {
    title: 'Move "Skills" above the fold',
    detail: 'Recruiters scan the top third. Your strongest match signals are buried on page 2.',
    severity: 'warning',
  },
  {
    title: 'Quantify 4 bullet points with metrics',
    detail: '“Improved performance” → “Cut p95 latency 40% by adding Redis caching.”',
    severity: 'warning',
  },
]

export const SKILLS = [
  { label: 'Algorithms', you: 82, role: 70 },
  { label: 'Frontend', you: 88, role: 75 },
  { label: 'Systems Design', you: 45, role: 80 },
  { label: 'Testing', you: 52, role: 78 },
  { label: 'APIs', you: 80, role: 72 },
  { label: 'Databases', you: 60, role: 75 },
]

export const APPLICATIONS = [
  { company: 'Stripe', role: 'SWE Intern', match: 92, status: 'Interview', date: 'Jun 12' },
  { company: 'Datadog', role: 'New-grad SWE', match: 78, status: 'Applied', date: 'Jun 14' },
  { company: 'Figma', role: 'Frontend Intern', match: 84, status: 'Interview', date: 'Jun 10' },
  { company: 'Notion', role: 'SWE Intern', match: 71, status: 'Applied', date: 'Jun 15' },
  { company: 'Ramp', role: 'New-grad SWE', match: 58, status: 'Screening', date: 'Jun 8' },
  { company: 'Vercel', role: 'Frontend Intern', match: 90, status: 'Offer', date: 'Jun 5' },
]

export const INTERVIEW_QUESTIONS = [
  {
    type: 'Behavioral',
    prompt: 'Tell me about a time you handled conflicting priorities on a project.',
  },
  {
    type: 'Behavioral',
    prompt: 'Describe a technical decision you made that you later regretted. What did you learn?',
  },
  {
    type: 'Technical',
    prompt: 'Walk me through how you would design a URL shortener like bit.ly.',
  },
  {
    type: 'Behavioral',
    prompt: 'Give an example of a time you received difficult feedback. How did you respond?',
  },
]

export const SCORE_TREND = [41, 52, 58, 67, 74, 81, 89]
