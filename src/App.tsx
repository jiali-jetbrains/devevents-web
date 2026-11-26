import { useState } from 'react'
import { demoDate, events, topicLabels, type DeveloperEvent } from './events'
import { filterEvents } from './lib/filterEvents'

const topics = [
  { label: 'All', value: 'all' },
  { label: 'Frontend', value: 'Frontend' },
  { label: 'Backend', value: 'backend' },
] as const

const shortDate = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  timeZone: 'UTC',
})

const fullDate = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

function EventCard({ event }: { event: DeveloperEvent }) {
  const date = new Date(event.date)
  const isPast = event.date < demoDate

  return (
    <li className="event-card" data-topic={event.topic}>
      <div className="card-top">
        <time className="event-date" dateTime={event.date} aria-label={fullDate.format(date)}>
          <span>{shortDate.format(date)}</span>
          <strong>{date.getUTCDate()}</strong>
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

export function App() {
  const [topic, setTopic] = useState<(typeof topics)[number]['value']>('all')
  const [search, setSearch] = useState('')
  const [showPast, setShowPast] = useState(false)
  const visibleEvents = filterEvents(events, topic, search, showPast)

  function resetFilters() {
    setTopic('all')
    setSearch('')
    setShowPast(false)
  }

  return (
    <>
      <header className="site-header">
        <div className="shell">
          <span className="wordmark">Dev<span>Events</span></span>
        </div>
      </header>
      <main className="shell">
        <section className="intro" aria-labelledby="page-title">
          <div>
            <h1 id="page-title">Developer events</h1>
            <p>Workshops and talks for frontend and backend developers.</p>
          </div>
          <dl className="calendar-date">
            <dt>Calendar reference date</dt>
            <dd><time dateTime={demoDate}>{fullDate.format(new Date(demoDate))}</time></dd>
          </dl>
        </section>

        <section className="catalog" aria-label="Event catalogue">
          <div className="filter-bar">
            <div className="search-control">
              <label htmlFor="event-search">Search events</label>
              <input
                id="event-search"
                type="search"
                placeholder="React, APIs, testing"
                value={search}
                onChange={(event) => setSearch(event.currentTarget.value)}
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
                    onClick={() => setTopic(value)}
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
                onChange={(event) => setShowPast(event.currentTarget.checked)}
              />
              Show past events
            </label>
          </div>

          <p className="result-count" role="status">
            {visibleEvents.length} {visibleEvents.length === 1 ? 'event' : 'events'}
          </p>
          {visibleEvents.length > 0 ? (
            <ul className="event-grid" aria-label="Events">
              {visibleEvents.map((event) => <EventCard key={event.id} event={event} />)}
            </ul>
          ) : (
            <div className="empty-state">
              <h2>No events found</h2>
              <p>Try another topic or search term.</p>
              <button type="button" onClick={resetFilters}>Reset filters</button>
            </div>
          )}
        </section>
      </main>
    </>
  )
}
