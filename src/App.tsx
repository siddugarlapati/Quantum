import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Suspense, lazy } from 'react'
import './index.css'

const Landing = lazy(() => import('./pages/Landing'))
const SubmitAudit = lazy(() => import('./pages/SubmitAudit'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const ModelExplorer = lazy(() => import('./pages/ModelExplorer'))
const AuditDetail = lazy(() => import('./pages/AuditDetail'))

import Navbar from './components/Navbar'
import Footer from './components/Footer'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="app">
          <Navbar />
          <main>
            <Suspense fallback={<div className="container section">Loading...</div>}>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/submit" element={<SubmitAudit />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/models" element={<ModelExplorer />} />
                <Route path="/audit/:id" element={<AuditDetail />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
