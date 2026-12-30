import { useState } from 'react'

const inputClass =
  'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus-visible:border-indigo-500 focus-visible:outline-2 focus-visible:outline-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    // There is no auth backend yet, so the form only collects the input.
    setSubmitted(true)
  }

  return (
    <section className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white/70 p-8 shadow-lg dark:border-slate-800 dark:bg-slate-900/70">
      <h1 className="mb-6 text-center text-3xl font-extrabold tracking-tight">Log in</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block text-sm font-medium">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-full bg-indigo-600 px-4 py-2 font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          Log in
        </button>
      </form>
      {submitted && (
        <p role="status" className="mt-4 text-center text-sm text-slate-600 dark:text-slate-400">
          Login is not connected to a server yet.
        </p>
      )}
    </section>
  )
}
