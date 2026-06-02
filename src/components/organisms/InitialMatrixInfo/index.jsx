import React from "react"
import Title from "../../atoms/Title"
import MatrixTable from "../../molecules/MatrixTable"

export default function InitialMatrixInfo({ matrix, nodes }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <Title level={3} className="mb-2">
        Matriz de Pesos Inicial (W)
      </Title>
      <p className="text-xs text-gray-500 mb-3">
        Matriz de custos diretos entre os centros.{" "}
        <span className="font-mono text-amber-600">{"\u221e"}</span> indica
        ausencia de rota.
      </p>
      <div className="max-w-lg mx-auto">
        <MatrixTable matrix={matrix} nodes={nodes} title="Matriz W" />
      </div>
    </div>
  )
}
