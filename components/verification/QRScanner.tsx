'use client'

import { useState } from 'react'

interface QRScannerProps {
  onScan: (data: string) => void
}

export function QRScanner({ onScan }: QRScannerProps) {
  const [manualId, setManualId] = useState('')

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (manualId) onScan(manualId)
  }

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <div className="w-32 h-32 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-3">
          <span className="text-4xl">📷</span>
        </div>
        <p className="text-gray-500">Position QR code in frame</p>
        <p className="text-sm text-gray-400 mt-1">(Camera access requires HTTPS)</p>
      </div>
      
      <form onSubmit={handleManualSubmit} className="flex gap-2">
        <input
          type="text"
          value={manualId}
          onChange={(e) => setManualId(e.target.value)}
          placeholder="Or enter product ID manually"
          className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Verify
        </button>
      </form>
    </div>
  )
}
