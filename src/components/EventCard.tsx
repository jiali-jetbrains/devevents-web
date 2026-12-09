import { useId, useState } from 'react'
import { demoDate, topicLabels, type DeveloperEvent } from '../data/events'
import './EventCard.css'

const shortMonth = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  timeZone: 'UTC',
})

const fullDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
})

export function EventCard({ event }: { event: DeveloperEvent }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const detailsId = useId()
  const date = new Date(event.date)
  const isPast = event.date < demoDate

  return (
    <li className="event-card" data-topic={event.topic}>
      <div className="card-top">
        <time className="event-date" dateTime={event.date} aria-label={fullDate.format(date)}>
          <span>{shortMonth.format(date)}</span>
          <strong>{date.getUTCDate()}</strong>
          <span>{date.getUTCFullYear()}</span>
        </time>
        <div className="card-tags">
          <span className="topic-tag">{topicLabels[event.topic]}</span>
          {isPast && <span className="past-tag">Past event</span>}
        </div>
      </div>
      <h2>{event.title}</h2>
      <button
        className="event-details-toggle"
        type="button"
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        {isExpanded ? 'Hide details' : 'Show details'}
      </button>
      <p id={detailsId} hidden={!isExpanded}>{event.description}</p>
    </li>
  )
}
