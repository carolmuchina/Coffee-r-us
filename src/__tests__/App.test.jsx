// @vitest-environment 'jsdom'
import { MemoryRouter } from 'react-router-dom'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { describe, it, expect, afterEach } from 'vitest'
import '@testing-library/jest-dom/vitest'
import App from '../App'

afterEach(cleanup)

describe('App component', () => {
    it('renders the Coffee-R-Us heading', () => {
        render(
            <MemoryRouter>
              <App />
            </MemoryRouter>
    )

        expect(
            screen.getByText('Karibu Coffee-R-Us' )
        ).toBeInTheDocument()
    })
it('it displays the shop navigation link', () => {
  render(
        <MemoryRouter>
            <App />
        </MemoryRouter>
    )
    expect(
        screen.getByRole('link', { name: 'Shop' })
    ).toBeInTheDocument()
    })

    it('displays the Admin Portal navigation link', () => {
        render(
            <MemoryRouter>
                <App />
            </MemoryRouter>
        )
        expect(
            screen.getByRole('link', { name: 'Admin Portal' })
        ).toBeInTheDocument()
    })

    it('navigates to the Shop page', async () => {
        render(
            <MemoryRouter>
                <App />
            </MemoryRouter>
        )
        fireEvent.click(screen.getByRole('link', {name: 'Shop'}))

        expect(
            screen.getByText('Our Coffee Collection')
        ).toBeInTheDocument()
    })
    it('navigates to the Admin Portal page', () => {
        render(
            <MemoryRouter>
                <App />
            </MemoryRouter>
        )

        fireEvent.click(screen.getByRole('link', { name: 'Admin Portal'}))

        expect(
            screen.getByRole('heading', { name: 'Admin Portal' })
        ).toBeInTheDocument()
    })
})
