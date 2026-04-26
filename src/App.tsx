import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import DarkToggle from './components/DarkToggle'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import DatasetDetailPage from './pages/DatasetDetailPage'
import CompetitionsPage from './pages/CompetitionsPage'
import ModelsPage from './pages/ModelsPage'
import NotebooksPage from './pages/NotebooksPage'
import NotebookDetailPage from './pages/NotebookDetailPage'
import DiscussionsPage from './pages/DiscussionsPage'
import CrawlerPage from './pages/CrawlerPage'
import ApiDocsPage from './pages/ApiDocsPage'
import LoginPage from './pages/LoginPage'

export type Page =
  | 'home' | 'search' | 'competitions' | 'models'
  | 'notebooks' | 'discussions' | 'crawler' | 'api-docs' | 'login'
  | `dataset-${number}` | `notebook-${number}`

const getLS = <T,>(k: string, d: T): T => {
  try { const v = localStorage.getItem(k); return v !== null ? JSON.parse(v) as T : d } catch { return d }
}
const setLS = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }

export default function App() {
  const [page, setPage] = useState<Page>(() => getLS<Page>('dn-page', 'home'))
  const [dark, setDark] = useState<boolean>(() => getLS<boolean>('dn-dark', false))

  useEffect(() => {
    setLS('dn-page', page)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page])

  useEffect(() => {
    setLS('dn-dark', dark)
    document.body.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    if (dark) document.body.classList.add('dark')
  }, [])

  const nav = (p: Page) => setPage(p)

  const isNotebookDetail = page.startsWith('notebook-')
  const notebookId = isNotebookDetail ? parseInt(page.split('-')[1]) : null
  const isDatasetDetail = page.startsWith('dataset-')
  const datasetId = isDatasetDetail ? parseInt(page.split('-')[1]) : null
  const isFullscreen = isNotebookDetail
  const isLoginPage = page === 'login'

  let content: React.ReactNode
  switch (true) {
    case page === 'home':         content = <HomePage setPage={nav} />; break
    case page === 'search':       content = <SearchPage setPage={nav} />; break
    case isDatasetDetail:         content = <DatasetDetailPage datasetId={datasetId!} setPage={nav} />; break
    case page === 'competitions': content = <CompetitionsPage setPage={nav} />; break
    case page === 'models':       content = <ModelsPage setPage={nav} />; break
    case page === 'notebooks':    content = <NotebooksPage setPage={nav} />; break
    case isNotebookDetail:        content = <NotebookDetailPage notebookId={notebookId!} setPage={nav} />; break
    case page === 'discussions':  content = <DiscussionsPage setPage={nav} />; break
    case page === 'crawler':      content = <CrawlerPage setPage={nav} />; break
    case page === 'api-docs':     content = <ApiDocsPage setPage={nav} />; break
    case page === 'login':        content = <LoginPage setPage={nav} />; break
    default:                      content = <HomePage setPage={nav} />
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg)', color: 'var(--fg)' }}>
      {!isFullscreen && <Navbar page={page} setPage={nav} />}
      <main style={{ flex: 1 }}>{content}</main>
      {!isFullscreen && !isLoginPage && <Footer />}
      <DarkToggle dark={dark} setDark={setDark} />
    </div>
  )
}
