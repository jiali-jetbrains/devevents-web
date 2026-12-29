import { useState } from 'react'
import { EventCard } from './components/EventCard'
import { EventFilters } from './components/EventFilters'
import { SiteHeader } from './components/SiteHeader'
import { demoDate, events } from './data/events'
import { filterEvents, type TopicFilter } from './lib/filterEvents'

const referenceDateLabel = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
}).format(new Date(demoDate))

export function App() {
  const [topic, setTopic] = useState<TopicFilter>('all')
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
      <SiteHeader />
      <main className="shell">
        <section className="intro" aria-labelledby="page-title">
          <h1 id="page-title">Developer events</h1>
          <dl className="calendar-date">
            <dt>Calendar reference date</dt>
            <dd><time dateTime={demoDate}>{referenceDateLabel}</time></dd>
          </dl>
        </section>

        <section className="catalog" aria-label="Event catalogue">
          <EventFilters
            topic={topic}
            search={search}
            showPast={showPast}
            onTopicChange={setTopic}
            onSearchChange={setSearch}
            onShowPastChange={setShowPast}
          />

          <p className="result-count" role="status">
            {visibleEvents.length} {visibleEvents.length === 1 ? 'event' : 'events'}
          </p>
          {visibleEvents.length > 0 ? (
            <ul className="event-grid" aria-label="Events">
              {visibleEvents.map((event) => <EventCard key={event.id} event={event} />)}
            </ul>
          ) : (
            <div className="empty-state">
              <h2>No events match your filters.</h2>
              <p>Try another topic or search term.</p>
              <button type="button" onClick={resetFilters}>Reset filters</button>
            </div>
          )}
        </section>
      </main>
    </>
  )
}
