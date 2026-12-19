import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  Folder,
  FolderInput,
  FolderOpen,
  FolderPlus,
  Home,
  LayoutDashboard,
  LogIn,
  MessageSquare,
  PanelLeftClose,
  Pencil,
  Plus,
  Settings,
  Trash2,
  Upload,
  User,
  X,
} from 'lucide-react'
import BrandLogo from '../common/BrandLogo'

function getInitials(name) {
  if (!name) return 'G'
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('')
}

function ConversationRow({
  conv,
  isActive,
  projects,
  onSelect,
  onRename,
  onMoveToProject,
  onDelete,
}) {
  const [isRenaming, setIsRenaming] = useState(false)
  const [draftTitle, setDraftTitle] = useState(conv.title)
  const [moveOpen, setMoveOpen] = useState(false)

  const commitRename = () => {
    const trimmed = draftTitle.trim()
    if (trimmed && trimmed !== conv.title) {
      onRename(conv.id, trimmed)
    } else {
      setDraftTitle(conv.title)
    }
    setIsRenaming(false)
  }

  return (
    <div className="relative group">
      {isRenaming ? (
        <div className="flex items-center gap-1 rounded-xl bg-frost-white border border-sky-brand/45 px-2 py-1.5">
          <input
            type="text"
            autoFocus
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitRename()
              if (e.key === 'Escape') {
                setDraftTitle(conv.title)
                setIsRenaming(false)
              }
            }}
            onBlur={commitRename}
            aria-label="Rename conversation"
            className="min-w-0 flex-1 bg-transparent text-xs font-medium text-ink-primary focus:outline-none"
          />
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={commitRename}
            aria-label="Confirm rename"
            className="text-sky-brand-dark hover:text-ink-primary cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div
          className={`flex items-center gap-1.5 rounded-xl px-2 py-1.5 transition-colors ${
            isActive
              ? 'bg-sky-brand/20 text-ink-primary font-semibold'
              : 'text-ink-secondary hover:bg-frost-white hover:text-ink-primary'
          }`}
        >
          <button
            type="button"
            onClick={() => onSelect(conv.id)}
            className="flex items-center gap-2 min-w-0 flex-1 text-left text-[12.5px] cursor-pointer"
          >
            <MessageSquare
              className={`w-3.5 h-3.5 shrink-0 ${
                isActive ? 'text-sky-brand-dark' : 'text-ink-muted'
              }`}
              aria-hidden="true"
            />
            <span className="truncate flex-1">{conv.title}</span>
          </button>

          {/* Compact hover/focus actions */}
          <div className="flex items-center gap-0.5 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity shrink-0">
            <button
              type="button"
              onClick={() => {
                setDraftTitle(conv.title)
                setIsRenaming(true)
                setMoveOpen(false)
              }}
              title="Rename conversation"
              aria-label={`Rename ${conv.title}`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink-muted hover:bg-white hover:text-ink-primary cursor-pointer"
            >
              <Pencil className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={() => setMoveOpen((prev) => !prev)}
              title="Move to project"
              aria-label={`Move ${conv.title} to a project`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink-muted hover:bg-white hover:text-sky-brand-dark cursor-pointer"
            >
              <FolderInput className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={() => onDelete(conv.id)}
              title="Delete conversation"
              aria-label={`Delete ${conv.title}`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink-muted hover:bg-white hover:text-ink-primary cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* Move to Project dropdown */}
      {moveOpen && (
        <div className="absolute right-1 top-full mt-1 z-30 w-52 rounded-2xl bg-white border border-sky-brand/30 shadow-nav p-1.5 text-xs">
          <div className="flex items-center justify-between px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-ink-muted">
            <span>Move conversation to</span>
            <button
              type="button"
              onClick={() => setMoveOpen(false)}
              aria-label="Close move menu"
              className="hover:text-ink-primary cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </div>

          {projects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => {
                onMoveToProject(conv.id, proj.id)
                setMoveOpen(false)
              }}
              className={`w-full flex items-center gap-2 rounded-xl px-2 py-1.5 text-left transition-colors cursor-pointer ${
                conv.projectId === proj.id
                  ? 'bg-sky-brand-tint font-semibold text-sky-brand-dark'
                  : 'text-ink-primary hover:bg-frost-white'
              }`}
            >
              <Folder className="w-3.5 h-3.5 shrink-0 text-sky-brand-dark" />
              <span className="truncate flex-1">{proj.name}</span>
              {conv.projectId === proj.id && <Check className="w-3 h-3 shrink-0" />}
            </button>
          ))}

          {conv.projectId && (
            <button
              type="button"
              onClick={() => {
                onMoveToProject(conv.id, null)
                setMoveOpen(false)
              }}
              className="mt-1 w-full flex items-center gap-2 rounded-xl border-t border-sky-brand/15 px-2 pt-2 pb-1.5 text-left text-ink-secondary hover:bg-frost-white hover:text-ink-primary cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0 text-ink-muted" />
              <span>Standalone Chats</span>
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default function WorkspaceSidebar({
  user,
  projects,
  conversations,
  activeConvId,
  activeProjectId,
  onSelectConversation,
  onNewChat,
  onOpenCreateProject,
  onToggleProjectExpand,
  onRenameProject,
  onRequestDeleteProject,
  onRenameConversation,
  onMoveConversationToProject,
  onDeleteConversation,
  documents,
  onToggleDocument,
  onUploadDocument,
  onRemoveDocument,
  isLoading,
  isUploading,
  savedCount,
  onOpenSavedModal,
  onOpenSettingsModal,
  onOpenProfileModal,
  isOpen,
  onCloseMobile,
  onCollapseDesktop,
}) {
  const fileInputRef = useRef(null)
  const [renamingProjectId, setRenamingProjectId] = useState(null)
  const [draftProjectName, setDraftProjectName] = useState('')

  const standaloneConversations = conversations.filter((c) => !c.projectId)

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (file && onUploadDocument) {
      onUploadDocument(file)
    }
    event.target.value = ''
  }

  const commitProjectRename = (proj) => {
    const trimmed = draftProjectName.trim()
    if (trimmed && trimmed !== proj.name) {
      onRenameProject(proj.id, trimmed)
    }
    setRenamingProjectId(null)
  }

  const getDocumentScopeLabel = (doc) => {
    if (doc.conversationId && doc.conversationId === activeConvId) {
      return 'This chat'
    }
    if (doc.projectId && doc.projectId === activeProjectId) {
      return 'Current project'
    }
    if (doc.projectId) {
      const proj = projects.find((p) => p.id === doc.projectId)
      return proj ? proj.name : 'Project'
    }
    return 'All chats'
  }

  return (
    <>
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-ink-primary/20 backdrop-blur-[1px] lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Workspace sidebar"
        className={`fixed lg:static inset-y-0 left-0 z-40 flex w-[288px] shrink-0 flex-col bg-white/95 lg:bg-white/88 backdrop-blur-md border-r border-sky-brand/20 transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:hidden'
        }`}
      >
        {/* Top Brand + Collapse */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-sky-brand/15">
          <BrandLogo size="sm" />

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onCollapseDesktop}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
              className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white hover:text-ink-primary transition-colors cursor-pointer"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white hover:text-ink-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* New Research Chat CTA */}
        <div className="p-3.5 pb-2.5">
          <button
            type="button"
            onClick={() => {
              onNewChat(null)
              onCloseMobile()
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-brand-dark px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-sky-brand active:scale-[0.99] cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>New research chat</span>
          </button>
        </div>

        {/* Independent Scrolling Sidebar Content */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-5">
          {/* 1. Projects Section */}
          <div>
            <div className="flex items-center justify-between px-2 mb-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Projects ({projects.length})
              </p>
              <button
                type="button"
                onClick={onOpenCreateProject}
                title="Create new project"
                aria-label="Create new project"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold text-sky-brand-dark hover:bg-sky-brand-tint transition-colors cursor-pointer"
              >
                <FolderPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>New</span>
              </button>
            </div>

            {isLoading ? (
              <p className="px-2 py-2 text-xs text-ink-muted">
                Loading projects...
              </p>
            ) : projects.length === 0 ? (
              <div className="rounded-xl border border-dashed border-sky-brand/25 bg-frost-white/70 px-3 py-2.5 text-xs text-ink-muted">
                No projects yet. Create one to group chats and PDFs.
              </div>
            ) : (
              <div className="space-y-1.5">
                {projects.map((proj) => {
                  const projectConvs = conversations.filter(
                    (c) => c.projectId === proj.id
                  )
                  const isRenaming = renamingProjectId === proj.id
                  const isCurrentProj = activeProjectId === proj.id

                  return (
                    <div
                      key={proj.id}
                      className={`rounded-2xl border transition-colors ${
                        isCurrentProj
                          ? 'bg-frost-white/90 border-sky-brand/30'
                          : 'bg-frost-white/45 border-sky-brand/15'
                      }`}
                    >
                      {/* Project Header Row */}
                      <div className="group flex items-center gap-1 px-2 py-2">
                        <button
                          type="button"
                          onClick={() => onToggleProjectExpand(proj.id)}
                          aria-label={
                            proj.expanded ? `Collapse ${proj.name}` : `Expand ${proj.name}`
                          }
                          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-ink-muted hover:text-ink-primary cursor-pointer"
                        >
                          {proj.expanded ? (
                            <ChevronDown className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {proj.expanded ? (
                          <FolderOpen
                            className="w-3.5 h-3.5 shrink-0 text-sky-brand-dark"
                            aria-hidden="true"
                          />
                        ) : (
                          <Folder
                            className="w-3.5 h-3.5 shrink-0 text-sky-brand-dark"
                            aria-hidden="true"
                          />
                        )}

                        {isRenaming ? (
                          <input
                            type="text"
                            autoFocus
                            value={draftProjectName}
                            onChange={(e) => setDraftProjectName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') commitProjectRename(proj)
                              if (e.key === 'Escape') setRenamingProjectId(null)
                            }}
                            onBlur={() => commitProjectRename(proj)}
                            aria-label="Rename project"
                            className="min-w-0 flex-1 rounded bg-white px-1.5 py-0.5 text-xs font-semibold text-ink-primary border border-sky-brand/40 focus:outline-none"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => onToggleProjectExpand(proj.id)}
                            className="min-w-0 flex-1 text-left text-xs font-bold text-ink-primary truncate cursor-pointer"
                          >
                            {proj.name}
                          </button>
                        )}

                        {!isRenaming && (
                          <div className="flex items-center gap-0.5 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                onNewChat(proj.id)
                                onCloseMobile()
                              }}
                              title={`New chat in ${proj.name}`}
                              aria-label={`New chat in ${proj.name}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink-muted hover:bg-white hover:text-sky-brand-dark cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRenamingProjectId(proj.id)
                                setDraftProjectName(proj.name)
                              }}
                              title="Rename project"
                              aria-label={`Rename ${proj.name}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink-muted hover:bg-white hover:text-ink-primary cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onRequestDeleteProject(proj)}
                              title="Delete project"
                              aria-label={`Delete ${proj.name}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink-muted hover:bg-white hover:text-ink-primary cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Nested Project Conversations */}
                      {proj.expanded && (
                        <div className="px-2 pb-2 space-y-1">
                          {projectConvs.length === 0 ? (
                            <button
                              type="button"
                              onClick={() => {
                                onNewChat(proj.id)
                                onCloseMobile()
                              }}
                              className="w-full rounded-lg border border-dashed border-sky-brand/25 px-2.5 py-1.5 text-left text-[11px] text-ink-muted hover:border-sky-brand/50 hover:text-sky-brand-dark transition-colors cursor-pointer"
                            >
                              + Start first chat in project
                            </button>
                          ) : (
                            projectConvs.map((conv) => (
                              <ConversationRow
                                key={conv.id}
                                conv={conv}
                                isActive={conv.id === activeConvId}
                                projects={projects}
                                onSelect={(id) => {
                                  onSelectConversation(id)
                                  onCloseMobile()
                                }}
                                onRename={onRenameConversation}
                                onMoveToProject={onMoveConversationToProject}
                                onDelete={onDeleteConversation}
                              />
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* 2. Standalone Conversations */}
          <div>
            <p className="px-2 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Standalone Chats ({standaloneConversations.length})
            </p>

            {isLoading ? (
              <p className="px-2 py-2 text-xs text-ink-muted">
                Loading conversations...
              </p>
            ) : standaloneConversations.length === 0 ? (
              <div className="rounded-xl border border-dashed border-sky-brand/20 bg-frost-white/60 px-3 py-2.5 text-xs text-ink-muted">
                No standalone chats.
              </div>
            ) : (
              <div className="space-y-1">
                {standaloneConversations.map((conv) => (
                  <ConversationRow
                    key={conv.id}
                    conv={conv}
                    isActive={conv.id === activeConvId}
                    projects={projects}
                    onSelect={(id) => {
                      onSelectConversation(id)
                      onCloseMobile()
                    }}
                    onRename={onRenameConversation}
                    onMoveToProject={onMoveConversationToProject}
                    onDelete={onDeleteConversation}
                  />
                ))}
              </div>
            )}
          </div>

          {/* 3. Uploaded Sources */}
          <div className="pt-3 border-t border-sky-brand/15">
            <div className="flex items-center justify-between px-2 mb-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Sources ({documents.filter((d) => d.active).length}/{documents.length})
              </p>
              <button
                type="button"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold text-sky-brand-dark hover:bg-sky-brand-tint disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Upload className="w-3 h-3" aria-hidden="true" />
                <span>{isUploading ? 'Uploading...' : 'Add PDF'}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Upload academic PDF"
              />
            </div>

            {isLoading ? (
              <p className="px-2 py-2 text-xs text-ink-muted">
                Loading sources...
              </p>
            ) : documents.length === 0 ? (
              <div className="rounded-xl border border-dashed border-sage-brand/45 bg-frost-white/70 px-3 py-3 text-xs text-ink-muted">
                No documents uploaded yet. Add a PDF to ground research answers.
              </div>
            ) : (
              <ul className="space-y-1.5">
                {documents.map((doc) => {
                  const scopeLabel = getDocumentScopeLabel(doc)
                  const belongsToCurrent =
                    (doc.conversationId && doc.conversationId === activeConvId) ||
                    (doc.projectId && doc.projectId === activeProjectId)

                  return (
                    <li
                      key={doc.id}
                      className={`group flex items-start gap-2 rounded-xl border px-2.5 py-2 transition-all ${
                        doc.active
                          ? 'bg-sage-brand-tint/85 border-sage-brand/45 text-ink-primary'
                          : 'bg-frost-white/60 border-sky-brand/10 text-ink-muted hover:border-sky-brand/25'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleDocument(doc.id)}
                        aria-label={`Toggle ${doc.fileName}`}
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer ${
                          doc.active
                            ? 'bg-sage-brand-dark border-sage-brand-dark text-white'
                            : 'border-ink-muted/40 bg-white'
                        }`}
                      >
                        {doc.active && <Check className="w-3 h-3" strokeWidth={2.5} />}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleDocument(doc.id)}
                        className="min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <p className="text-xs font-semibold leading-snug text-ink-primary truncate">
                          {doc.fileName || doc.title}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[10.5px] text-ink-muted truncate">
                          <FileText className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>
                            {doc.uploadedAt} · {doc.fileSize || 'PDF'}
                            {doc.pages ? ` · ${doc.pages}p` : ''}
                          </span>
                        </p>
                        <span
                          className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            belongsToCurrent
                              ? 'bg-sky-brand-soft text-sky-brand-dark'
                              : 'bg-white/80 text-ink-secondary border border-sky-brand/15'
                          }`}
                        >
                          {scopeLabel}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveDocument(doc.id)}
                        title="Remove document"
                        aria-label={`Remove ${doc.fileName}`}
                        className="opacity-70 sm:opacity-0 sm:group-hover:opacity-100 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-ink-muted hover:bg-white hover:text-ink-primary transition-all cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>

        {/* 4. Navigation Entries + Profile Footer */}
        <div className="border-t border-sky-brand/15 bg-frost-white/60 px-3 py-2.5 space-y-2">
          <div className="grid grid-cols-3 gap-1">
            <button
              type="button"
              onClick={onOpenSavedModal}
              className="flex flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1.5 text-[11px] font-medium text-ink-secondary hover:bg-white hover:text-sky-brand-dark transition-colors cursor-pointer"
            >
              <span className="relative">
                <Bookmark className="w-3.5 h-3.5" />
                {savedCount > 0 && (
                  <span className="absolute -right-2 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-sage-brand-dark px-1 text-[9px] font-bold text-white">
                    {savedCount}
                  </span>
                )}
              </span>
              <span className="truncate">Saved</span>
            </button>

            <button
              type="button"
              onClick={onOpenSettingsModal}
              className="flex flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1.5 text-[11px] font-medium text-ink-secondary hover:bg-white hover:text-sky-brand-dark transition-colors cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Settings</span>
            </button>

            <button
              type="button"
              onClick={onOpenProfileModal}
              className="flex flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1.5 text-[11px] font-medium text-ink-secondary hover:bg-white hover:text-sky-brand-dark transition-colors cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>My Profile</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-sky-brand/15">
            {user ? (
              <button
                type="button"
                onClick={onOpenProfileModal}
                className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-brand/45 font-display text-xs font-extrabold text-ink-primary">
                  {getInitials(user.name || user.email)}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink-primary truncate">
                    {user.name || user.email}
                  </p>
                  <p className="text-[11px] text-ink-muted truncate">
                    {user.role || 'Researcher'}
                  </p>
                </div>
              </button>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-xs font-semibold text-sky-brand-dark hover:text-ink-primary transition-colors"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>Sign in to save work</span>
              </Link>
            )}

            <div className="flex items-center gap-1 shrink-0">
              <Link
                to="/dashboard"
                title="Student Dashboard"
                aria-label="Student Dashboard"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-secondary hover:bg-white hover:text-sky-brand-dark transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
              </Link>
              <Link
                to="/"
                title="Homepage"
                aria-label="Homepage"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-secondary hover:bg-white hover:text-sky-brand-dark transition-colors"
              >
                <Home className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
