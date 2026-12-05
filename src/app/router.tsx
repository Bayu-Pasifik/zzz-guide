import { createHashRouter, type RouteObject } from 'react-router-dom'
import AppShell from './AppShell'

const page = (loader: () => Promise<{ default: React.ComponentType }>) => ({
  lazy: async () => ({ Component: (await loader()).default }),
})

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppShell />,
    hydrateFallbackElement: <p className="text-muted p-6">Memuat…</p>,
    children: [
      { index: true, ...page(() => import('../pages/Home')) },
      { path: 'mulai', ...page(() => import('../features/learn/LearnPage')) },
      { path: 'mulai/:bab', ...page(() => import('../features/learn/ChapterPage')) },
      { path: 'glosarium', ...page(() => import('../features/glossary/GlossaryPage')) },
      { path: 'agent', ...page(() => import('../features/agents/AgentListPage')) },
      { path: 'agent/:slug', ...page(() => import('../features/agents/AgentDetailPage')) },
      { path: 'w-engine', ...page(() => import('../features/engines/EngineListPage')) },
      { path: 'w-engine/:slug', ...page(() => import('../features/engines/EngineDetailPage')) },
      { path: 'drive-disc', ...page(() => import('../features/discs/DiscListPage')) },
      { path: 'drive-disc/:slug', ...page(() => import('../features/discs/DiscDetailPage')) },
      { path: 'bangboo', ...page(() => import('../features/bangboo/BangbooListPage')) },
      { path: 'bangboo/:slug', ...page(() => import('../features/bangboo/BangbooDetailPage')) },
      { path: 'alat/agent-pertama', ...page(() => import('../features/quiz/FirstAgentPage')) },
      { path: 'alat/checklist', ...page(() => import('../features/checklist/ChecklistPage')) },
      {
        path: 'alat/kalkulator-pull',
        ...page(() => import('../features/pull/PullCalculatorPage')),
      },
      { path: 'pengaturan', ...page(() => import('../features/settings/SettingsPage')) },
      { path: 'tentang', ...page(() => import('../pages/Placeholder')) },
      { path: '*', ...page(() => import('../pages/NotFound')) },
    ],
  },
]

export const router = createHashRouter(routes, {})
