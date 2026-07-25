import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend, ResponsiveContainer,
} from 'recharts'
import { useData } from '../context/DataContext'
import './Analytics.css'

const STATUS_COLORS = {
  todo: '#93A0B4',
  'in-progress': '#C97A3D',
  done: '#2F6F5E',
}

function Analytics() {
  const { projects, tasks } = useData()

  // Tasks per project (bar chart data)
  const tasksPerProject = projects.map(p => ({
    name: p.name.length > 14 ? p.name.slice(0, 14) + '…' : p.name,
    tasks: tasks.filter(t => t.projectId === p.id).length,
  }))

  // Task status breakdown (pie chart data)
  const statusCounts = ['todo', 'in-progress', 'done'].map(status => ({
    name: status.replace('-', ' '),
    value: tasks.filter(t => t.status === status).length,
    key: status,
  }))

  return (
    <div>
      <h2 className="page-title">Analytics</h2>
      <p className="page-subtitle">Performance and progress across all projects.</p>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Tasks per Project</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={tasksPerProject}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} />
              <Tooltip
                contentStyle={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 8,
                  fontSize: 13,
                }}
              />
              <Bar dataKey="tasks" fill="#2F6F5E" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Task Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={statusCounts}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {statusCounts.map(entry => (
                  <Cell key={entry.key} fill={STATUS_COLORS[entry.key]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 8,
                  fontSize: 13,
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: 12, textTransform: 'capitalize' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-card full-width">
        <h3>Project Completion</h3>
        <div className="completion-list">
          {projects.map(project => (
            <div key={project.id} className="completion-row">
              <span className="completion-name">{project.name}</span>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${project.progress}%` }} />
              </div>
              <span className="completion-percent">{project.progress}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Analytics
