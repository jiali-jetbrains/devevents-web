import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App results count', () => {
  it('shows the initial count above the event list', () => {
    render(<App />)

    const status = screen.getByRole('status')
    const list = screen.getByRole('list', { name: 'Events' })

    expect(status.textContent).toBe('4 events')
    expect(within(list).getAllByRole('listitem')).toHaveLength(4)
    expect(status.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('updates the count for topic, search, and past-events filters including singular "1 event"', async () => {
    const user = userEvent.setup()
    render(<App />)

    const status = screen.getByRole('status')

    await user.click(screen.getByRole('button', { name: 'Frontend' }))
    expect(status.textContent).toBe('2 events')

    await user.type(screen.getByLabelText('Search events'), 'React')
    expect(status.textContent).toBe('1 event')

    await user.clear(screen.getByLabelText('Search events'))
    await user.click(screen.getByRole('button', { name: 'All' }))
    await user.click(screen.getByLabelText('Show past events'))
    expect(status.textContent).toBe('6 events')
  })

  it('shows "0 events" and "No events match your filters." when nothing matches', async () => {
    const user = userEvent.setup()
    render(<App />)

    const status = screen.getByRole('status')

    await user.click(screen.getByRole('button', { name: 'Frontend' }))
    await user.type(screen.getByLabelText('Search events'), 'testing')

    expect(status.textContent).toBe('0 events')
    expect(screen.getByText('No events match your filters.')).toBeTruthy()
    expect(screen.queryByRole('list', { name: 'Events' })).toBeNull()

    await user.click(screen.getByLabelText('Show past events'))
    expect(status.textContent).toBe('1 event')
    expect(screen.queryByText('No events match your filters.')).toBeNull()
  })
})
