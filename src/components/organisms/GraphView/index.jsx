import React from "react"

const NODE_RADIUS = 28

const nodePositions = {
  C1: { x: 200, y: 60 },
  C2: { x: 360, y: 160 },
  C3: { x: 360, y: 300 },
  C4: { x: 40, y: 300 },
  C5: { x: 200, y: 400 },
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
    angle: Math.atan2(dy, dx) * (180 / Math.PI),
  }
}

export default function GraphView() {
  const viewBoxWidth = 400
  const viewBoxHeight = 460

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-center">
        <svg
          viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
          className="w-full max-w-sm"
          style={{ aspectRatio: `${viewBoxWidth}/${viewBoxHeight}` }}>
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#9ca3af" />
            </marker>
          </defs>

          {edges.map((edge, idx) => {
            const pts = getEdgePoints(edge.from, edge.to)
            return (
              <g key={idx}>
                <line
                  x1={pts.x1}
                  y1={pts.y1}
                  x2={pts.x2}
                  y2={pts.y2}
                  stroke="#d1d5db"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowhead)"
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
      </div>
    </div>
  )
}
