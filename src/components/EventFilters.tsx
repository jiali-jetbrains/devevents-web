import { topicLabels } from '../data/events'
import type { TopicFilter } from '../lib/filterEvents'

const topics: { value: TopicFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'Frontend', label: topicLabels.frontend },
  { value: 'Backend', label: topicLabels.backend },
]

interface EventFiltersProps {
  topic: TopicFilter
  search: string
  showPast: boolean
  onTopicChange: (topic: TopicFilter) => void
  onSearchChange: (search: string) => void
  onShowPastChange: (showPast: boolean) => void
}

export function EventFilters({
  topic,
  search,
  showPast,
  onTopicChange,
  onSearchChange,
  onShowPastChange,
}: EventFiltersProps) {
  return (
    <div className="filter-bar">
      <div className="search-control">
        <label htmlFor="event-search">Search events</label>
        <input
          id="event-search"
          type="search"
          placeholder="React, Kotlin, testing"
          value={search}
          onChange={(event) => onSearchChange(event.currentTarget.value)}
        />
      </div>

      <fieldset className="topic-control">
        <legend>Topic</legend>
        <div className="topic-buttons">
          {topics.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              aria-pressed={topic === value}
              onClick={() => onTopicChange(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="past-control">
        <input
          type="checkbox"
          checked={showPast}
          onChange={(event) => onShowPastChange(event.currentTarget.checked)}
        />
        Show past events
      </label>
    </div>
  )
}
