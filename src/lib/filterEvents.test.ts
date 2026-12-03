import { describe, expect, it } from 'vitest'
import { demoDate, events } from '../data/events'
import { filterEvents } from './filterEvents'

describe('filterEvents', () => {
  it('returns the four upcoming events when all topics are selected', () => {
    expect(filterEvents(events, 'all', '', false).map((event) => event.title)).toEqual([
      'React State Patterns',
      'Accessible CSS Layouts',
      'Building APIs with Kotlin',
      'PostgreSQL Query Clinic',
    ])
  })

  it('filters upcoming events by lowercase topic identifiers', () => {
    expect(filterEvents(events, 'frontend', '', false).map((event) => event.title)).toEqual([
      'React State Patterns',
      'Accessible CSS Layouts',
    ])
    expect(filterEvents(events, 'backend', '', false).map((event) => event.title)).toEqual([
      'Building APIs with Kotlin',
      'PostgreSQL Query Clinic',
    ])
  })

  it('matches titles case-insensitively and trims the search term', () => {
    expect(filterEvents(events, 'all', '  rEaCt  ', false).map((event) => event.title))
      .toEqual(['React State Patterns'])
    expect(filterEvents(events, 'all', 'keyboard navigation', false)).toEqual([])
  })

  it('includes both past events when requested', () => {
    expect(filterEvents(events, 'all', '', true)).toEqual(events)
  })

  it('includes events on the reference date', () => {
    const today = { ...events[0], date: demoDate }

    expect(filterEvents([today], 'all', '', false)).toEqual([today])
  })

  it('composes search, topic, and date filters', () => {
    expect(filterEvents(events, 'frontend', 'testing', false)).toEqual([])
    expect(filterEvents(events, 'backend', 'testing', true)).toEqual([])
    expect(filterEvents(events, 'frontend', 'testing', true).map((event) => event.title))
      .toEqual(['Frontend Testing Fundamentals'])
  })
})
