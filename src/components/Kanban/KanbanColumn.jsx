import { Droppable } from '@hello-pangea/dnd'
import TaskCard from './TaskCard'
import './KanbanColumn.css'

function KanbanColumn({ columnId, title, tasks }) {
  return (
    <div className="kanban-column">
      <div className="kanban-column-header">
        <span>{title}</span>
        <span className="kanban-count">{tasks.length}</span>
      </div>

      <Droppable droppableId={columnId}>
        {(provided, snapshot) => (
          <div
            className={`kanban-dropzone ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}

export default KanbanColumn