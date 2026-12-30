import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App.jsx'

const menus = ['menu1', 'menu2', 'menu3']
const navLinks = [...menus, 'login']

function Location() {
  return <output data-testid="location">{useLocation().pathname}</output>
}

function renderAt(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <Location />
    </MemoryRouter>,
  )
}

const heading = () => screen.getByRole('heading', { level: 1 }).textContent
const pathname = () => screen.getByTestId('location').textContent
const activeLinks = () =>
  screen
    .getAllByRole('link')
    .filter((link) => link.getAttribute('aria-current') === 'page')
    .map((link) => link.textContent)

afterEach(cleanup)

describe('App', () => {
  it('shows the greeting on the home page with no active menu link', () => {
    renderAt('/')

    expect(heading()).toBe('Hello, World!')
    expect(activeLinks()).toEqual([])
  })

  it('links to every menu page and the login page', () => {
    renderAt('/')

    const links = screen.getAllByRole('link')
    expect(links.map((link) => link.textContent)).toEqual(navLinks)
    expect(links.map((link) => link.getAttribute('href'))).toEqual(navLinks.map((link) => `/${link}`))
  })

  it.each(menus)('shows %s and marks only its link as active', (menu) => {
    renderAt(`/${menu}`)

    expect(heading()).toBe(menu)
    expect(activeLinks()).toEqual([menu])
  })

  it('changes page when a menu link is clicked', () => {
    renderAt('/menu1')

    fireEvent.click(screen.getByRole('link', { name: 'menu2' }))

    expect(pathname()).toBe('/menu2')
    expect(heading()).toBe('menu2')
    expect(activeLinks()).toEqual(['menu2'])
  })

  it('shows the login form and marks the login link as active', () => {
    renderAt('/login')

    expect(heading()).toBe('Log in')
    expect(activeLinks()).toEqual(['login'])
    expect(screen.getByLabelText('Email')).toHaveProperty('type', 'email')
    expect(screen.getByLabelText('Password')).toHaveProperty('type', 'password')
    expect(screen.getByRole('button', { name: 'Log in' })).toBeTruthy()
  })

  it('opens the login page when the login link is clicked', () => {
    renderAt('/')

    fireEvent.click(screen.getByRole('link', { name: 'login' }))

    expect(pathname()).toBe('/login')
    expect(heading()).toBe('Log in')
  })

  it('stays on the login page and shows a notice when the form is submitted', () => {
    renderAt('/login')

    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'user@example.com' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } })
    expect(screen.queryByRole('status')).toBeNull()

    fireEvent.submit(screen.getByRole('button', { name: 'Log in' }).form)

    expect(pathname()).toBe('/login')
    expect(screen.getByRole('status').textContent).toBe('Login is not connected to a server yet.')
  })

  it('redirects unknown paths to the home page', () => {
    renderAt('/unknown')

    expect(pathname()).toBe('/')
    expect(heading()).toBe('Hello, World!')
  })
})
