import React from "react"
import Header from "../../organisms/Header"

export default function MainLayout({ children }) {
  return (
    <div className="h-screen bg-gray-100 flex flex-col overflow-hidden">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-3 py-2 overflow-hidden w-full">
        {children}
      </main>
    </div>
  )
}
