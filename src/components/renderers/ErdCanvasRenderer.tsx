'use client';

import React, { useMemo, useCallback, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  Node,
  Edge,
  Position,
  Handle,
  Connection,
  ConnectionMode,
  EdgeLabelRenderer,
  BaseEdge,
  getSmoothStepPath,
  EdgeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { KeyRound, Link2, Database, Trash2 } from 'lucide-react';

interface ParsedColumn {
  name: string;
  type: string;
  isPk: boolean;
  isFk: boolean;
}

interface ParsedTable {
  name: string;
  columns: ParsedColumn[];
}

function TableNode({ data }: { data: { label: string; columns: ParsedColumn[] } }) {
  return (
    <div className="bg-white rounded-xl border border-zinc-200 shadow-sm min-w-[235px] text-xs font-mono overflow-hidden">
      <div className="bg-indigo-600 text-white px-3 py-2 font-semibold flex items-center gap-2">
        <Database className="w-3.5 h-3.5" />
        <span>{data.label}</span>
      </div>
      <div className="divide-y divide-zinc-100">
        {data.columns.map((col, idx) => (
          <div
            key={idx}
            className="px-3.5 py-2 flex items-center justify-between gap-4 relative bg-white hover:bg-indigo-50/40 group"
          >
            <Handle
              type="target"
              position={Position.Left}
              id={`${data.label}-${col.name}-target`}
              title={`Sambungkan ke ${data.label}.${col.name}`}
              className="!bg-blue-600 !w-2.5 !h-2.5 !border-2 !border-white hover:!scale-125 transition-transform !cursor-crosshair"
            />
            <div className="flex items-center gap-1.5">
              {col.isPk && <KeyRound className="w-3 h-3 text-amber-500" />}
              {col.isFk && <Link2 className="w-3 h-3 text-blue-600" />}
              <span className={col.isPk ? 'text-zinc-950 font-semibold' : 'text-zinc-700'}>
                {col.name}
              </span>
            </div>
            <span className="text-zinc-400 text-[11px]">{col.type}</span>
            <Handle
              type="source"
              position={Position.Right}
              id={`${data.label}-${col.name}-source`}
              title={`Tarik relasi dari ${data.label}.${col.name}`}
              className="!bg-emerald-500 !w-2.5 !h-2.5 !border-2 !border-white hover:!scale-125 transition-transform !cursor-crosshair"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function CleanRelationEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  markerEnd,
  data,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const isActive = Boolean(data?.isActive);
  const onRemove = typeof data?.onRemove === 'function' ? (data.onRemove as () => void) : null;

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        interactionWidth={28}
        style={{
          stroke: isActive ? '#E11D48' : '#2563EB',
          strokeWidth: isActive ? 3 : 2,
          cursor: 'pointer',
        }}
      />
      {isActive && onRemove && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
              zIndex: 30,
            }}
            className="nodrag nopan"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              title="Hapus relasi"
              aria-label="Hapus relasi"
              className="w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-500 text-white shadow-md inline-flex items-center justify-center transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

const nodeTypes = { tableNode: TableNode };
const edgeTypes = { relationEdge: CleanRelationEdge };

function extractColName(handleId: string | null | undefined, tableName: string): string {
  if (!handleId) return 'id';
  const prefix = tableName + '-';
  let rest = handleId.startsWith(prefix) ? handleId.slice(prefix.length) : handleId;
  rest = rest.replace(/-(source|target)$/, '');
  return rest || 'id';
}

export default function ErdCanvasRenderer({
  dbmlCode,
  onDbmlChange,
}: {
  dbmlCode: string;
  onDbmlChange?: (nextDbml: string) => void;
}) {
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);

  const removeRelationByParams = useCallback(
    (srcTable: string, srcCol: string, tgtTable: string, tgtCol: string) => {
      if (!onDbmlChange) return;
      const standaloneRegex = new RegExp(
        `^\\s*Ref:\\s*${srcTable}\\.${srcCol}\\s*[><-]+\\s*${tgtTable}\\.${tgtCol}\\s*$`,
        'gm'
      );
      let next = dbmlCode.replace(standaloneRegex, '');

      const tableBlockRegex = new RegExp(`(Table\\s+${srcTable}\\s*\\{[\\s\\S]*?\\})`, 'g');
      next = next.replace(tableBlockRegex, (block) => {
        const inlineRefRegex = new RegExp(
          `(^\\s*${srcCol}\\b[^\\n]*?)\\s*\\[ref:\\s*[><-]+\\s*${tgtTable}\\.${tgtCol}\\]`,
          'gm'
        );
        return block.replace(inlineRefRegex, '$1');
      });

      next = next.replace(/\n{3,}/g, '\n\n').trimEnd();
      setSelectedEdgeId(null);
      onDbmlChange(next);
    },
    [dbmlCode, onDbmlChange]
  );

  const { nodes, edges } = useMemo(() => {
    const tables: ParsedTable[] = [];
    const parsedEdges: Edge[] = [];

    const tableRegex = /Table\s+(\w+)\s*\{([\s\S]*?)\}/g;
    let match;
    while ((match = tableRegex.exec(dbmlCode)) !== null) {
      const tableName = match[1];
      const body = match[2];
      const lines = body
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith('//'));

      const columns: ParsedColumn[] = lines.map((line) => {
        const parts = line.split(/\s+/);
        const colName = parts[0];
        const colType = parts[1] || 'varchar';
        const isPk = line.includes('[pk]') || line.includes('primary key');
        const isFk = line.includes('ref:') || colName.endsWith('_id');
        return { name: colName, type: colType, isPk, isFk };
      });

      tables.push({ name: tableName, columns });
    }

    const refRegex = /Ref:\s*(\w+)\.(\w+)\s*[><-]+\s*(\w+)\.(\w+)/g;
    let refMatch;
    let edgeIdx = 0;
    while ((refMatch = refRegex.exec(dbmlCode)) !== null) {
      const [, srcTable, srcCol, tgtTable, tgtCol] = refMatch;
      const edgeId = `edge_${edgeIdx++}_${srcTable}_${srcCol}_${tgtTable}_${tgtCol}`;
      parsedEdges.push({
        id: edgeId,
        type: 'relationEdge',
        source: srcTable,
        target: tgtTable,
        sourceHandle: `${srcTable}-${srcCol}-source`,
        targetHandle: `${tgtTable}-${tgtCol}-target`,
        animated: true,
        interactionWidth: 28,
        data: {
          isActive: selectedEdgeId === edgeId,
          srcTable,
          srcCol,
          tgtTable,
          tgtCol,
          onRemove: () => removeRelationByParams(srcTable, srcCol, tgtTable, tgtCol),
        },
      });
    }

    const generatedNodes: Node[] = tables.map((tbl, idx) => ({
      id: tbl.name,
      type: 'tableNode',
      position: { x: (idx % 2) * 330 + 30, y: Math.floor(idx / 2) * 235 + 25 },
      data: { label: tbl.name, columns: tbl.columns },
    }));

    return { nodes: generatedNodes, edges: parsedEdges };
  }, [dbmlCode, selectedEdgeId, removeRelationByParams]);

  const handleConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target || !onDbmlChange) return;
      const srcCol = extractColName(connection.sourceHandle, connection.source);
      const tgtCol = extractColName(connection.targetHandle, connection.target);
      const newRef = `Ref: ${connection.source}.${srcCol} > ${connection.target}.${tgtCol}`;
      if (!dbmlCode.includes(newRef)) {
        onDbmlChange(`${dbmlCode.trimEnd()}\n${newRef}`);
      }
    },
    [dbmlCode, onDbmlChange]
  );

  const handleEdgesDelete = useCallback(
    (deletedEdges: Edge[]) => {
      for (const edge of deletedEdges) {
        const d = edge.data as Record<string, string> | undefined;
        if (d?.srcTable && d?.srcCol && d?.tgtTable && d?.tgtCol) {
          removeRelationByParams(d.srcTable, d.srcCol, d.tgtTable, d.tgtCol);
        }
      }
    },
    [removeRelationByParams]
  );

  return (
    <div className="h-full w-full min-h-[380px] bg-[#F8FAFC] relative">
      <div className="absolute top-2.5 right-2.5 z-10 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur border border-zinc-200 text-[11px] text-zinc-500 shadow-2xs pointer-events-none">
        Tarik titik hijau ke titik biru untuk menyambung ? Klik garis untuk hapus
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        connectionMode={ConnectionMode.Loose}
        onConnect={handleConnect}
        onEdgeClick={(_, edge) => setSelectedEdgeId((prev) => (prev === edge.id ? null : edge.id))}
        onPaneClick={() => setSelectedEdgeId(null)}
        onEdgesDelete={handleEdgesDelete}
        fitView
      >
        <Background color="#CBD5E1" gap={18} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
