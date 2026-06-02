export const infinito = Infinity

export const matrizInicial = [
  [0, 2, infinito, 8, infinito],
  [infinito, 0, 3, infinito, infinito],
  [infinito, infinito, 0, infinito, 1],
  [infinito, infinito, 4, 0, infinito],
  [infinito, infinito, infinito, 5, 0],
]

export const nos = ["C1", "C2", "C3", "C4", "C5"]

const copiarMatriz = (matriz) => matriz.map((linha) => [...linha])

export function floydWarshall(matrizAdjacencia) {
  const tamanho = matrizAdjacencia.length
  const historicoPassos = []

  const distancias = copiarMatriz(matrizAdjacencia)

  const predecessores = Array.from({ length: tamanho }, (_, i) =>
    Array.from({ length: tamanho }, (_, j) => {
      const temConexaoDireta = i !== j && matrizAdjacencia[i][j] !== infinito
      return temConexaoDireta ? i + 1 : null
    }),
  )

  const registrarPasso = (k, rotulo, alteracoes = {}) => {
    historicoPassos.push({
      k,
      label: rotulo,
      d: copiarMatriz(distancias),
      p: copiarMatriz(predecessores),
      ...alteracoes,
    })
  }

  registrarPasso(0, "d0 e P0")

  for (let k = 0; k < tamanho; k++) {
    const distanciasAlteradas = []
    const predecessoresAlterados = []

    for (let i = 0; i < tamanho; i++) {
      for (let j = 0; j < tamanho; j++) {
        const caminhoViaK = distancias[i][k] + distancias[k][j]

        if (caminhoViaK < distancias[i][j]) {
          distanciasAlteradas.push([i, j])

          if (predecessores[i][j] !== predecessores[k][j]) {
            predecessoresAlterados.push([i, j])
          }

          distancias[i][j] = caminhoViaK
          predecessores[i][j] = predecessores[k][j]
        }
      }
    }

    registrarPasso(k + 1, `d${k + 1} e P${k + 1}`, {
      changedD: distanciasAlteradas,
      changedP: predecessoresAlterados,
    })
  }

  return historicoPassos
}

export default floydWarshall
