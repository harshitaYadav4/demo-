import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { cn } from '../../utils/cn'

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex min-h-screen bg-dark-50 dark:bg-dark-950">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className={cn(
        'flex-1 transition-all duration-300 min-h-screen',
        collapsed ? 'ml-[70px]' : 'ml-[260px]'
      )}>
        <div className="max-w-6xl mx-auto px-6 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default DashboardLayout
