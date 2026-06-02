import React from "react"
import Title from "../../atoms/Title"
import Text from "../../atoms/Text"

export default function AlgorithmExplanation() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <Title level={3} className="mb-4">
        Sobre o Algoritmo
      </Title>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Text size="sm" className="leading-relaxed mb-3">
            O <strong>algoritmo de Floyd-Warshall</strong> e um metodo de
            programacao dinamica que resolve o problema dos caminhos mais
            curtos entre todos os pares de vertices em um grafo ponderado,
            dirigido ou nao.
          </Text>
          <Text size="sm" className="leading-relaxed">
            A ideia central e melhorar iterativamente o caminho mais curto entre
            cada par de vertices <span className="font-mono">(i, j)</span>,
            considerando cada vertice <span className="font-mono">k</span> como
            intermediario.
          </Text>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h4 className="text-xs font-bold text-gray-800 mb-3 uppercase tracking-wide">
            Recorrencia
          </h4>
          <div className="font-mono text-sm text-gray-600 space-y-2">
            <p className="text-blue-700">
              d<sup>(k)</sup>[i][j] = min(d<sup>(k-1)</sup>[i][j], d
              <sup>(k-1)</sup>[i][k] + d<sup>(k-1)</sup>[k][j])
            </p>
            <div className="h-px bg-gray-200 my-2"></div>
            <p className="text-gray-500 text-xs">Onde:</p>
            <ul className="text-xs text-gray-500 space-y-1 list-disc list-inside">
              <li>
                d<sup>(k)</sup>[i][j] = menor distancia de i a j usando
                vertices intermediarios em {"{1,...,k}"}
              </li>
              <li>P[i][j] = predecessor de j no caminho mais curto a partir de i</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
