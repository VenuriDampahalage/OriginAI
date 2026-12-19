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
import {
  BookOpen,
  Maximize2,
  Network,
  PanelRightClose,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react'
import ollieSleepy from '../../assets/ollie/ollie-sleepy.png'
import ProvenanceNode from './ProvenanceNode'

const NODE_TYPES = {
  provenance: ProvenanceNode,
}

function formatEdges(rawEdges = []) {
  return rawEdges.map((edge) => {
    const isContradict = edge.variant === 'contradict'
    const isInsufficient = edge.variant === 'insufficient'
    const stroke = isContradict
      ? '#5B4B3B'
      : isInsufficient
        ? '#80B7C9'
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
        fill: '#FFFFFF',
        fillOpacity: 0.94,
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

  const handleFitView = () => {
    flowInstance?.fitView({ padding: 0.16, duration: 250 })
  }

  const handleResetLayout = () => {
    if (!graph) return
    setNodes(
      graph.nodes.map((node) => ({
        ...node,
        selected: node.id === selectedNodeId,
      }))
    )
    setTimeout(() => {
      flowInstance?.fitView({ padding: 0.16, duration: 250 })
    }, 40)
  }

  if (!isOpen) return null

  return (
    <aside
      aria-label="Provenance Explorer"
      className="fixed inset-0 z-40 lg:static lg:z-auto flex w-full lg:w-[420px] xl:w-[465px] shrink-0 flex-col bg-white border-l border-sky-brand/20"
    >
      {/* Top Panel Header */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-sky-brand/15 bg-white">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-brand-soft text-sky-brand-dark">
            <Network className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-sm font-extrabold text-ink-primary truncate">
              Provenance Explorer
            </h2>
            <p className="text-[11px] text-ink-muted truncate">
              {graph?.title || 'Visual claim-to-source lineage'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {graph && (
            <>
              <button
                type="button"
                onClick={handleFitView}
                title="Fit graph to screen"
                aria-label="Fit graph to screen"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white hover:text-sky-brand-dark transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleResetLayout}
                title="Reset node positions"
                aria-label="Reset node positions"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white hover:text-sky-brand-dark transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            title="Collapse Provenance Explorer"
            aria-label="Collapse Provenance Explorer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white hover:text-ink-primary transition-colors cursor-pointer"
          >
            <PanelRightClose className="hidden lg:block w-4 h-4" />
            <X className="lg:hidden w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Distinct Node Type Legend */}
      <div className="flex flex-wrap items-center gap-3 px-4 py-2 bg-frost-white/90 border-b border-sky-brand/15 text-[11px] text-ink-secondary">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-sky-brand" />
          Source
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-dashed border-sky-brand-dark bg-white" />
          Evidence
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-sage-brand-dark" />
          Claim
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-primary" />
          Synthesis
        </span>
      </div>

      {/* White React Flow Canvas */}
      <div className="relative flex-1 min-h-[260px] bg-white">
        {graph ? (
          <ReactFlow
            colorMode="light"
            style={{ backgroundColor: '#FFFFFF' }}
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
            maxZoom={1.6}
            proOptions={{ hideAttribution: true }}
          >
            <Background
              color="#80B7C9"
              bgColor="#FFFFFF"
              gap={20}
              size={1.2}
              style={{ opacity: 0.3 }}
            />
            <Controls
              showInteractive={false}
              className="!bg-white !border-sky-brand/25 !rounded-xl !shadow-xs [&_button]:!bg-white [&_button]:!text-ink-primary [&_button]:!border-sky-brand/20 [&_button:hover]:!bg-frost-white"
            />
          </ReactFlow>
        ) : (
          <div className="h-full flex flex-col items-center justify-center p-6 text-center bg-white">
            <img
              src={ollieSleepy}
              alt="Ollie resting peacefully"
              className="h-20 w-auto object-contain mb-3 select-none"
            />
            <p className="font-display text-sm font-extrabold text-ink-primary">
              No provenance graph active
            </p>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-ink-secondary">
              Send a research question or select &ldquo;View Provenance&rdquo; on
              an assistant answer to explore how sources support each claim.
            </p>
          </div>
        )}
      </div>

      {/* Node Detail Inspector (Independent scroll if detail is long) */}
      {selectedNode && (
        <div className="max-h-[210px] overflow-y-auto border-t border-sky-brand/15 bg-frost-white/60 px-4 py-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-brand-dark">
              {selectedNode.data.badge}
            </span>
            {selectedNode.data.verificationStatus && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white border border-sage-brand/55 px-2.5 py-0.5 text-[10.5px] font-semibold text-ink-primary">
                <ShieldCheck className="w-3 h-3 text-sage-brand-dark" />
                <span>{selectedNode.data.verificationStatus}</span>
              </span>
            )}
          </div>

          <p className="font-display text-sm font-extrabold text-ink-primary">
            {selectedNode.data.title}
          </p>

          {selectedNode.data.sourceDoc && (
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-ink-secondary">
              <BookOpen className="w-3.5 h-3.5 text-sky-brand-dark shrink-0" />
              <span className="truncate">{selectedNode.data.sourceDoc}</span>
            </p>
          )}

          {selectedNode.data.passage && (
            <blockquote className="rounded-xl bg-white border border-sky-brand/20 px-3 py-2 text-xs italic leading-relaxed text-ink-primary">
              {selectedNode.data.passage}
            </blockquote>
          )}

          {selectedNode.data.detail && (
            <p className="text-xs leading-relaxed text-ink-secondary">
              {selectedNode.data.detail}
            </p>
          )}
        </div>
      )}
    </aside>
  )
}
