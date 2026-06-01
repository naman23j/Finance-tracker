import { Link, useLocation } from 'react-router-dom'
import {
  Home,
  TrendingUp,
  TrendingDown,
  Users,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import useAuthStore from '../store/authStore'

function Sidebar({ isOpen, setIsOpen }) {
  const { logout } = useAuthStore()
  const location = useLocation()

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/', id: 'dashboard' },
    { icon: TrendingUp, label: 'Lending', path: '/lending', id: 'lending' },
    { icon: TrendingDown, label: 'Borrowing', path: '/borrowing', id: 'borrowing' },
    { icon: Users, label: 'Customers', path: '/customers', id: 'customers' },
    { icon: FileText, label: 'Transactions', path: '/transactions', id: 'transactions' },
    { icon: BarChart3, label: 'Reports', path: '/reports', id: 'reports' },
    { icon: Settings, label: 'Settings', path: '/settings', id: 'settings' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? 'w-64' : 'w-20'
        } bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out shadow-sm`}
      >
        {/* Logo */}
        <div className="p-6 flex items-center justify-between">
          <div className={`flex items-center gap-3 ${!isOpen && 'justify-center w-full'}`}>
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
              FT
            </div>
            {isOpen && <span className="font-bold text-lg text-gray-900 dark:text-white">FinanceTracker</span>}
          </div>
        </div>

        {/* Menu items */}
        <nav className="px-3 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  active
                    ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                } ${!isOpen && 'justify-center'}`}
                title={!isOpen ? item.label : ''}
              >
                <Icon size={20} />
                {isOpen && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Logout button */}
        <div className="absolute bottom-6 left-3 right-3">
          <button
            onClick={logout}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors w-full ${
              !isOpen && 'justify-center'
            }`}
            title="Logout"
          >
            <LogOut size={20} />
            {isOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

export default Sidebar
