"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { Save, CheckCircle } from "lucide-react"

export default function SystemSettings() {
  const [settings, setSettings] = useState({
    applicationName: "Health Analysis App",
    applicationEmail: "admin@healthapp.com",
    maintenanceMode: false,
    maintenanceMessage: "",
    apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000",
    maxUploadSize: "10",
    sessionTimeout: "30",
  })
  const [unsavedChanges, setUnsavedChanges] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  const handleSettingChange = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value })
    setUnsavedChanges(true)
    setSuccessMessage("")
  }

  const handleSaveSettings = () => {
    localStorage.setItem("admin_settings", JSON.stringify(settings))
    setUnsavedChanges(false)
    setSuccessMessage("Settings saved successfully!")
    setTimeout(() => setSuccessMessage(""), 3000)
  }

  useEffect(() => {
    const stored = localStorage.getItem("admin_settings")
    if (stored) {
      try {
        setSettings(JSON.parse(stored))
      } catch (err) {
        console.error("Failed to load settings:", err)
      }
    }
  }, [])

  return (
    <div className="space-y-6">
      {successMessage && (
        <Alert className="bg-green-50 border-green-200">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">{successMessage}</AlertDescription>
        </Alert>
      )}

      {/* Application Settings */}
      <Card className="bg-white border-slate-200">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-purple-50 border-b border-slate-200">
          <CardTitle className="text-slate-900">Application Settings</CardTitle>
          <CardDescription>Configure basic application information</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div>
              <Label className="text-slate-700 font-medium">Application Name</Label>
              <Input
                value={settings.applicationName}
                onChange={(e) => handleSettingChange("applicationName", e.target.value)}
                className="bg-slate-50 border-slate-200"
              />
            </div>

            <div>
              <Label className="text-slate-700 font-medium">Admin Email</Label>
              <Input
                type="email"
                value={settings.applicationEmail}
                onChange={(e) => handleSettingChange("applicationEmail", e.target.value)}
                className="bg-slate-50 border-slate-200"
              />
            </div>

            <div>
              <Label className="text-slate-700 font-medium">API Base URL</Label>
              <Input
                value={settings.apiBaseUrl}
                onChange={(e) => handleSettingChange("apiBaseUrl", e.target.value)}
                className="bg-slate-50 border-slate-200"
                disabled
              />
              <p className="text-xs text-slate-500 mt-1">Change this in environment variables</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Settings */}
      <Card className="bg-white border-slate-200">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200">
          <CardTitle className="text-slate-900">Performance Settings</CardTitle>
          <CardDescription>Configure system performance parameters</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-slate-700 font-medium">Max Upload Size (MB)</Label>
              <Input
                type="number"
                value={settings.maxUploadSize}
                onChange={(e) => handleSettingChange("maxUploadSize", e.target.value)}
                className="bg-slate-50 border-slate-200"
              />
            </div>

            <div>
              <Label className="text-slate-700 font-medium">Session Timeout (minutes)</Label>
              <Input
                type="number"
                value={settings.sessionTimeout}
                onChange={(e) => handleSettingChange("sessionTimeout", e.target.value)}
                className="bg-slate-50 border-slate-200"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Maintenance Mode */}
      <Card className="bg-white border-slate-200">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-orange-50 border-b border-slate-200">
          <CardTitle className="text-slate-900">Maintenance Mode</CardTitle>
          <CardDescription>Temporarily disable the application for maintenance</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="maintenance"
                  checked={settings.maintenanceMode}
                  onChange={(e) => handleSettingChange("maintenanceMode", e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300"
                />
                <Label htmlFor="maintenance" className="text-slate-700 font-medium cursor-pointer">
                  Enable Maintenance Mode
                </Label>
              </div>
              {settings.maintenanceMode && (
                <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">Active</span>
              )}
            </div>

            {settings.maintenanceMode && (
              <div>
                <Label className="text-slate-700 font-medium">Maintenance Message</Label>
                <Textarea
                  value={settings.maintenanceMessage}
                  onChange={(e) => handleSettingChange("maintenanceMessage", e.target.value)}
                  placeholder="Enter message to display during maintenance..."
                  rows={4}
                  className="bg-slate-50 border-slate-200"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSaveSettings}
          disabled={!unsavedChanges}
          className={`gap-2 ${unsavedChanges ? "bg-blue-600 hover:bg-blue-700" : "bg-slate-400 cursor-not-allowed"}`}
        >
          <Save size={18} />
          {unsavedChanges ? "Save Changes" : "No Changes"}
        </Button>
      </div>
    </div>
  )
}
