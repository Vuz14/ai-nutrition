"use client"

import type React from "react"

interface InputFieldProps {
  label?: string
  type?: string
  placeholder?: string
  value?: string | number
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
  className?: string
  error?: string
  select?: boolean
  options?: { value: string; label: string }[]
  required?: boolean   // ✅ Thêm vào đây
}

export function InputField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  className = "",
  error,
  select = false,
  options = [],
  required = false,        // ✅ Thêm default
}: InputFieldProps) {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>}

      {select ? (
        <select
          value={value}
          onChange={onChange}
          required={required}     // ✅ Gắn vào select
          className={`
            w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50
            focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
            transition-all duration-200
            ${className}
          `}
        >
          <option value="">Select {label}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}     // ✅ Gắn vào input
          className={`
            w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50
            focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
            transition-all duration-200
            ${className}
          `}
        />
      )}

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  )
}
