import { createContext, useContext, useState } from 'react'
import { users } from '../data/mockData'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedId = localStorage.getItem('nexus-user-id')
    return users.find(u => u.id === savedId) || null
  })

  function login(userId) {
    const user = users.find(u => u.id === userId)
    setCurrentUser(user)
    localStorage.setItem('nexus-user-id', userId)
  }

  function logout() {
    setCurrentUser(null)
    localStorage.removeItem('nexus-user-id')
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}