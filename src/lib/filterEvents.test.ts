import { describe, expect, it } from 'vitest'
import { demoDate, events } from '../events'
import { filterEvents } from './filterEvents'

describe('filterEvents', () => {
  it('shows four upcoming events by default', () => {
    expect(filterEvents(events, 'all', '', false).map((event) => event.id)).toEqual([
      'designing-with-react',
      'reliable-apis',
      'faster-web-interfaces',
      'background-jobs',
    ])
  })

  it('includes past events when requested', () => {
    expect(filterEvents(events, 'all', '', true)).toHaveLength(6)
  })

  it('includes events on the reference day', () => {
    const today = { ...events[0], date: demoDate }

    expect(filterEvents([today], 'all', '', false)).toEqual([today])
  })

  it('combines the Backend topic with a trimmed, case-insensitive search', () => {
    expect(filterEvents(events, 'backend', '  API  ', false).map((event) => event.id))
      .toEqual(['reliable-apis'])
  })
})
