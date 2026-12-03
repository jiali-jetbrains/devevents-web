import { demoDate, type DeveloperEvent } from '../data/events'

export type TopicFilter = string

export function filterEvents(
  events: readonly DeveloperEvent[],
  topic: TopicFilter,
  search: string,
  showPast: boolean,
): DeveloperEvent[] {
  const query = search.trim().toLowerCase()

  return events.filter((event) => {
    const matchesTopic = topic === 'all' || event.topic === topic
    const matchesSearch = event.title.toLowerCase().includes(query)
    const matchesDate = showPast || event.date >= demoDate

    return matchesTopic && matchesSearch && matchesDate
  })
}
