import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { ProgressProvider } from './context/ProgressContext'
import { SearchProvider } from './context/SearchContext'

// Layouts
import { RootLayout } from './layouts/RootLayout'
import { CourseLayout } from './layouts/CourseLayout'

// Pages
import { HomePage } from './pages/HomePage'
import { RoadmapPage } from './pages/RoadmapPage'
import { VocabularyPage } from './pages/VocabularyPage'
import { ExamplesPage } from './pages/ExamplesPage'
import { FlowsPage } from './pages/FlowsPage'
import { RealWorldPage } from './pages/RealWorldPage'
import { FoundationsPage } from './pages/FoundationsPage'
import { ConstructionPage } from './pages/ConstructionPage'
import { SearchPage } from './pages/SearchPage'
import { NotFoundPage } from './pages/NotFoundPage'

export function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <SearchProvider>
          <BrowserRouter>
            <Routes>
              {/* Main Shell wrapper */}
              <Route path="/" element={<RootLayout />}>
                <Route index element={<HomePage />} />
                
                {/* Independent pages */}
                <Route path="prompt-engineering" element={<RoadmapPage />} />
                <Route path="prompt-engineering/vocabulary" element={<VocabularyPage />} />
                <Route path="prompt-engineering/examples" element={<ExamplesPage />} />
                <Route path="prompt-engineering/flows" element={<FlowsPage />} />
                <Route path="prompt-engineering/real-world" element={<RealWorldPage />} />
                
                {/* Course Layout with inner lessons */}
                <Route path="prompt-engineering/foundations" element={<CourseLayout />}>
                  <Route path=":lessonId" element={<FoundationsPage />} />
                  <Route index element={<Navigate to="foundations-01" replace />} />
                </Route>
                
                <Route path="prompt-engineering/structures" element={<CourseLayout />}>
                  <Route path=":lessonId" element={<FoundationsPage />} />
                  <Route index element={<Navigate to="structures-01" replace />} />
                </Route>
                
                <Route path="prompt-engineering/advanced" element={<CourseLayout />}>
                  <Route path=":lessonId" element={<FoundationsPage />} />
                  <Route index element={<Navigate to="advanced-01" replace />} />
                </Route>

                <Route path="construction" element={<ConstructionPage />} />
                <Route path="search" element={<SearchPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </SearchProvider>
      </ProgressProvider>
    </ThemeProvider>
  )
}
export default App;
