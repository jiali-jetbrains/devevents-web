import { demoDate, type DeveloperEvent } from '../events'

export function filterEvents(
  events: readonly DeveloperEvent[],
  topic: string,
  search: string,
  showPast: boolean,
): DeveloperEvent[] {
  const query = search.trim().toLowerCase()

  return events.filter((event) => {
    const matchesTopic = topic === 'all' || event.topic === topic
    const matchesSearch = [event.title, event.topic, event.description]
      .some((field) => field.toLowerCase().includes(query))
    const matchesDate = showPast || event.date >= demoDate

    return matchesTopic && matchesSearch && matchesDate
  })
}
