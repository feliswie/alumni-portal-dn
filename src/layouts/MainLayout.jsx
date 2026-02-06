// import React from 'react'
import TopNav from '../utils/TopNav'

export default function MainLayout({ children }) {
  return (
    <div className="flex h-screen bg-page-bg overflow-hidden">
      <TopNav />
      <main className="flex-1 p-8 bg-page-bg overflow-y-auto">{children}</main>
    </div>
  )
}
