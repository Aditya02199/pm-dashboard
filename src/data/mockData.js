export const users = [
  { id: 'u1', name: 'Alicia Reyes', role: 'admin', avatarColor: '#2F6F5E', email: 'alicia@nexus.io' },
  { id: 'u2', name: 'David Chen', role: 'manager', avatarColor: '#C97A3D', email: 'david@nexus.io' },
  { id: 'u3', name: 'Priya Nair', role: 'employee', avatarColor: '#3E8C77', email: 'priya@nexus.io' },
  { id: 'u4', name: 'Tom Walsh', role: 'employee', avatarColor: '#255A4C', email: 'tom@nexus.io' },
  { id: 'u5', name: 'Sara Kim', role: 'employee', avatarColor: '#C97A3D', email: 'sara@nexus.io' },
]

export const teams = [
  { id: 't1', name: 'Platform Engineering', memberIds: ['u2', 'u3', 'u4'] },
  { id: 't2', name: 'Design & Research', memberIds: ['u5', 'u3'] },
]

export const projects = [
  {
    id: 'p1',
    name: 'Customer Portal Revamp',
    description: 'Redesign the self-service customer portal with a new UI and faster checkout.',
    status: 'active',
    progress: 62,
    dueDate: '2026-09-15',
    teamId: 't1',
    priority: 'high',
  },
  {
    id: 'p2',
    name: 'Internal Analytics Suite',
    description: 'Build internal dashboards for tracking company KPIs.',
    status: 'active',
    progress: 34,
    dueDate: '2026-10-01',
    teamId: 't1',
    priority: 'medium',
  },
  {
    id: 'p3',
    name: 'Brand Refresh',
    description: 'New visual identity across marketing site and product.',
    status: 'planning',
    progress: 10,
    dueDate: '2026-11-20',
    teamId: 't2',
    priority: 'low',
  },
]

export const tasks = [
  { id: 'k1', projectId: 'p1', title: 'Design checkout flow', status: 'todo', assigneeId: 'u3', priority: 'high', dueDate: '2026-08-01' },
  { id: 'k2', projectId: 'p1', title: 'Build payment API', status: 'in-progress', assigneeId: 'u4', priority: 'high', dueDate: '2026-08-05' },
  { id: 'k3', projectId: 'p1', title: 'User testing round 1', status: 'todo', assigneeId: 'u5', priority: 'medium', dueDate: '2026-08-10' },
  { id: 'k4', projectId: 'p1', title: 'Set up CI pipeline', status: 'done', assigneeId: 'u4', priority: 'medium', dueDate: '2026-07-20' },
  { id: 'k5', projectId: 'p2', title: 'Define KPI schema', status: 'in-progress', assigneeId: 'u3', priority: 'medium', dueDate: '2026-08-12' },
  { id: 'k6', projectId: 'p2', title: 'Build chart components', status: 'todo', assigneeId: 'u4', priority: 'low', dueDate: '2026-08-20' },
  { id: 'k7', projectId: 'p3', title: 'Moodboard exploration', status: 'in-progress', assigneeId: 'u5', priority: 'low', dueDate: '2026-08-08' },
]

export const notifications = [
  { id: 'n1', message: 'David Chen assigned you a new task: "Build payment API"', time: '2h ago', read: false },
  { id: 'n2', message: 'Customer Portal Revamp is 62% complete', time: '5h ago', read: false },
  { id: 'n3', message: 'Priya Nair completed "Set up CI pipeline"', time: '1d ago', read: true },
]