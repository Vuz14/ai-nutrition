"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Menu, X, Bell, LogOut, Settings, Home, Users, Utensils } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getUnreadNotificationCount } from "@/lib/services/admin-api"

interface AdminUser {
  id: number
  username: string
  email: string
  full_name: string
  role: string
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null)
  const [unreadCount, setUnreadCount] = useState(0)
  const [showUserMenu, setShowUserMenu] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("admin_token")
    const user = localStorage.getItem("admin_user")

    if (!token || !user) {
      router.push("/admin-login")
      return
    }

    setIsAuthenticated(true)
    setAdminUser(JSON.parse(user))
    fetchUnreadNotifications()

    // Refresh notification count every 30 seconds
    const interval = setInterval(fetchUnreadNotifications, 30000)
    return () => clearInterval(interval)
  }, [router])

  const fetchUnreadNotifications = async () => {
    try {
      const data = await getUnreadNotificationCount()
      setUnreadCount(data.count || 0)
    } catch (err) {
      console.error("Error fetching notification count:", err)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("admin_token")
    localStorage.removeItem("admin_user")
    router.push("/admin-login")
  }

  const menuItems = [
    { label: "Dashboard", href: "/admin", icon: Home },
    { label: "Users", href: "/admin?tab=users", icon: Users },
    { label: "Nutrition Plans", href: "/admin?tab=nutrition", icon: Utensils },
    { label: "Notifications", href: "/admin?tab=notifications", icon: Bell },
    { label: "System Settings", href: "/admin?tab=settings", icon: Settings },
  ]

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-gradient-to-b from-slate-900 to-slate-800 text-white transition-all duration-300 overflow-hidden shadow-xl border-r border-slate-700`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">HA</span>
                </div>
                <span className="font-bold text-lg">HealthAI</span>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1 hover:bg-slate-700 rounded-lg transition"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.label} href={item.href}>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-slate-200 hover:bg-slate-700 hover:text-white transition"
                >
                  <Icon size={20} />
                  {sidebarOpen && <span className="ml-3">{item.label}</span>}
                </Button>
              </Link>
            )
          })}
        </nav>

        {/* Footer Info */}
        {sidebarOpen && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700 bg-gradient-to-t from-slate-900 to-slate-800">
            <div className="text-xs text-slate-400">
              <p className="font-semibold text-slate-300">{adminUser?.full_name || "Admin"}</p>
              <p className="capitalize">{adminUser?.role}</p>
              <p className="text-slate-500 mt-1">{adminUser?.email}</p>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 shadow-sm">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex-1">
              <Input
                type="search"
                placeholder="Search users, nutrition plans..."
                className="max-w-sm bg-slate-100 border-slate-200"
              />
            </div>

            <div className="flex items-center gap-4">
              {/* Notifications */}
              <Link href="/admin?tab=notifications">
                <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition">
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </button>
              </Link>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                    {adminUser?.username.charAt(0).toUpperCase()}
                  </div>
                  {adminUser?.username && <span className="text-sm font-medium">{adminUser.username}</span>}
                </button>

                {/* User Menu Dropdown */}
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
                    <div className="p-3 border-b border-slate-100">
                      <p className="font-semibold text-slate-900">{adminUser?.full_name}</p>
                      <p className="text-sm text-slate-500">{adminUser?.email}</p>
                    </div>
                    <Link href="/admin?tab=settings">
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-none"
                      >
                        <Settings size={18} className="mr-2" />
                        System Management
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      onClick={handleLogout}
                      className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 rounded-none"
                    >
                      <LogOut size={18} className="mr-2" />
                      Logout
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  )
}
