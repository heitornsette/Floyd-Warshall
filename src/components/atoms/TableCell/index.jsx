import React from "react"

export default function TableCell({
  children,
  isHeader = false,
  highlight = false,
  changed = false,
  className = "",
}) {
  if (isHeader) {
    return (
      <th
        className={`border border-gray-300 px-2 py-1 text-center font-semibold bg-gray-50 text-gray-700 text-xs ${className}`}>
        {children}
      </th>
    )
  }

  return (
    <td
      className={`border border-gray-200 px-2 py-1 text-center text-xs ${
        changed
          ? "bg-amber-100 font-semibold text-amber-700"
          : highlight
            ? "bg-blue-50 font-semibold text-blue-700"
            : "bg-white text-gray-600"
      } ${className}`}>
      {children}
    </td>
  )
}
