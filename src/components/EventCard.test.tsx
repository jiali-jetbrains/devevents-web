import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { events } from '../data/events'
import { EventCard } from './EventCard'

const [firstEvent, secondEvent] = events

describe('EventCard', () => {
  it('hides details initially and links the button to the description', () => {
    render(<ul><EventCard event={firstEvent} /></ul>)

    const toggle = screen.getByRole('button', { name: 'Show details' })
    const description = screen.getByText(firstEvent.description)

    expect(description.hidden).toBe(true)
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(description.id).not.toBe('')
    expect(toggle.getAttribute('aria-controls')).toBe(description.id)
    expect(screen.getByRole('heading', { name: firstEvent.title })).toBeTruthy()
    expect(screen.getByText('Frontend')).toBeTruthy()
    expect(screen.getByLabelText('January 15, 2027').getAttribute('datetime')).toBe(firstEvent.date)
  })

  it('shows and hides details when the button is clicked', async () => {
    const user = userEvent.setup()
    render(<ul><EventCard event={firstEvent} /></ul>)

    const description = screen.getByText(firstEvent.description)
    await user.click(screen.getByRole('button', { name: 'Show details' }))

    const hideButton = screen.getByRole('button', { name: 'Hide details' })
    expect(hideButton.getAttribute('aria-expanded')).toBe('true')
    expect(description.hidden).toBe(false)

    await user.click(hideButton)

    const showButton = screen.getByRole('button', { name: 'Show details' })
    expect(showButton.getAttribute('aria-expanded')).toBe('false')
    expect(description.hidden).toBe(true)
  })

  it('opens and closes two cards independently with unique description IDs', async () => {
    const user = userEvent.setup()
    render(
      <ul>
        <EventCard event={firstEvent} />
        <EventCard event={secondEvent} />
      </ul>,
    )

    const [firstCard, secondCard] = screen.getAllByRole('listitem').map((card) => within(card))
    const firstToggle = firstCard.getByRole('button', { name: 'Show details' })
    const secondToggle = secondCard.getByRole('button', { name: 'Show details' })
    const firstDescription = firstCard.getByText(firstEvent.description)
    const secondDescription = secondCard.getByText(secondEvent.description)

    expect(firstDescription.id).not.toBe(secondDescription.id)
    expect(firstToggle.getAttribute('aria-controls')).toBe(firstDescription.id)
    expect(secondToggle.getAttribute('aria-controls')).toBe(secondDescription.id)

    await user.click(firstToggle)
    expect(firstDescription.hidden).toBe(false)
    expect(secondDescription.hidden).toBe(true)

    await user.click(secondToggle)
    expect(firstDescription.hidden).toBe(false)
    expect(secondDescription.hidden).toBe(false)

    await user.click(firstToggle)
    expect(firstDescription.hidden).toBe(true)
    expect(secondDescription.hidden).toBe(false)
  })
})
