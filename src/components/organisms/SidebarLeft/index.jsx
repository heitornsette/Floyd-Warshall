import React from "react"

const NODE_RADIUS = 28

const nodePositions = {
  C1: { x: 170, y: 45 },
  C2: { x: 310, y: 130 },
  C3: { x: 310, y: 280 },
  C4: { x: 30, y: 280 },
  C5: { x: 170, y: 370 },
}

const edges = [
  { from: "C1", to: "C2", weight: 2 },
  { from: "C1", to: "C4", weight: 8 },
  { from: "C2", to: "C3", weight: 3 },
  { from: "C3", to: "C5", weight: 1 },
  { from: "C4", to: "C3", weight: 4 },
  { from: "C5", to: "C4", weight: 5 },
]

function getEdgePoints(from, to) {
  const p1 = nodePositions[from]
  const p2 = nodePositions[to]
  const dx = p2.x - p1.x
  const dy = p2.y - p1.y
  const dist = Math.sqrt(dx * dx + dy * dy)
  const ux = dx / dist
  const uy = dy / dist

  return {
    x1: p1.x + ux * NODE_RADIUS,
    y1: p1.y + uy * NODE_RADIUS,
    x2: p2.x - ux * NODE_RADIUS,
    y2: p2.y - uy * NODE_RADIUS,
    midX: (p1.x + p2.x) / 2,
    midY: (p1.y + p2.y) / 2,
  }
}

export default function SidebarLeft() {
  const viewBoxWidth = 360
  const viewBoxHeight = 420

  return (
    <aside className="w-80 flex-shrink-0 bg-white rounded-lg border border-gray-200 p-2 h-fit">
      <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide mb-1 px-1">
        Grafo
      </h3>
      <svg
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        className="w-full max-w-[280px] mx-auto"
        style={{ aspectRatio: `${viewBoxWidth}/${viewBoxHeight}` }}>
        <defs>
          <marker
            id="arrowhead-left"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#9ca3af" />
          </marker>
        </defs>

        {edges.map((edge) => {
          const pts = getEdgePoints(edge.from, edge.to)
          return (
            <g key={`${edge.from}-${edge.to}`}>
              <line
                x1={pts.x1}
                y1={pts.y1}
                x2={pts.x2}
                y2={pts.y2}
                stroke="#d1d5db"
                strokeWidth="1.5"
                markerEnd="url(#arrowhead-left)"
              />
              <rect
                x={pts.midX - 11}
                y={pts.midY - 9}
                width="22"
                height="18"
                rx="3"
                fill="white"
                stroke="#d1d5db"
                strokeWidth="1"
              />
              <text
                x={pts.midX}
                y={pts.midY + 4}
                textAnchor="middle"
                fill="#6b7280"
                fontSize="11"
                fontWeight="600">
                {edge.weight}
              </text>
            </g>
          )
        })}

        {Object.entries(nodePositions).map(([name, pos]) => (
          <g key={name}>
            <circle
              cx={pos.x}
              cy={pos.y}
              r={NODE_RADIUS}
              fill="white"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x={pos.x}
              y={pos.y + 4}
              textAnchor="middle"
              fill="#1f2937"
              fontSize="13"
              fontWeight="600">
              {name}
            </text>
          </g>
        ))}
      </svg>

      <div className="bg-gray-50 rounded-lg border border-gray-200 p-3 mt-2">
        <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide mb-1">
          Legenda
        </h3>
        <div className="space-y-1 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-white border-2 border-blue-600"></span>
            <span>Centro de Distribuicao</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-0.5 bg-gray-400"></span>
            <span>Aresta direcionada</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-1 bg-white border border-gray-300 rounded text-[10px]">
              2
            </span>
            <span>Peso da aresta</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
