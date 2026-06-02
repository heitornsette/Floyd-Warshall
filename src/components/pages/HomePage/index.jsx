import React, { useState, useMemo } from "react"
import MainLayout from "../../templates/MainLayout"
import SidebarLeft from "../../organisms/SidebarLeft"
import SidebarRight from "../../organisms/SidebarRight"
import InitialMatrixInfo from "../../organisms/InitialMatrixInfo"
import MatrixDisplay from "../../organisms/MatrixDisplay"
import floydWarshall, { matrizInicial, nos } from "../../../utils/floydWarshall"

export default function HomePage() {
  const passos = useMemo(() => floydWarshall(matrizInicial), [])
  const [passoAtual, setPassoAtual] = useState(0)

  const handlePrev = () => {
    setPassoAtual((passoAnterior) => Math.max(0, passoAnterior - 1))
  }

  const handleNext = () => {
    setPassoAtual((passoAnterior) => Math.min(passos.length - 1, passoAnterior + 1))
  }

  const dadosPasso = passos[passoAtual]

  return (
    <MainLayout>
      <div className="flex gap-2 items-stretch h-full">
        <SidebarLeft />

        <div className="flex-1 min-w-0 space-y-2 overflow-hidden flex flex-col">
          <InitialMatrixInfo matrix={matrizInicial} nodes={nos} />

          <div className="flex-1 overflow-auto">
            <MatrixDisplay
              dMatrix={dadosPasso.d}
              pMatrix={dadosPasso.p}
              nodes={nos}
              label={dadosPasso.label}
              k={dadosPasso.k}
              changedD={dadosPasso.changedD}
              changedP={dadosPasso.changedP}
            />
          </div>
        </div>

        <SidebarRight
          currentStep={passoAtual}
          totalSteps={passos.length}
          label={dadosPasso.label}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
    </MainLayout>
  )
}
