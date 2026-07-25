import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import KanbanBoard from '../components/Kanban/KanbanBoard'
import { ArrowLeft, Calendar } from 'lucide-react'
import './ProjectDetail.css'

function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { projects, teams } = useData()

  const project = projects.find(p => p.id === id)
  const team = teams.find(t => t.id === project?.teamId)

  if (!project) {
    return (
      <div>
        <p>Project not found.</p>
        <button className="back-link" onClick={() => navigate('/projects')}>
          <ArrowLeft size={16} /> Back to Projects
        </button>
      </div>
    )
  }

  return (
    <div>
      <button className="back-link" onClick={() => navigate('/projects')}>
        <ArrowLeft size={16} /> Back to Projects
      </button>

      <div className="detail-header">
        <div>
          <h2 className="page-title">{project.name}</h2>
          <p className="page-subtitle">{project.description}</p>
        </div>
        <span className={`status-pill status-${project.status}`}>{project.status}</span>
      </div>

      <div className="detail-meta">
        <span className="detail-meta-item">
          <Calendar size={14} /> Due {new Date(project.dueDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </span>
        <span className="detail-meta-item">{team?.name}</span>
        <span className="detail-meta-item">{project.progress}% complete</span>
      </div>

      <h3 className="board-heading">Task Board</h3>
      <KanbanBoard projectId={project.id} />
    </div>
  )
}

export default ProjectDetail