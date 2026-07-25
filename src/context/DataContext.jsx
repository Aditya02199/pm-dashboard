import { createContext, useContext, useState } from 'react'
import { projects as initialProjects, tasks as initialTasks, teams, users, notifications as initialNotifications } from '../data/mockData'

const DataContext = createContext()

export function DataProvider({ children }) {
  const [projects, setProjects] = useState(initialProjects)
  const [tasks, setTasks] = useState(initialTasks)
  const [notifications, setNotifications] = useState(initialNotifications)

  function updateTaskStatus(taskId, newStatus) {
    setTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, status: newStatus } : t))
    )
  }

  function addTask(newTask) {
    setTasks(prev => [...prev, newTask])
  }

  function addProject(newProject) {
    setProjects(prev => [...prev, newProject])
  }

  function markNotificationRead(id) {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    )
  }

  return (
    <DataContext.Provider
      value={{
        projects,
        tasks,
        teams,
        users,
        notifications,
        updateTaskStatus,
        addTask,
        addProject,
        markNotificationRead,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  return useContext(DataContext)
}