import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { App } from './App'

it('updates the event count for past events, topic and search', async () => {
  const user = userEvent.setup()
  render(<App />)
  const count = screen.getByRole('status')
  expect(count.textContent).toBe('4 events')
  await user.click(screen.getByRole('checkbox'))
  expect(count.textContent).toBe('6 events')
  await user.click(screen.getByRole('checkbox'))
  await user.click(screen.getByRole('button', { name: 'Frontend' }))
  expect(count.textContent).toBe('2 events')
  await user.type(screen.getByRole('searchbox'), 'React')
  expect(count.textContent).toBe('1 event')
})

it('shows zero events and a message when nothing matches', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByRole('searchbox'), 'xyz')
  expect(screen.getByRole('status').textContent).toBe('0 events')
  expect(screen.getByText('No events match your filters.')).toBeTruthy()
})
