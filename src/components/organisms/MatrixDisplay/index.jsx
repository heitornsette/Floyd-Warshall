import React from "react"
import MatrixTable from "../../molecules/MatrixTable"
import Title from "../../atoms/Title"

export default function MatrixDisplay({
  dMatrix,
  pMatrix,
  nodes,
  label,
  k,
  changedD = [],
  changedP = [],
}) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
        <div>
          <Title level={3}>{label}</Title>
          {k === 0 && (
            <p className="text-xs text-gray-400 mt-0.5">Estado inicial</p>
          )}
          {k === nodes.length && (
            <p className="text-xs text-green-600 mt-0.5 font-medium">
              Resultado final
            </p>
          )}
          {k > 0 && k < nodes.length && (
            <p className="text-xs text-gray-400 mt-0.5">
              Iteracao intermediaria k = {k}
            </p>
          )}
        </div>
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-sm font-bold text-gray-600">
          {k}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <MatrixTable
          matrix={dMatrix}
          nodes={nodes}
          title="Matriz d - Distancias"
          changed={changedD}
        />
        <MatrixTable
          matrix={pMatrix}
          nodes={nodes}
          title="Matriz P - Predecessores"
          changed={changedP}
        />
      </div>
    </div>
  )
}
