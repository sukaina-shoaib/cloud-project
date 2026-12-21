import { test, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App'

afterEach(cleanup)

test('Displays project heading', () => {
  render(<App />)
  expect(screen.getByText('CLOUD COMPUTING PROJECT')).toBeTruthy()
})

test('Displays roll number', () => {
  render(<App />)
  expect(screen.getByText('23FA-049-SE')).toBeTruthy()
})

test('Counter increases', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button'))
  expect(screen.getByText('count is 1')).toBeTruthy()
})
