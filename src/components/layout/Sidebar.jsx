import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, FileCheck, History, User, LogOut,
  ChevronLeft, Menu, Moon, Sun, Zap, CreditCard, Shield
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { cn } from '../../utils/cn'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
  { to: '/dashboard/apply-loan', icon: CreditCard, label: 'Apply Loan' },
  { to: '/dashboard/kyc', icon: Shield, label: 'KYC Verification' },
  { to: '/dashboard/history', icon: History, label: 'Verification History' },
  { to: '/dashboard/profile', icon: User, label: 'Profile' },
]

const Sidebar = ({ collapsed, setCollapsed }) => {
  const { user, logout } = useAuth()
  const { isDark, toggle } = useTheme()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <aside className={cn(
      'fixed left-0 top-0 h-full z-30 flex flex-col transition-all duration-300',
      'bg-white dark:bg-dark-900 border-r border-dark-100 dark:border-dark-800',
      collapsed ? 'w-[70px]' : 'w-[260px]'
    )}>
      {/* Logo */}
      <div className={cn('flex items-center gap-3 p-4 border-b border-dark-100 dark:border-dark-800', collapsed && 'justify-center')}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-500/30">
          <Zap className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div>
            <span className="font-display font-bold text-lg text-dark-900 dark:text-white">VeriLex</span>
            <span className="block text-[10px] text-dark-400 dark:text-dark-500 font-mono -mt-1">AI LENDING PLATFORM</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/dashboard'}
            className={({ isActive }) => cn(
              'nav-item',
              isActive && 'nav-item-active',
              collapsed && 'justify-center px-2'
            )}
            title={collapsed ? label : undefined}
          >
            <Icon className="w-[18px] h-[18px] flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className={cn('p-3 border-t border-dark-100 dark:border-dark-800 space-y-1', collapsed && 'flex flex-col items-center')}>
        <button
          onClick={toggle}
          className={cn('nav-item w-full', collapsed && 'justify-center px-2')}
          title={collapsed ? (isDark ? 'Light mode' : 'Dark mode') : undefined}
        >
          {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          {!collapsed && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
        <button
          onClick={handleLogout}
          className={cn('nav-item w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600', collapsed && 'justify-center px-2')}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut className="w-[18px] h-[18px]" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {/* User info */}
      {!collapsed && user && (
        <div className="p-3 border-t border-dark-100 dark:border-dark-800">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-dark-50 dark:bg-dark-800">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-dark-900 dark:text-white truncate">{user.name}</p>
              <p className="text-xs text-dark-400 truncate">{user.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(c => !c)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 flex items-center justify-center shadow-sm hover:bg-dark-50 dark:hover:bg-dark-700 transition-colors"
      >
        <ChevronLeft className={cn('w-3 h-3 text-dark-500 transition-transform', collapsed && 'rotate-180')} />
      </button>
    </aside>
  )
}

export default Sidebar
