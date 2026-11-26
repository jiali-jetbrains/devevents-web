export type EventTopic = 'frontend' | 'backend'

export interface DeveloperEvent {
  id: string
  title: string
  topic: EventTopic
  date: string
  description: string
}

export const demoDate = '2026-12-01'

export const topicLabels: Record<EventTopic, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
}

export const events: DeveloperEvent[] = [
  {
    id: 'designing-with-react',
    title: 'Designing with React',
    topic: 'frontend',
    date: '2026-12-03',
    description: 'Build a small set of accessible components and see how they fit together.',
  },
  {
    id: 'reliable-apis',
    title: 'Reliable APIs in practice',
    topic: 'backend',
    date: '2026-12-08',
    description: 'Work through retries, timeouts, and error responses with a sample API.',
  },
  {
    id: 'faster-web-interfaces',
    title: 'Faster web interfaces',
    topic: 'frontend',
    date: '2026-12-10',
    description: 'Use the browser performance panel to diagnose and fix a slow interaction.',
  },
  {
    id: 'background-jobs',
    title: 'Background jobs that scale',
    topic: 'backend',
    date: '2026-12-15',
    description: 'Explore queues, worker pools, and what happens when a job fails.',
  },
  {
    id: 'testing-component-behavior',
    title: 'Testing component behavior',
    topic: 'frontend',
    date: '2026-11-19',
    description: 'Write UI tests around the actions people actually take in the browser.',
  },
  {
    id: 'practical-sql',
    title: 'Practical SQL indexing',
    topic: 'backend',
    date: '2026-11-12',
    description: 'Read query plans and choose indexes for a small relational database.',
  },
]
