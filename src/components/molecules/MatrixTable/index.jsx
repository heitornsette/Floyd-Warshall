import React from "react"
import TableCell from "../../atoms/TableCell"

export default function MatrixTable({ matrix, nodes, title, changed = [] }) {
  const formatValue = (value) => {
    if (value === Infinity || value === null) return "\u221e"
    return value
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <div className="bg-gray-50 px-2 py-1 border-b border-gray-200">
        <h4 className="text-xs font-semibold text-gray-500 text-center">
          {title}
        </h4>
      </div>
      <table className="border-collapse w-full">
        <thead>
          <tr>
            <TableCell isHeader></TableCell>
            {nodes.map((node) => (
              <TableCell key={node} isHeader>
                {node}
              </TableCell>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map((row, rowIndex) => (
            <tr key={nodes[rowIndex]}>
              <TableCell isHeader>{nodes[rowIndex]}</TableCell>
              {row.map((value, columnIndex) => {
                const isChanged = changed.some(
                  ([changedRow, changedColumn]) =>
                    changedRow === rowIndex && changedColumn === columnIndex,
                )

                return (
                  <TableCell
                    key={`${rowIndex}-${columnIndex}`}
                    changed={isChanged}>
                    {formatValue(value)}
                  </TableCell>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
