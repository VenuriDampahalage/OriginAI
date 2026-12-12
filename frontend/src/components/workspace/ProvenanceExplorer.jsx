import { useEffect, useMemo, useState } from 'react'
import {
  Background,
  Controls,
  MarkerType,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { Network, PanelRightClose, X } from 'lucide-react'
import ProvenanceNode from './ProvenanceNode'

const NODE_TYPES = {
  provenance: ProvenanceNode,
}

function formatEdges(rawEdges = []) {
  return rawEdges.map((edge) => {
    const isContradict = edge.variant === 'contradict'
    const isInsufficient = edge.variant === 'insufficient'
    const stroke = isContradict
      ? '#E11D48'
      : isInsufficient
        ? '#D97706'
        : '#6D9770'

    return {
      ...edge,
      type: 'smoothstep',
      animated: !isContradict && !isInsufficient,
      labelStyle: {
        fontSize: 10,
        fontWeight: 600,
        fill: '#4C626E',
      },
      labelBgStyle: {
        fill: '#F5FAF8',
        fillOpacity: 0.92,
      },
      labelBgPadding: [4, 2],
      labelBgBorderRadius: 6,
      style: {
        stroke,
        strokeWidth: 1.75,
        strokeDasharray: isInsufficient ? '4 3' : undefined,
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        width: 15,
        height: 15,
        color: stroke,
      },
    }
  })
}

export default function ProvenanceExplorer({
  graph,
  selectedNodeId,
  onSelectNodeId,
  isOpen,
  onClose,
}) {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [flowInstance, setFlowInstance] = useState(null)

  // Sync nodes & edges whenever active provenance graph or selected node changes
  useEffect(() => {
    if (!graph) {
      setNodes([])
      setEdges([])
      return
    }

    setNodes(
      graph.nodes.map((node) => ({
        ...node,
        selected: node.id === selectedNodeId,
      }))
    )
    setEdges(formatEdges(graph.edges))
  }, [graph, selectedNodeId, setNodes, setEdges])

  // Re-fit view smoothly when graph changes or panel re-opens
  useEffect(() => {
    if (!isOpen || !flowInstance || !graph) return
    const timer = setTimeout(() => {
      flowInstance.fitView({ padding: 0.16, duration: 250 })
    }, 60)
    return () => clearTimeout(timer)
  }, [isOpen, flowInstance, graph])

  const selectedNode = useMemo(() => {
    if (!graph) return null
    return (
      graph.nodes.find((n) => n.id === selectedNodeId) ||
      graph.nodes[graph.nodes.length - 1] ||
      null
    )
  }, [graph, selectedNodeId])

  if (!isOpen) return null

  return (
    <aside
      aria-label="Provenance Explorer"
      className="fixed inset-0 z-40 lg:static lg:z-auto flex w-full lg:w-[430px] xl:w-[470px] shrink-0 flex-col bg-white/95 lg:bg-white/85 backdrop-blur-md border-l border-sky-brand/20"
    >
      {/* Top Panel Header */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-sky-brand/15">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-brand-soft text-sky-brand-dark">
            <Network className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-sm font-extrabold text-ink-primary truncate">
              Provenance Explorer
            </h2>
            <p className="text-[11px] text-ink-muted truncate">
              {graph?.title || 'Select a verified response'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          title="Collapse Provenance Explorer"
          aria-label="Collapse Provenance Explorer"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white hover:text-ink-primary transition-colors cursor-pointer"
        >
          <PanelRightClose className="hidden lg:block w-4 h-4" />
          <X className="lg:hidden w-4 h-4" />
        </button>
      </div>

      {/* Minimal Legend Strip */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-2 bg-frost-white/80 border-b border-sky-brand/15 text-[11px] text-ink-secondary">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-sky-brand" />
          Source
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full border border-sky-brand-dark bg-white" />
          Evidence
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-sage-brand-dark" />
          Claim
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-ink-primary" />
          Synthesis
        </span>
      </div>

      {/* React Flow Canvas */}
        <div className="relative flex-1 min-h-[280px] bg-white">
          {graph ? (
            <ReactFlow
              colorMode="light"
              style={{ backgroundColor: '#b8d2b9ff' }}
              nodes={nodes}
              edges={edges}
              nodeTypes={NODE_TYPES}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onInit={setFlowInstance}
              onNodeClick={(_, node) => onSelectNodeId?.(node.id)}
              fitView
              fitViewOptions={{ padding: 0.16 }}
              minZoom={0.45}
              maxZoom={1.5}
              proOptions={{ hideAttribution: true }}
            >
              <Background
                color="#80B7C9"
                bgColor="#FFFFFF"
                gap={20}
                size={1.2}
                style={{ opacity: 0.35 }}
              />
              <Controls
                showInteractive={false}
                className="!bg-white !border-sky-brand/25 !rounded-xl !shadow-xs [&_button]:!bg-white [&_button]:!text-ink-primary [&_button]:!border-sky-brand/20 [&_button:hover]:!bg-frost-white"
              />
            </ReactFlow>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-6 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-brand-soft text-sky-brand-dark mb-3">
                <Network className="w-5 h-5" />
              </div>
              <p className="font-display text-sm font-bold text-ink-primary">
                No provenance graph active
              </p>
              <p className="mt-1 max-w-xs text-xs text-ink-secondary">
                Ask a research question or click &ldquo;View Provenance&rdquo; on any response to trace claims back to sources.
              </p>
            </div>
          )}
        </div>

        {/* Selected Node Inspector */}
        {selectedNode && (
          <div className="border-t border-sky-brand/15 bg-white px-4 py-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-brand-dark">
                {selectedNode.data.badge}
              </span>
              <span className="text-[11px] text-ink-muted">
                {selectedNode.data.subtitle}
              </span>
            </div>
            <p className="mt-1 font-display text-sm font-extrabold text-ink-primary">
              {selectedNode.data.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              {selectedNode.data.detail}
            </p>
          </div>
        )}
    </aside>
  )
}
