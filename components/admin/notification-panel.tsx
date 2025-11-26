"use client"

import { useState, useEffect } from "react"
import { Bell, Check, CheckCheck, Loader2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from "@/lib/services/admin-api"

interface Notification {
  id: number
  type: string
  title: string
  message: string
  is_read: boolean
  created_at: string
  related_user_id?: number
}

export default function NotificationsPanel() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [marking, setMarking] = useState<number | null>(null)

  useEffect(() => {
    fetchNotifications()
    const interval = setInterval(fetchNotifications, 15000)
    return () => clearInterval(interval)
  }, [])

  const fetchNotifications = async () => {
    try {
      setError(null)
      const data = await getNotifications(50, false)
      setNotifications(data.data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch notifications")
      console.error("[v0] Error fetching notifications:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsRead = async (notificationId: number) => {
    try {
      setMarking(notificationId)
      await markNotificationAsRead(notificationId)
      setNotifications(notifications.map((n) => (n.id === notificationId ? { ...n, is_read: true } : n)))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to mark notification as read")
    } finally {
      setMarking(null)
    }
  }

  const handleMarkAllAsRead = async () => {
    try {
      await markAllNotificationsAsRead()
      setNotifications(notifications.map((n) => ({ ...n, is_read: true })))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to mark all as read")
    }
  }

  const unreadCount = notifications.filter((n) => !n.is_read).length

  return (
    <Card className="bg-white border-slate-200">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-slate-900">Notifications</CardTitle>
            <CardDescription>System events and user activity alerts</CardDescription>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={handleMarkAllAsRead} className="gap-2 bg-transparent">
              <CheckCheck size={16} /> Mark all as read
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        {error && (
          <Alert variant="destructive" className="mb-6 bg-red-50 border-red-200">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-red-800">{error}</AlertDescription>
          </Alert>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-8 gap-2 text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading notifications...
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 gap-3 text-slate-500">
            <Bell size={32} className="opacity-50" />
            <p>No notifications yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex items-start gap-4 p-4 rounded-lg border transition ${
                  notification.is_read ? "bg-slate-50 border-slate-200" : "bg-blue-50 border-blue-200"
                }`}
              >
                <div className="flex-shrink-0 mt-1">
                  {notification.is_read ? (
                    <CheckCheck className="w-5 h-5 text-slate-400" />
                  ) : (
                    <Bell className="w-5 h-5 text-blue-500" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-900 text-sm">{notification.title}</h3>
                  {notification.message && <p className="text-sm text-slate-600 mt-1">{notification.message}</p>}
                  <p className="text-xs text-slate-500 mt-2">{new Date(notification.created_at).toLocaleString()}</p>
                </div>

                {!notification.is_read && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleMarkAsRead(notification.id)}
                    disabled={marking === notification.id}
                    className="flex-shrink-0"
                  >
                    <Check size={16} />
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}

        {unreadCount > 0 && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              You have <span className="font-semibold">{unreadCount}</span> unread notification
              {unreadCount !== 1 ? "s" : ""}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
