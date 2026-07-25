import { Draggable } from '@hello-pangea/dnd'
import { useData } from '../../context/DataContext'
import { Calendar } from 'lucide-react'
import './TaskCard.css'

function TaskCard({ task, index }) {
  const { users } = useData()
  const assignee = users.find(u => u.id === task.assigneeId)

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`task-card priority-border-${task.priority} ${snapshot.isDragging ? 'dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <p className="task-card-title">{task.title}</p>
          <div className="task-card-footer">
            <span className="task-card-date">
              <Calendar size={12} />
              {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
            {assignee && (
              <span
                className="task-card-avatar"
                style={{ backgroundColor: assignee.avatarColor }}
                title={assignee.name}
              >
                {assignee.name.charAt(0)}
              </span>
            )}
          </div>
        </div>
      )}
    </Draggable>
  )
}

export default TaskCard