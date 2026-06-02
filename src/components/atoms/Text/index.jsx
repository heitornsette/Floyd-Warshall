import React from "react"

export default function Text({
  children,
  size = "base",
  color = "gray",
  className = "",
}) {
  const sizes = {
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
  }

  const colors = {
    gray: "text-gray-500",
    dark: "text-gray-800",
    light: "text-gray-400",
    blue: "text-blue-700",
  }

  return (
    <p
      className={`${sizes[size] || sizes.base} ${colors[color] || colors.gray} ${className}`}>
      {children}
    </p>
  )
}
