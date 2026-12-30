import { Navigate, NavLink, Route, Routes } from 'react-router'
import Login from './Login.jsx'

const menus = ['menu1', 'menu2', 'menu3']
const links = [...menus, 'login']

function Page({ title }) {
  return (
    <h1 className="bg-linear-to-r from-indigo-600 to-sky-600 bg-clip-text pb-2 text-center text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl dark:from-indigo-400 dark:to-sky-400">
      {title}
    </h1>
  )
}

export default function App() {
  return (
    <>
      <header className="border-b border-slate-200 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <nav>
          <ul className="flex flex-wrap justify-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            {links.map((link) => (
              <li key={link}>
                {/* NavLink sets aria-current="page" on the active link. */}
                <NavLink
                  to={`/${link}`}
                  className="block rounded-full px-4 py-2 transition-colors hover:bg-indigo-100 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-500 aria-[current=page]:bg-indigo-100 aria-[current=page]:text-indigo-700 dark:hover:bg-slate-800 dark:hover:text-white dark:aria-[current=page]:bg-slate-800 dark:aria-[current=page]:text-white"
                >
                  {link}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="grid grow place-items-center px-4 py-16">
        <Routes>
          <Route path="/" element={<Page title="Hello, World!" />} />
          {menus.map((menu) => (
            <Route key={menu} path={`/${menu}`} element={<Page title={menu} />} />
          ))}
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200 p-4 text-center text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
        &copy; craftr-test
      </footer>
    </>
  )
}
