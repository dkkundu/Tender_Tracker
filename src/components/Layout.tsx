import React from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FileText, 
  ClipboardList, 
  CheckSquare,
  ListChecks,
  Search,
  Bell,
  User,
  ChevronRight
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Tender Intake', href: '/tender-intake', icon: FileText },
  { name: 'Tender Tracker', href: '/tender-tracker', icon: ClipboardList },
  { name: 'Checklists', href: '/checklists', icon: CheckSquare },
  { name: 'Checklist Tracker', href: '/checklist-tracker', icon: ListChecks },
]

export default function Layout() {
  const location = useLocation()
  
  const getBreadcrumbs = () => {
    const path = location.pathname
    if (path === '/') return ['Dashboard']
    if (path === '/tender-intake') return ['Tender Intake']
    if (path === '/tender-tracker') return ['Tender Tracker']
    if (path === '/checklists') return ['Checklists']
    if (path === '/checklist-tracker') return ['Checklist Tracker']
    return ['Dashboard']
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-sm border-r border-gray-200">
        <div className="p-6">
          <h1 className="text-xl font-bold text-gray-900">Tender Manager</h1>
          <p className="text-sm text-gray-500 mt-1">Enterprise Solution</p>
        </div>
        
        <nav className="px-4 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {getBreadcrumbs().map((crumb, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <ChevronRight className="h-4 w-4 text-gray-400" />}
                  <span className={`text-sm ${
                    index === getBreadcrumbs().length - 1 
                      ? 'font-medium text-gray-900' 
                      : 'text-gray-500'
                  }`}>
                    {crumb}
                  </span>
                </React.Fragment>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Search className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Bell className="h-5 w-5" />
              </button>
              <button className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900">
                <User className="h-5 w-5" />
                <span>Admin User</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}