import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { Calendar } from 'lucide-react'
import './Projects.css'

const FILTERS = ['all', 'active', 'planning', 'completed']

function Projects() {
  const { projects, teams } = useData()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')

  const filteredProjects =
    filter === 'all' ? projects : projects.filter(p => p.status === filter)

  return (
    <div>
      <h2 className="page-title">Projects</h2>
      <p className="page-subtitle">All projects across your organization.</p>

      <div className="filter-bar">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-chip ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filteredProjects.map(project => {
          const team = teams.find(t => t.id === project.teamId)
          return (
            <div
              key={project.id}
              className="project-card"
              onClick={() => navigate(`/projects/${project.id}`)}
            >
              <div className="project-card-top">
                <span className={`status-pill status-${project.status}`}>
                  {project.status}
                </span>
                <span className={`priority-dot priority-${project.priority}`} />
              </div>

              <h3 className="project-card-title">{project.name}</h3>
              <p className="project-card-desc">{project.description}</p>

              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${project.progress}%` }} />
              </div>
              <span className="project-mini-progress">{project.progress}% complete</span>

              <div className="project-card-footer">
                <span className="project-team-name">{team?.name}</span>
                <span className="project-due-date">
                  <Calendar size={13} />
                  {new Date(project.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Projects