import ProjectCard from './ProjectCard'

const ProjectList = ({ projects, showProposeButton = false }) => {
  if (!projects.length) return <div className="text-center py-10 text-gray-500">No projects found.</div>
  return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{projects.map(p => <ProjectCard key={p.id} project={p} showProposeButton={showProposeButton} />)}</div>
}
export default ProjectList