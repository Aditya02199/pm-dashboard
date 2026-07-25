import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import StatCard from '../components/StatCard'
import { FolderKanban, CheckCircle2, Clock, Users } from 'lucide-react'
import './Dashboard.css'

function Dashboard() {
  const { currentUser } = useAuth()
  const { projects, tasks, users } = useData()

  const myTasks = tasks.filter(t => t.assigneeId === currentUser.id)
  const doneCount = tasks.filter(t => t.status === 'done').length
  const inProgressCount = tasks.filter(t => t.status === 'in-progress').length

  return (
    <div>
      <h2 className="page-title">Welcome back, {currentUser.name.split(' ')[0]}</h2>
      <p className="page-subtitle">
        Here's what's happening across your {currentUser.role === 'employee' ? 'tasks' : 'organization'} today.
      </p>

      <div className="stat-grid">
        <StatCard
          icon={<FolderKanban size={20} />}
          label="Active Projects"
          value={projects.filter(p => p.status === 'active').length}
          accent="#2F6F5E"
        />
        <StatCard
          icon={<Clock size={20} />}
          label="In Progress"
          value={inProgressCount}
          accent="#C97A3D"
        />
        <StatCard
          icon={<CheckCircle2 size={20} />}
          label="Completed Tasks"
          value={doneCount}
          accent="#3E8C77"
        />
        <StatCard
          icon={<Users size={20} />}
          label="Team Members"
          value={users.length}
          accent="#255A4C"
        />
      </div>

      <div className="dashboard-section">
        <h3>My Tasks</h3>
        {myTasks.length === 0 ? (
          <p className="empty-state">No tasks assigned to you right now.</p>
        ) : (
          <div className="task-list">
            {myTasks.map(task => (
              <div key={task.id} className="task-row">
                <span className={`priority-dot priority-${task.priority}`} />
                <span className="task-row-title">{task.title}</span>
                <span className={`status-pill status-${task.status}`}>
                  {task.status.replace('-', ' ')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="dashboard-section">
        <h3>Active Projects</h3>
        <div className="project-mini-grid">
          {projects.map(project => (
            <div key={project.id} className="project-mini-card">
              <div className="project-mini-header">
                <span>{project.name}</span>
                <span className={`priority-dot priority-${project.priority}`} />
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${project.progress}%` }} />
              </div>
              <span className="project-mini-progress">{project.progress}% complete</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard