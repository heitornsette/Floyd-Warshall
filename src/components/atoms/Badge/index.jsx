import React from "react"

export default function Badge({ children, color = "blue", className = "" }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    yellow: "bg-amber-100 text-amber-700",
    gray: "bg-gray-200 text-gray-700",
    purple: "bg-purple-100 text-purple-700",
  }

  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${colors[color] || colors.blue} ${className}`}>
      {children}
    </span>
  )
}
