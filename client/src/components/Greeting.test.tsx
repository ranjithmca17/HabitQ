import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Greeting from './Greeting'

describe('Greeting component', () => {
  it('should display the user name', () => {
    render(<Greeting name="Ranjith" />)

    expect(
      screen.getByRole('heading', {
        name: 'Welcome, Ranjith!',
      }),
    ).toBeInTheDocument()
  })
})
