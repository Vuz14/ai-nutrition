"use client"

import type React from "react"

import { useState } from "react"

export default function ImageUpload({
  onUpload,
  loading,
}: { onUpload: (file: File, preview: string) => void; loading: boolean }) {
  const [preview, setPreview] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        const result = reader.result as string
        setPreview(result)
        onUpload(file, result)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="bg-card rounded-lg p-8 border-2 border-dashed border-border">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={loading}
        className="hidden"
        id="image-upload"
      />

      {preview ? (
        <div className="text-center">
          <img
            src={preview || "/placeholder.svg?height=200&width=300"}
            alt="Preview"
            className="mx-auto max-h-64 rounded-lg mb-4"
          />
          <label htmlFor="image-upload" className="cursor-pointer">
            <button
              type="button"
              disabled={loading}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 px-6 rounded-lg transition disabled:opacity-50"
            >
              {loading ? "Analyzing..." : "Change Image"}
            </button>
          </label>
        </div>
      ) : (
        <label htmlFor="image-upload" className="cursor-pointer block text-center">
          <div className="text-muted-foreground mb-4">
            <svg className="mx-auto h-16 w-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-lg font-medium">Click to upload food image</p>
            <p className="text-sm">or drag and drop</p>
          </div>
        </label>
      )}
    </div>
  )
}
