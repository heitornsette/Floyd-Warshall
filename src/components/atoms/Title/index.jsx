import React from "react"

export default function Title({ children, level = 1, className = "" }) {
  const Tag = `h${level}`
  const sizeClasses = {
    1: "text-xl font-bold text-gray-900",
    2: "text-lg font-bold text-gray-800",
    3: "text-base font-semibold text-gray-800",
    4: "text-sm font-medium text-gray-700",
  }

  return (
    <Tag className={`${sizeClasses[level] || sizeClasses[1]} ${className}`}>
      {children}
    </Tag>
  )
}
