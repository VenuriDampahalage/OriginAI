import { useEffect, useMemo, useRef, useState } from 'react'
import { Menu, Network, PanelLeftOpen, Sparkles } from 'lucide-react'
import ollieWelcome from '../assets/ollie/ollie-welcome.png'
import ChatComposer from '../components/workspace/ChatComposer'
import ChatMessage from '../components/workspace/ChatMessage'
import ProvenanceExplorer from '../components/workspace/ProvenanceExplorer'
import WorkspaceSidebar from '../components/workspace/WorkspaceSidebar'
import { WORKSPACE_STARTER_PROMPTS } from '../data/workspaceData'
import {
  fetchConversations,
  fetchCurrentUser,
  fetchDocuments,
  sendResearchQuery,
  uploadDocument,
} from '../services/workspaceApi'

let localIdCounter = 0
function nextLocalId(prefix) {
  localIdCounter += 1
  return `${prefix}-${localIdCounter}`
}

export default function WorkspacePage() {
  const [user, setUser] = useState(null)
  const [conversations, setConversations] = useState([])
  const [activeConvId, setActiveConvId] = useState(null)
  const [documents, setDocuments] = useState([])

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadNotice, setUploadNotice] = useState('')

  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )
  const [provenanceOpen, setProvenanceOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1280 : false
  )

  const [activeGraphMessageId, setActiveGraphMessageId] = useState(null)
  const [selectedNodeId, setSelectedNodeId] = useState(null)

  const threadEndRef = useRef(null)

  useEffect(() => {
    let active = true

    async function loadWorkspaceData() {
      setIsLoading(true)
      const [currentUser, docs, convs] = await Promise.all([
        fetchCurrentUser(),
        fetchDocuments(),
        fetchConversations(),
      ])

      if (!active) return

      setUser(currentUser)
      setDocuments(docs)
      setConversations(convs)

      if (convs.length > 0) {
        const first = convs[0]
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

    loadWorkspaceData()
    return () => {
      active = false
    }
  }, [])

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConvId) || null,
    [conversations, activeConvId]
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
  }, [activeConversation?.messages?.length])

  const handleSelectConversation = (convId) => {
    setActiveConvId(convId)
    const target = conversations.find((c) => c.id === convId)
    const lastGraphMsg = (target?.messages || [])
      .filter((m) => m.role === 'assistant' && m.provenanceGraph)
      .slice(-1)[0]

    if (lastGraphMsg) {
      setActiveGraphMessageId(lastGraphMsg.id)
      const nodes = lastGraphMsg.provenanceGraph.nodes || []
      setSelectedNodeId(nodes[nodes.length - 1]?.id || null)
    } else {
      setActiveGraphMessageId(null)
      setSelectedNodeId(null)
    }
  }

  const handleNewChat = () => {
    setActiveConvId(null)
    setActiveGraphMessageId(null)
    setSelectedNodeId(null)
  }

  const handleToggleDocument = (docId) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId ? { ...doc, active: !doc.active } : doc
      )
    )
  }

  const handleUploadDocument = async (file) => {
    setIsUploading(true)
    setUploadNotice('')
    try {
      const uploaded = await uploadDocument(file)
      if (uploaded) {
        setDocuments((prev) => [{ ...uploaded, active: true }, ...prev])
      }
    } catch {
      setUploadNotice(
        `Could not upload "${file.name}" because the backend API is not connected yet.`
      )
    } finally {
      setIsUploading(false)
    }
  }

  const handleSendMessage = async (text) => {
    const userMsg = {
      id: nextLocalId('user'),
      role: 'user',
      content: text,
      timestamp: 'Just now',
    }

    let targetConvId = activeConversation?.id || null

    if (!targetConvId) {
      targetConvId = nextLocalId('conv')
      const shortTitle =
        text.length > 38 ? `${text.slice(0, 38).trim()}...` : text
      const newConv = {
        id: targetConvId,
        title: shortTitle,
        group: 'Today',
        messages: [userMsg],
      }
      setConversations((prev) => [newConv, ...prev])
      setActiveConvId(targetConvId)
    } else {
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetConvId
            ? { ...conv, messages: [...(conv.messages || []), userMsg] }
            : conv
        )
      )
    }

    setIsSubmitting(true)
    try {
      const response = await sendResearchQuery({
        conversationId: targetConvId,
        query: text,
        documentIds: activeDocuments.map((d) => d.id),
      })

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
          setProvenanceOpen(true)
        }
      }
    } catch {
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
    } finally {
      setIsSubmitting(false)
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

  return (
    <div className="h-screen w-full flex overflow-hidden bg-frost-white text-ink-primary">
      {/* Left Collapsible Sidebar */}
      <WorkspaceSidebar
        user={user}
        conversations={conversations}
        activeConvId={activeConvId}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
        documents={documents}
        onToggleDocument={handleToggleDocument}
        onUploadDocument={handleUploadDocument}
        isUploading={isUploading}
        isLoading={isLoading}
        isOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
        onCollapseDesktop={() => setSidebarOpen(false)}
      />

      {/* Center Chat Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Minimal Workspace Top Bar */}
        <header className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-white/80 backdrop-blur-md border-b border-sky-brand/15">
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
              <h1 className="font-display text-sm sm:text-base font-extrabold text-ink-primary truncate">
                {activeConversation?.title || 'New Research Session'}
              </h1>
              <p className="text-[11px] text-ink-muted truncate">
                {activeDocuments.length} active source
                {activeDocuments.length === 1 ? '' : 's'} · 3-agent verification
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

        {uploadNotice && (
          <div
            role="status"
            className="mx-4 sm:mx-6 mt-3 flex items-center justify-between gap-2 rounded-xl bg-white border border-sky-brand/30 px-3.5 py-2 text-xs text-ink-secondary shadow-xs"
          >
            <span>{uploadNotice}</span>
            <button
              type="button"
              onClick={() => setUploadNotice('')}
              className="font-semibold text-sky-brand-dark hover:text-ink-primary cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Scrollable Chat Feed or Clean Empty State */}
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
                  onInspectProvenance={handleInspectProvenance}
                  onSelectCitationNode={handleSelectCitationNode}
                />
              ))}
              <div ref={threadEndRef} />
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center mx-auto max-w-2xl text-center py-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-sage-brand/45 shadow-card mb-4">
                <img
                  src={ollieWelcome}
                  alt="Ollie the OriginAI study owl"
                  className="h-12 w-12 object-contain select-none"
                />
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sky-brand/25 px-3 py-1 text-xs font-medium text-ink-secondary">
                <Sparkles className="w-3.5 h-3.5 text-sky-brand-dark" />
                <span>Multi-Agent Research Workspace</span>
              </span>

              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-ink-primary">
                What would you like to verify today?
              </h2>
              <p className="mt-2 max-w-md text-sm text-ink-secondary">
                Upload academic PDFs and ask research questions to receive
                cited answers, claim-level verification, and an interactive
                provenance graph.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full text-left">
                {WORKSPACE_STARTER_PROMPTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSendMessage(item.prompt)}
                    className={`rounded-2xl border p-3.5 transition-all hover:-translate-y-0.5 hover:shadow-card cursor-pointer ${
                      idx === 1
                        ? 'bg-sage-brand-tint/90 border-sage-brand/40'
                        : 'bg-white border-sky-brand/25'
                    }`}
                  >
                    <p className="font-display text-xs font-extrabold text-ink-primary">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary line-clamp-3">
                      {item.prompt}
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
          isSubmitting={isSubmitting}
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
    </div>
  )
}
