import React from "react"

export default function StepIndicator({ currentStep, totalSteps, label }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-gray-500">{label}</span>
      <span className="text-xs text-gray-400">
        Passo {currentStep} de {totalSteps - 1}
      </span>
    </div>
  )
}
