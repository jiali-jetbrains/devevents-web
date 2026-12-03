import { demoDate, topicLabels, type DeveloperEvent } from '../data/events'

const shortMonth = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  timeZone: 'UTC',
})

const fullDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
})

export function EventCard({ event }: { event: DeveloperEvent }) {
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
      <p>{event.description}</p>
    </li>
  )
}
