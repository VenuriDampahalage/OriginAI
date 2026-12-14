import { ArrowRight, Clock, FileText, FolderOpen, MessageSquare, Plus } from 'lucide-react'
import ollieSleepy from '../../assets/ollie/ollie-sleepy.png'

export default function ProjectsSection({
  projects,
  onOpenCreateModal,
  onSelectProject,
}) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="space-y-4">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="projects-heading"
            className="font-display text-lg sm:text-xl font-extrabold text-ink-primary"
          >
            My Projects
          </h2>
          <p className="text-xs sm:text-sm text-ink-secondary">
            Organise papers, conversations, and verified notes by topic.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCreateModal}
          className="inline-flex items-center gap-1.5 rounded-full border border-sky-brand/35 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-sky-brand-dark shadow-xs transition-all hover:bg-sky-brand-tint hover:border-sky-brand cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Create New Project</span>
        </button>
      </div>

      {/* Empty State or Cards */}
      {projects.length === 0 ? (
        <div className="rounded-3xl bg-white/95 border border-dashed border-sky-brand/35 px-6 py-10 text-center flex flex-col items-center">
          <img
            src={ollieSleepy}
            alt="Ollie resting on a book"
            className="h-20 w-auto object-contain mb-3 select-none"
          />
          <h3 className="font-display text-base font-extrabold text-ink-primary">
            No research projects yet
          </h3>
          <p className="mt-1 max-w-md text-xs sm:text-sm text-ink-secondary">
            Group related academic papers and AI research threads into a focused
            project space.
          </p>
          <button
            type="button"
            onClick={onOpenCreateModal}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sky-brand-dark px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-sky-brand transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Project</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => {
            const isSageAccent = index % 2 === 1
            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-3xl bg-white/95 border border-sky-brand/20 p-5 shadow-card transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-brand/45"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isSageAccent
                          ? 'bg-sage-brand-tint border-sage-brand/45 text-sage-brand-dark'
                          : 'bg-sky-brand-tint border-sky-brand/35 text-sky-brand-dark'
                      }`}
                    >
                      <FolderOpen className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      <span>{project.updatedAt}</span>
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-base font-extrabold text-ink-primary leading-snug">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-sky-brand/15 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-xs text-ink-secondary">
                    <span className="inline-flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-sky-brand-dark" aria-hidden="true" />
                      <span>{project.conversationsCount} chats</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-sage-brand-dark" aria-hidden="true" />
                      <span>{project.documentsCount} docs</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-brand-dark hover:text-ink-primary transition-colors cursor-pointer"
                  >
                    <span>Open</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
