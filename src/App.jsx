import { Route, Routes } from 'react-router-dom'
import { MainLayout } from './components/layout/MainLayout.jsx'
import { ROUTES, toRouteSegment } from './data/navigation.js'
import { ChatPage } from './pages/ChatPage.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'
import { ProjectsPage } from './pages/ProjectsPage.jsx'
import { StackPage } from './pages/StackPage.jsx'
import { ValuePropositionPage } from './pages/ValuePropositionPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path={ROUTES.home} element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route
          path={toRouteSegment(ROUTES.projects)}
          element={<ProjectsPage />}
        />
        <Route path={toRouteSegment(ROUTES.stack)} element={<StackPage />} />
        <Route path={toRouteSegment(ROUTES.chat)} element={<ChatPage />} />
        <Route
          path={toRouteSegment(ROUTES.value)}
          element={<ValuePropositionPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
