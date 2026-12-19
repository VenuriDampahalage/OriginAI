import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FolderOpen, Info, Menu, Network, PanelLeftOpen, Sparkles, X } from 'lucide-react'
import ollieWelcome from '../assets/ollie/ollie-welcome.png'
import AgentActivityIndicator from '../components/workspace/AgentActivityIndicator'
import ChatComposer from '../components/workspace/ChatComposer'
import ChatMessage from '../components/workspace/ChatMessage'
import ProvenanceExplorer from '../components/workspace/ProvenanceExplorer'
import {
  CreateProjectModal,
  DeleteProjectModal,
  ProfileModal,
  SavedResearchModal,
  WorkspaceSettingsModal,
} from '../components/workspace/WorkspaceModals'
import WorkspaceSidebar from '../components/workspace/WorkspaceSidebar'
import { WORKSPACE_STARTER_PROMPTS } from '../data/workspaceData'
import {
  createProject,
  deleteConversation,
  deleteDocument,
  deleteProject,
  deleteSavedResearch,
  fetchConversations,
  fetchCurrentUser,
  fetchDocuments,
  fetchProjects,
  fetchSavedResearch,
  saveResearchAnswer,
  sendResearchQuery,
  updateConversation,
  updateCurrentUser,
  updateProject,
  uploadDocument,
} from '../services/workspaceApi'

let localIdCounter = 0
function nextLocalId(prefix = 'id') {
  localIdCounter += 1
  return `${prefix}-${localIdCounter}`
}

export default function WorkspacePage() {
  const location = useLocation()
  const initialQuery = location.state?.initialQuery || ''
  const [user, setUser] = useState(null)
  const [projects, setProjects] = useState([])
  const [conversations, setConversations] = useState([])
  const [documents, setDocuments] = useState([])
  const [savedAnswers, setSavedAnswers] = useState([])

  const [activeConvId, setActiveConvId] = useState(null)
  const [draftProjectId, setDraftProjectId] = useState(null)

  const [isLoading, setIsLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [agentStageIndex, setAgentStageIndex] = useState(null)
  const [statusNotice, setStatusNotice] = useState('')

  const [settings, setSettings] = useState({
    autoOpenProvenance: true,
    showAgentSteps: true,
    citationFormat: 'APA 7th',
  })

  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )
  const [provenanceOpen, setProvenanceOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1280 : false
  )

  const [activeGraphMessageId, setActiveGraphMessageId] = useState(null)
  const [selectedNodeId, setSelectedNodeId] = useState(null)

  // Modals
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false)
  const [projectToDelete, setProjectToDelete] = useState(null)
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false)
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)

  const threadEndRef = useRef(null)
  const stageTimersRef = useRef([])

  const clearStageTimers = () => {
    stageTimersRef.current.forEach((id) => clearTimeout(id))
    stageTimersRef.current = []
  }

  useEffect(() => {
    let active = true

    async function loadWorkspace() {
      setIsLoading(true)
      const [currentUser, loadedProjects, loadedConvs, loadedDocs, loadedSaved] =
        await Promise.all([
          fetchCurrentUser(),
          fetchProjects(),
          fetchConversations(),
          fetchDocuments(),
          fetchSavedResearch(),
        ])

      if (!active) return

      setUser(currentUser)
      setProjects(loadedProjects.map((p) => ({ expanded: true, ...p })))
      setConversations(loadedConvs)
      setDocuments(loadedDocs)
      setSavedAnswers(loadedSaved)

      if (loadedConvs.length > 0) {
        const first = loadedConvs[0]
        setActiveConvId(first.id)
        const lastGraphMsg = (first.messages || [])
          .filter((m) => m.role === 'assistant' && m.provenanceGraph)
          .slice(-1)[0]
        if (lastGraphMsg) {
          setActiveGraphMessageId(lastGraphMsg.id)
          const nodes = lastGraphMsg.provenanceGraph.nodes || []
          setSelectedNodeId(nodes[nodes.length - 1]?.id || null)
        }
      }

      setIsLoading(false)
    }

    loadWorkspace()
    return () => {
      active = false
      clearStageTimers()
    }
  }, [])

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConvId) || null,
    [conversations, activeConvId]
  )

  const activeProjectId = activeConversation
    ? activeConversation.projectId ?? activeConversation.project_id ?? null
    : draftProjectId

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) || null,
    [projects, activeProjectId]
  )

  const activeDocuments = useMemo(
    () => documents.filter((d) => d.active),
    [documents]
  )

  const activeProvenanceMessage = useMemo(() => {
    if (!activeConversation) return null
    const messages = activeConversation.messages || []
    const explicit = messages.find(
      (m) => m.id === activeGraphMessageId && m.provenanceGraph
    )
    if (explicit) return explicit

    const assistantMsgs = messages.filter(
      (m) => m.role === 'assistant' && m.provenanceGraph
    )
    return assistantMsgs[assistantMsgs.length - 1] || null
  }, [activeConversation, activeGraphMessageId])

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeConversation?.messages?.length, agentStageIndex])

  const selectGraphForConversation = (conv, preferredMessageId = null) => {
    const msgs = conv?.messages || []
    const targetMsg = preferredMessageId
      ? msgs.find((m) => m.id === preferredMessageId && m.provenanceGraph)
      : msgs.filter((m) => m.role === 'assistant' && m.provenanceGraph).slice(-1)[0]

    if (targetMsg) {
      setActiveGraphMessageId(targetMsg.id)
      const nodes = targetMsg.provenanceGraph.nodes || []
      setSelectedNodeId(nodes[nodes.length - 1]?.id || null)
    } else {
      setActiveGraphMessageId(null)
      setSelectedNodeId(null)
    }
  }

  const handleSelectConversation = (convId, preferredMessageId = null) => {
    clearStageTimers()
    setAgentStageIndex(null)
    setActiveConvId(convId)
    setDraftProjectId(null)
    const target = conversations.find((c) => c.id === convId)
    selectGraphForConversation(target, preferredMessageId)
  }

  const handleNewChat = (projectId = null) => {
    clearStageTimers()
    setAgentStageIndex(null)
    setActiveConvId(null)
    setDraftProjectId(projectId)
    setActiveGraphMessageId(null)
    setSelectedNodeId(null)
  }

  // Project actions (API-backed)
  const handleCreateProject = async ({ name, description }) => {
    setStatusNotice('')
    try {
      const created = await createProject({ name, description })
      if (created) {
        setProjects((prev) => [{ expanded: true, ...created }, ...prev])
        setActiveConvId(null)
        setDraftProjectId(created.id)
        setActiveGraphMessageId(null)
        setSelectedNodeId(null)
      }
    } catch {
      setStatusNotice(
        `Could not create project "${name}" — OriginAI backend API is not connected yet.`
      )
    }
  }

  const handleToggleProjectExpand = (projId) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projId ? { ...p, expanded: !p.expanded } : p))
    )
  }

  const handleRenameProject = async (projId, nextName) => {
    setStatusNotice('')
    try {
      const updated = await updateProject(projId, { name: nextName })
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projId ? { ...p, ...(updated || { name: nextName }) } : p
        )
      )
    } catch {
      setStatusNotice(
        'Could not rename project — OriginAI backend API is not connected yet.'
      )
    }
  }

  const handleConfirmDeleteProject = async (projId) => {
    setStatusNotice('')
    try {
      await deleteProject(projId)
      setProjects((prev) => prev.filter((p) => p.id !== projId))
      setConversations((prev) =>
        prev.map((c) => (c.projectId === projId ? { ...c, projectId: null } : c))
      )
      setDocuments((prev) =>
        prev.map((d) => (d.projectId === projId ? { ...d, projectId: null } : d))
      )
      if (draftProjectId === projId) {
        setDraftProjectId(null)
      }
    } catch {
      setStatusNotice(
        'Could not delete project — OriginAI backend API is not connected yet.'
      )
    } finally {
      setProjectToDelete(null)
    }
  }

  // Conversation actions (API-backed)
  const handleRenameConversation = async (convId, nextTitle) => {
    setStatusNotice('')
    try {
      const updated = await updateConversation(convId, { title: nextTitle })
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId ? { ...c, ...(updated || { title: nextTitle }) } : c
        )
      )
    } catch {
      setStatusNotice(
        'Could not rename conversation — OriginAI backend API is not connected yet.'
      )
    }
  }

  const handleMoveConversationToProject = async (convId, targetProjectId) => {
    setStatusNotice('')
    try {
      const updated = await updateConversation(convId, {
        project_id: targetProjectId,
      })
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? { ...c, ...(updated || {}), projectId: targetProjectId }
            : c
        )
      )
      if (targetProjectId) {
        setProjects((prev) =>
          prev.map((p) =>
            p.id === targetProjectId ? { ...p, expanded: true } : p
          )
        )
      }
    } catch {
      setStatusNotice(
        'Could not move conversation — OriginAI backend API is not connected yet.'
      )
    }
  }

  const handleDeleteConversation = async (convId) => {
    setStatusNotice('')
    try {
      await deleteConversation(convId)
      const remaining = conversations.filter((c) => c.id !== convId)
      setConversations(remaining)
      if (activeConvId === convId) {
        if (remaining.length > 0) {
          setActiveConvId(remaining[0].id)
          selectGraphForConversation(remaining[0])
        } else {
          setActiveConvId(null)
          setActiveGraphMessageId(null)
          setSelectedNodeId(null)
        }
      }
    } catch {
      setStatusNotice(
        'Could not delete conversation — OriginAI backend API is not connected yet.'
      )
    }
  }

  // Document actions (API-backed)
  const handleToggleDocument = (docId) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId ? { ...doc, active: !doc.active } : doc
      )
    )
  }

  const handleUploadDocument = async (file) => {
    setIsUploading(true)
    setStatusNotice('')
    try {
      const uploaded = await uploadDocument(file, {
        projectId: activeProjectId || null,
        conversationId: activeConvId || null,
      })
      if (uploaded) {
        setDocuments((prev) => [{ ...uploaded, active: true }, ...prev])
      }
    } catch {
      setStatusNotice(
        `Could not upload "${file.name}" — OriginAI backend API is not connected yet.`
      )
    } finally {
      setIsUploading(false)
    }
  }

  const handleRemoveDocument = async (docId) => {
    setStatusNotice('')
    try {
      await deleteDocument(docId)
      setDocuments((prev) => prev.filter((d) => d.id !== docId))
    } catch {
      setStatusNotice(
        'Could not remove document — OriginAI backend API is not connected yet.'
      )
    }
  }

  // Saved answer actions (API-backed)
  const handleToggleSaveAnswer = async (message) => {
    setStatusNotice('')
    const existing = savedAnswers.find((s) => s.messageId === message.id)

    if (existing) {
      try {
        await deleteSavedResearch(existing.id)
        setSavedAnswers((prev) => prev.filter((s) => s.id !== existing.id))
      } catch {
        setStatusNotice(
          'Could not remove saved answer — OriginAI backend API is not connected yet.'
        )
      }
      return
    }

    try {
      const summary =
        message.paragraphs?.map((p) => p.text).join(' ') ||
        message.content ||
        ''
      const saved = await saveResearchAnswer({
        message_id: message.id,
        conversation_id: activeConversation?.id || null,
        title: activeConversation?.title || 'Saved Research Answer',
        summary,
        project_name: activeProject?.name || null,
      })
      if (saved) {
        setSavedAnswers((prev) => [saved, ...prev])
      }
    } catch {
      setStatusNotice(
        'Could not save answer — OriginAI backend API is not connected yet.'
      )
    }
  }

  const handleRemoveSavedItem = async (savedId) => {
    setStatusNotice('')
    try {
      await deleteSavedResearch(savedId)
      setSavedAnswers((prev) => prev.filter((s) => s.id !== savedId))
    } catch {
      setStatusNotice(
        'Could not remove saved item — OriginAI backend API is not connected yet.'
      )
    }
  }

  // Profile update (API-backed)
  const handleSaveProfile = async (nextProfile) => {
    setStatusNotice('')
    try {
      const updated = await updateCurrentUser(nextProfile)
      setUser(updated || nextProfile)
    } catch {
      setStatusNotice(
        'Could not update profile — OriginAI backend API is not connected yet.'
      )
    }
  }

  // Send query (API-backed; shows agent stage indicators while awaiting response)
  const handleSendMessage = async (text) => {
    if (agentStageIndex !== null) return

    const userMsg = {
      id: nextLocalId('user'),
      role: 'user',
      content: text,
      timestamp: 'Just now',
    }

    let targetConvId = activeConversation?.id || null
    const targetProjId = activeConversation
      ? activeConversation.projectId ?? null
      : draftProjectId

    if (!targetConvId) {
      targetConvId = nextLocalId('conv')
      const shortTitle =
        text.length > 38 ? `${text.slice(0, 38).trim()}...` : text
      const newConv = {
        id: targetConvId,
        title: shortTitle,
        projectId: targetProjId || null,
        messages: [userMsg],
      }
      setConversations((prev) => [newConv, ...prev])
      setActiveConvId(targetConvId)
      setDraftProjectId(null)
    } else {
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetConvId
            ? { ...conv, messages: [...(conv.messages || []), userMsg] }
            : conv
        )
      )
    }

    if (settings.showAgentSteps) {
      setAgentStageIndex(0)
      const t1 = setTimeout(() => setAgentStageIndex(1), 450)
      const t2 = setTimeout(() => setAgentStageIndex(2), 950)
      stageTimersRef.current.push(t1, t2)
    }

    try {
      const response = await sendResearchQuery({
        conversationId: targetConvId,
        projectId: targetProjId,
        query: text,
        documentIds: activeDocuments.map((d) => d.id),
      })

      clearStageTimers()
      setAgentStageIndex(null)

      const assistantMsg = response?.message || response
      if (assistantMsg) {
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === targetConvId
              ? {
                  ...conv,
                  id: response?.conversation_id || conv.id,
                  messages: [...(conv.messages || []), assistantMsg],
                }
              : conv
          )
        )
        if (response?.conversation_id) {
          setActiveConvId(response.conversation_id)
        }
        if (assistantMsg.provenanceGraph) {
          setActiveGraphMessageId(assistantMsg.id)
          const nodes = assistantMsg.provenanceGraph.nodes || []
          setSelectedNodeId(nodes[nodes.length - 1]?.id || null)
          if (settings.autoOpenProvenance) {
            setProvenanceOpen(true)
          }
        }
      }
    } catch {
      clearStageTimers()
      setAgentStageIndex(null)

      const unavailableMsg = {
        id: nextLocalId('status'),
        role: 'assistant',
        status: 'unavailable',
        content:
          'No response available yet — the OriginAI backend service is not connected. Once the multi-agent API is running, answers, citations, and provenance graphs will appear here.',
      }
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetConvId
            ? { ...conv, messages: [...(conv.messages || []), unavailableMsg] }
            : conv
        )
      )
    }
  }

  const handleInspectProvenance = (message) => {
    setActiveGraphMessageId(message.id)
    const nodes = message.provenanceGraph?.nodes || []
    setSelectedNodeId(nodes[nodes.length - 1]?.id || null)
    setProvenanceOpen(true)
  }

  const handleSelectCitationNode = (message, nodeId) => {
    setActiveGraphMessageId(message.id)
    setSelectedNodeId(nodeId)
    setProvenanceOpen(true)
  }

  const deleteProjConvCount = projectToDelete
    ? conversations.filter((c) => c.projectId === projectToDelete.id).length
    : 0

  return (
    <div className="h-screen w-full flex overflow-hidden bg-frost-white text-ink-primary">
      {/* Left Collapsible Sidebar */}
      <WorkspaceSidebar
        user={user}
        projects={projects}
        conversations={conversations}
        activeConvId={activeConvId}
        activeProjectId={activeProjectId}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
        onOpenCreateProject={() => setIsCreateProjectOpen(true)}
        onToggleProjectExpand={handleToggleProjectExpand}
        onRenameProject={handleRenameProject}
        onRequestDeleteProject={setProjectToDelete}
        onRenameConversation={handleRenameConversation}
        onMoveConversationToProject={handleMoveConversationToProject}
        onDeleteConversation={handleDeleteConversation}
        documents={documents}
        onToggleDocument={handleToggleDocument}
        onUploadDocument={handleUploadDocument}
        onRemoveDocument={handleRemoveDocument}
        isLoading={isLoading}
        isUploading={isUploading}
        savedCount={savedAnswers.length}
        onOpenSavedModal={() => setIsSavedModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        isOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
        onCollapseDesktop={() => setSidebarOpen(false)}
      />

      {/* Center Research Chat Panel */}
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        {/* Workspace Header */}
        <header className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-white/88 backdrop-blur-md border-b border-sky-brand/15">
          <div className="flex items-center gap-2.5 min-w-0">
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                title="Open sidebar"
                aria-label="Open sidebar"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-brand/20 bg-white text-ink-secondary hover:text-ink-primary hover:border-sky-brand/45 transition-colors cursor-pointer"
              >
                <PanelLeftOpen className="hidden lg:block w-4 h-4" />
                <Menu className="lg:hidden w-4 h-4" />
              </button>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-sm sm:text-base font-extrabold text-ink-primary truncate">
                  {activeConversation?.title || 'New Research Session'}
                </h1>

                {activeProject && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-sage-brand-tint border border-sage-brand/50 px-2.5 py-0.5 text-[11px] font-semibold text-ink-primary shrink-0">
                    <FolderOpen
                      className="w-3 h-3 text-sage-brand-dark"
                      aria-hidden="true"
                    />
                    <span className="truncate max-w-[160px]">
                      {activeProject.name}
                    </span>
                  </span>
                )}
              </div>

              <p className="text-[11px] text-ink-muted truncate">
                {activeDocuments.length} active source
                {activeDocuments.length === 1 ? '' : 's'} · 3-agent verification ·{' '}
                {settings.citationFormat}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setProvenanceOpen((prev) => !prev)}
            aria-expanded={provenanceOpen}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all shrink-0 cursor-pointer ${
              provenanceOpen
                ? 'bg-sky-brand-dark border-sky-brand-dark text-white shadow-xs'
                : 'bg-white border-sky-brand/30 text-ink-primary hover:bg-sky-brand-tint hover:border-sky-brand'
            }`}
          >
            <Network className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">
              {provenanceOpen ? 'Hide Provenance' : 'Provenance Explorer'}
            </span>
            <span className="sm:hidden">Graph</span>
          </button>
        </header>

        {/* Non-breaking API status notice */}
        {statusNotice && (
          <div
            role="status"
            className="mx-4 sm:mx-6 mt-3 flex items-center justify-between gap-2 rounded-xl bg-white border border-sky-brand/30 px-3.5 py-2 text-xs text-ink-secondary shadow-xs"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Info className="w-4 h-4 text-sky-brand-dark shrink-0" />
              <span className="truncate">{statusNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusNotice('')}
              aria-label="Dismiss notice"
              className="shrink-0 rounded-md p-0.5 text-ink-muted hover:bg-frost-white hover:text-ink-primary cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Independent Scrolling Chat Area */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
          {activeConversation && activeConversation.messages?.length > 0 ? (
            <div className="mx-auto max-w-3xl space-y-6">
              {activeConversation.messages.map((msg) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  isGraphActive={
                    provenanceOpen && activeProvenanceMessage?.id === msg.id
                  }
                  isSaved={savedAnswers.some((s) => s.messageId === msg.id)}
                  onInspectProvenance={handleInspectProvenance}
                  onSelectCitationNode={handleSelectCitationNode}
                  onToggleSaveAnswer={handleToggleSaveAnswer}
                />
              ))}

              {agentStageIndex !== null && (
                <AgentActivityIndicator activeStageIndex={agentStageIndex} />
              )}

              <div ref={threadEndRef} />
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center mx-auto max-w-2xl text-center py-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-sage-brand/45 shadow-card mb-4">
                <img
                  src={ollieWelcome}
                  alt="Ollie the OriginAI study owl"
                  className="h-12 w-12 object-contain select-none"
                />
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sky-brand/25 px-3 py-1 text-xs font-medium text-ink-secondary">
                <Sparkles className="w-3.5 h-3.5 text-sky-brand-dark" />
                <span>
                  {activeProject
                    ? `Project: ${activeProject.name}`
                    : 'Multi-Agent Research Workspace'}
                </span>
              </span>

              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-ink-primary">
                What would you like to verify today?
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
                Upload academic PDFs and ask questions to receive cited answers,
                claim-level verification, and an interactive provenance graph.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full text-left">
                {WORKSPACE_STARTER_PROMPTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSendMessage(item.prompt)}
                    className={`rounded-2xl border p-4 transition-all hover:-translate-y-0.5 hover:shadow-card cursor-pointer ${
                      idx === 1
                        ? 'bg-sage-brand-tint/90 border-sage-brand/45'
                        : 'bg-white border-sky-brand/25'
                    }`}
                  >
                    <p className="font-display text-[13px] font-extrabold text-ink-primary">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* Bottom Composer */}
        <ChatComposer
          activeSourceCount={activeDocuments.length}
          projectName={activeProject?.name || null}
          initialText={initialQuery}
          isSubmitting={agentStageIndex !== null}
          onSend={handleSendMessage}
          onAttachFile={handleUploadDocument}
        />
      </div>

      {/* Collapsible Right Provenance Explorer */}
      <ProvenanceExplorer
        graph={activeProvenanceMessage?.provenanceGraph || null}
        selectedNodeId={selectedNodeId}
        onSelectNodeId={setSelectedNodeId}
        isOpen={provenanceOpen}
        onClose={() => setProvenanceOpen(false)}
      />

      {/* Workspace Modals */}
      <CreateProjectModal
        isOpen={isCreateProjectOpen}
        onClose={() => setIsCreateProjectOpen(false)}
        onCreate={handleCreateProject}
      />

      <DeleteProjectModal
        project={projectToDelete}
        conversationCount={deleteProjConvCount}
        onClose={() => setProjectToDelete(null)}
        onConfirm={handleConfirmDeleteProject}
      />

      <SavedResearchModal
        isOpen={isSavedModalOpen}
        savedItems={savedAnswers}
        onClose={() => setIsSavedModalOpen(false)}
        onRemove={handleRemoveSavedItem}
        onOpenMessage={(convId, msgId) =>
          handleSelectConversation(convId, msgId)
        }
      />

      {isSettingsModalOpen && (
        <WorkspaceSettingsModal
          isOpen={isSettingsModalOpen}
          settings={settings}
          onSave={setSettings}
          onClose={() => setIsSettingsModalOpen(false)}
        />
      )}

      {isProfileModalOpen && (
        <ProfileModal
          isOpen={isProfileModalOpen}
          user={user}
          onSave={handleSaveProfile}
          onClose={() => setIsProfileModalOpen(false)}
        />
      )}
    </div>
  )
}
