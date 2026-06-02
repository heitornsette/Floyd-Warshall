import React from "react"
import Button from "../../atoms/Button"
import StepIndicator from "../../molecules/StepIndicator"

export default function StepControls({
  currentStep,
  totalSteps,
  label,
  onPrev,
  onNext,
  onShowAll,
  showingAll,
}) {
  return (
    <div className="sticky top-4 z-50 bg-white rounded-lg border border-gray-200 p-4 mb-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <StepIndicator
          currentStep={currentStep}
          totalSteps={totalSteps}
          label={label}
        />
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={onPrev}
            disabled={currentStep === 0}>
            Anterior
          </Button>
          <Button
            variant="secondary"
            onClick={onNext}
            disabled={currentStep === totalSteps - 1}>
            Proximo
          </Button>
          <Button
            variant={showingAll ? "danger" : "success"}
            onClick={onShowAll}>
            {showingAll ? "Modo Passo a Passo" : "Expandir Todos"}
          </Button>
        </div>
      </div>
    </div>
  )
}
