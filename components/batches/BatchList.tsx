'use client'

import { useState } from 'react'
import { Eye, QrCode, Clock } from 'lucide-react'

interface Batch {
  id: number
  merkleRoot: string
  productCount: number
  status: 'active' | 'completed'
  timestamp: Date
}

const mockBatches: Batch[] = [
  { id: 45, merkleRoot: '0xabc123...', productCount: 10000, status: 'active', timestamp: new Date() },
  { id: 44, merkleRoot: '0xdef456...', productCount: 5000, status: 'active', timestamp: new Date(Date.now() - 86400000) },
  { id: 43, merkleRoot: '0xghi789...', productCount: 7500, status: 'completed', timestamp: new Date(Date.now() - 172800000) },
]

export function BatchList() {
  const [batches] = useState(mockBatches)

  if (batches.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No batches created yet</p>
        <p className="text-sm mt-1">Click "Create New Batch" to get started</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {batches.map((batch) => (
        <div key={batch.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-semibold">#{batch.id}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-medium">Batch #{batch.id}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${batch.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                  {batch.status === 'active' ? 'Active' : 'Completed'}
                </span>
              </div>
              <div className="text-sm text-gray-500 flex items-center gap-3 mt-1">
                <span>📦 {batch.productCount.toLocaleString()} products</span>
                <span>🔗 {batch.merkleRoot}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{batch.timestamp.toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-500 hover:text-blue-600"><Eye className="w-4 h-4" /></button>
            <button className="p-2 text-gray-500 hover:text-green-600"><QrCode className="w-4 h-4" /></button>
          </div>
        </div>
      ))}
    </div>
  )
}
