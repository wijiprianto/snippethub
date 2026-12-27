'use client';

import { useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  Node,
  Edge,
  Position,
  Handle,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { KeyRound, Link2, Database } from 'lucide-react';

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
    <div className="bg-[#121215] border-2 border-white shadow-[4px_4px_0px_0px_#C084FC] min-w-[225px] text-xs font-mono">
      <div className="bg-[#C084FC] text-black px-3 py-2 border-b-2 border-white font-black uppercase flex items-center gap-2">
        <Database className="w-3.5 h-3.5 stroke-[2.5]" />
        <span>{data.label}</span>
      </div>
      <div className="divide-y divide-zinc-800">
        {data.columns.map((col, idx) => (
          <div
            key={idx}
            className="px-3 py-1.5 flex items-center justify-between gap-4 relative"
          >
            <Handle
              type="target"
              position={Position.Left}
              id={`${data.label}-${col.name}-target`}
              className="!bg-[#22D3EE] !w-2 !h-2 !rounded-none"
            />
            <div className="flex items-center gap-1.5">
              {col.isPk && <KeyRound className="w-3 h-3 text-[#FACC15]" />}
              {col.isFk && <Link2 className="w-3 h-3 text-[#22D3EE]" />}
              <span className={col.isPk ? 'text-[#FACC15] font-bold' : 'text-white'}>
                {col.name}
              </span>
            </div>
            <span className="text-zinc-500 text-[11px]">{col.type}</span>
            <Handle
              type="source"
              position={Position.Right}
              id={`${data.label}-${col.name}-source`}
              className="!bg-[#A3E635] !w-2 !h-2 !rounded-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const nodeTypes = { tableNode: TableNode };

export default function ErdCanvasRenderer({ dbmlCode }: { dbmlCode: string }) {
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
      parsedEdges.push({
        id: `edge_${edgeIdx++}`,
        source: srcTable,
        target: tgtTable,
        sourceHandle: `${srcTable}-${srcCol}-source`,
        targetHandle: `${tgtTable}-${tgtCol}-target`,
        animated: true,
        style: { stroke: '#A3E635', strokeWidth: 2 },
        label: `${srcCol} → ${tgtCol}`,
        labelStyle: { fill: '#FACC15', fontSize: 10, fontFamily: 'monospace', fontWeight: 700 },
        labelBgStyle: { fill: '#09090B', stroke: '#ffffff', strokeWidth: 1 },
      });
    }

    const generatedNodes: Node[] = tables.map((tbl, idx) => ({
      id: tbl.name,
      type: 'tableNode',
      position: { x: (idx % 2) * 320 + 30, y: Math.floor(idx / 2) * 230 + 25 },
      data: { label: tbl.name, columns: tbl.columns },
    }));

    return { nodes: generatedNodes, edges: parsedEdges };
  }, [dbmlCode]);

  return (
    <div className="h-full w-full min-h-[380px] bg-[#09090B]">
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView>
        <Background color="#27272a" gap={18} />
        <Controls />
      </ReactFlow>
    </div>
  );
}