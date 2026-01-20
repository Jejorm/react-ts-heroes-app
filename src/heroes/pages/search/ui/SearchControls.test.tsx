import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { SearchControls } from './SearchControls'
import { MemoryRouter } from 'react-router'
import { TestTubeIcon } from 'lucide-react'

if (typeof window.ResizeObserver === 'undefined') {
  class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  window.ResizeObserver = ResizeObserver
}

const renderSearchControlsWithRouter = (initialEntries: string[] = ['/']) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <SearchControls />
    </MemoryRouter>,
  )
}

describe('SearchControls', () => {
  test('should render SearchControls with default values', () => {
    const { container } = renderSearchControlsWithRouter()

    expect(container).toMatchSnapshot()
  })

  test('should set input value when search param name is set', () => {
    renderSearchControlsWithRouter(['/?name=batman'])

    const input = screen.getByPlaceholderText(
      'Search heroes, villains, powers, teams...',
    )

    expect(input.getAttribute('value')).toBe('batman')
  })

  test('should change params when input change and enter is pressed', () => {
    renderSearchControlsWithRouter(['/?name=batman'])

    const input = screen.getByPlaceholderText(
      'Search heroes, villains, powers, teams...',
    )

    expect(input.getAttribute('value')).toBe('batman')

    fireEvent.change(input, { target: { value: 'superman' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    expect(input.getAttribute('value')).toBe('superman')
  })

  test('should change params strength when slider changed', () => {
    renderSearchControlsWithRouter([
      '/?name=batman&active-accordion=advanced-filters',
    ])

    const slider = screen.getByRole('slider')

    expect(slider.getAttribute('aria-valuenow')).toBe('0')

    fireEvent.keyDown(slider, { key: 'ArrowRight' })

    expect(slider.getAttribute('aria-valuenow')).toBe('1')
  })

  test('should accordion be open when active-accordion param is set', () => {
    renderSearchControlsWithRouter([
      '/?name=batman&active-accordion=advanced-filters',
    ])

    const accordion = screen.getByTestId('accordion')

    const accordionItem = accordion.querySelector('div')

    expect(accordionItem?.getAttribute('data-state')).toBe('open')
  })

  test('should accordion be closer when active-accordion param is not set', () => {
    renderSearchControlsWithRouter(['/?name=batman'])

    const accordion = screen.getByTestId('accordion')

    const accordionItem = accordion.querySelector('div')

    expect(accordionItem?.getAttribute('data-state')).toBe('closed')
  })
})
