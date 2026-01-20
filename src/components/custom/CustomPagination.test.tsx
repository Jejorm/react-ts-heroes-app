import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { CustomPagination } from './CustomPagination'
import { MemoryRouter } from 'react-router'
import type { PropsWithChildren } from 'react'

vi.mock('../ui/button', () => ({
  Button: ({ children, ...props }: PropsWithChildren) => (
    <button {...props}>{children}</button>
  ),
}))

const renderWithRouter = (
  component: React.ReactElement,
  initialEntries?: string[]
) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>{component}</MemoryRouter>
  )
}

describe('CustomPagination', () => {
  test('should render component with default values', () => {
    renderWithRouter(<CustomPagination totalPages={5} />)

    expect(screen.getByRole('button', { name: /Previous/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /Next/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /1/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /2/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /3/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /4/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /5/i })).toBeDefined()
  })

  test('should disable previous button when page is 1', () => {
    renderWithRouter(<CustomPagination totalPages={5} />)

    const previousButton = screen.getByRole('button', { name: /Previous/i })

    expect(previousButton.getAttributeNames()).toContain('disabled')
  })

  test('should disable next button when user is in the last page', () => {
    renderWithRouter(<CustomPagination totalPages={5} />, ['?page=5'])

    const nextButton = screen.getByRole('button', { name: /Next/i })

    expect(nextButton.getAttributeNames()).toContain('disabled')
  })

  test('should disable button 3 when user is in page 3', () => {
    renderWithRouter(<CustomPagination totalPages={10} />, ['?page=3'])

    const button2 = screen.getByRole('button', { name: /2/i })
    const button3 = screen.getByRole('button', { name: /3/i })

    expect(button2.getAttribute('variant')).toBe('outline')
    expect(button3.getAttribute('variant')).toContain('default')
  })

  test('should change page when click on number button', () => {
    renderWithRouter(<CustomPagination totalPages={5} />, ['?page=3'])

    const button2 = screen.getByRole('button', { name: /2/i })
    const button3 = screen.getByRole('button', { name: /3/i })

    expect(button2.getAttribute('variant')).toBe('outline')
    expect(button3.getAttribute('variant')).toContain('default')

    fireEvent.click(button2)

    expect(button2.getAttribute('variant')).toBe('default')
    expect(button3.getAttribute('variant')).toContain('outline')
  })
})
