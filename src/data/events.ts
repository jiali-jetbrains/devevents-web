export type EventTopic = 'frontend' | 'backend'

export interface DeveloperEvent {
  id: string
  title: string
  topic: EventTopic
  date: string
  description: string
}

export const demoDate = '2026-11-25'

export const topicLabels: Record<EventTopic, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
}

export const events: DeveloperEvent[] = [
  {
    id: 'react-state-patterns',
    title: 'React State Patterns',
    topic: 'frontend',
    date: '2027-01-15',
    description: 'Compare local state, context, and reducers by building a small interactive app.',
  },
  {
    id: 'accessible-css-layouts',
    title: 'Accessible CSS Layouts',
    topic: 'frontend',
    date: '2027-01-22',
    description: 'Build responsive layouts that preserve reading order and keyboard navigation.',
  },
  {
    id: 'building-apis-with-kotlin',
    title: 'Building APIs with Kotlin',
    topic: 'backend',
    date: '2027-02-05',
    description: 'Design a small HTTP service and handle requests, validation, and errors in Kotlin.',
  },
  {
    id: 'postgresql-query-clinic',
    title: 'PostgreSQL Query Clinic',
    topic: 'backend',
    date: '2027-02-12',
    description: 'Read query plans and choose indexes for a sample PostgreSQL database.',
  },
  {
    id: 'frontend-testing-fundamentals',
    title: 'Frontend Testing Fundamentals',
    topic: 'frontend',
    date: '2026-10-10',
    description: 'Write component tests around the actions people take in the browser.',
  },
  {
    id: 'backend-observability-basics',
    title: 'Backend Observability Basics',
    topic: 'backend',
    date: '2026-10-17',
    description: 'Use logs, metrics, and traces to diagnose a slow request.',
  },
]
