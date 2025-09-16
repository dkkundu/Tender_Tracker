import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import TenderIntake from './pages/TenderIntake'
import TenderTracker from './pages/TenderTracker'
import Checklists from './pages/Checklists'
import ChecklistTracker from './pages/ChecklistTracker'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="tender-intake" element={<TenderIntake />} />
            <Route path="tender-tracker" element={<TenderTracker />} />
            <Route path="checklists" element={<Checklists />} />
            <Route path="checklist-tracker" element={<ChecklistTracker />} />
          </Route>
        </Routes>
      </Router>
    </QueryClientProvider>
  )
}

export default App