import React from "react"
import Button from "../../atoms/Button"

export default function SidebarRight({
  currentStep,
  totalSteps,
  label,
  onPrev,
  onNext,
}) {
  return (
    <aside className="w-60 flex-shrink-0 space-y-3">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide mb-2">
          Execucao
        </h3>
        <div className="space-y-1.5">
          <Button
            variant="primary"
            onClick={onNext}
            disabled={currentStep === totalSteps - 1}
            className="w-full justify-center">
            Proximo Passo
          </Button>
          <Button
            variant="secondary"
            onClick={onPrev}
            disabled={currentStep === 0}
            className="w-full justify-center">
            Passo Anterior
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide mb-1">
          Iteracao Atual
        </h3>
        <div className="text-sm text-gray-600 font-medium">{label}</div>
        <div className="mt-2 text-xs text-gray-400">
          Passo {currentStep} de {totalSteps - 1}
        </div>
      </div>

    </aside>
  )
}
