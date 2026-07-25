import { useData } from '../context/DataContext'
import './Teams.css'

function Teams() {
  const { teams, users, projects } = useData()

  return (
    <div>
      <h2 className="page-title">Teams</h2>
      <p className="page-subtitle">Team composition and project assignments.</p>

      <div className="teams-grid">
        {teams.map(team => {
          const members = users.filter(u => team.memberIds.includes(u.id))
          const teamProjects = projects.filter(p => p.teamId === team.id)

          return (
            <div key={team.id} className="team-card">
              <div className="team-card-header">
                <h3>{team.name}</h3>
                <span className="team-member-count">{members.length} members</span>
              </div>

              <div className="team-avatars">
                {members.map(member => (
                  <span
                    key={member.id}
                    className="team-avatar"
                    style={{ backgroundColor: member.avatarColor }}
                    title={member.name}
                  >
                    {member.name.charAt(0)}
                  </span>
                ))}
              </div>

              <div className="team-member-list">
                {members.map(member => (
                  <div key={member.id} className="team-member-row">
                    <span
                      className="team-avatar-small"
                      style={{ backgroundColor: member.avatarColor }}
                    >
                      {member.name.charAt(0)}
                    </span>
                    <div>
                      <p className="team-member-name">{member.name}</p>
                      <p className="team-member-role">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="team-projects">
                <p className="team-projects-label">Active Projects</p>
                {teamProjects.length === 0 ? (
                  <p className="empty-state">No projects assigned.</p>
                ) : (
                  teamProjects.map(project => (
                    <span key={project.id} className="team-project-chip">
                      {project.name}
                    </span>
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Teams