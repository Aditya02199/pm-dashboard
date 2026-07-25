import { DragDropContext } from '@hello-pangea/dnd'
import { useData } from '../../context/DataContext'
import KanbanColumn from './KanbanColumn'
import './KanbanBoard.css'

const COLUMNS = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

function KanbanBoard({ projectId }) {
  const { tasks, updateTaskStatus } = useData()
  const projectTasks = tasks.filter(t => t.projectId === projectId)

  function handleDragEnd(result) {
    const { destination, draggableId } = result

    // dropped outside any valid column
    if (!destination) return

    updateTaskStatus(draggableId, destination.droppableId)
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="kanban-board">
        {COLUMNS.map(col => (
          <KanbanColumn
            key={col.id}
            columnId={col.id}
            title={col.title}
            tasks={projectTasks.filter(t => t.status === col.id)}
          />
        ))}
      </div>
    </DragDropContext>
  )
}

export default KanbanBoard