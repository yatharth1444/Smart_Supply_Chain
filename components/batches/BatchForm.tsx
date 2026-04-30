'use client'

import { useState } from 'react'
import { Loader2, Upload, FileText, CheckCircle, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface BatchFormProps {
  onClose: () => void
  onSuccess: () => void
}

export function BatchForm({ onClose, onSuccess }: BatchFormProps) {
  const [csvFile, setCsvFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState<'upload' | 'processing' | 'ready' | 'submitting'>('upload')
  const [batchData, setBatchData] = useState<{ merkleRoot: string; ipfsCid: string; productCount: number } | null>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setCsvFile(file)
    }
  }

  const processBatch = async () => {
    if (!csvFile) return
    setStep('processing')
    setIsProcessing(true)
    
    // Simulate processing
    setTimeout(() => {
      setBatchData({
        merkleRoot: '0x' + Array(64).fill(0).map(() => Math.random().toString(16)[2]).join(''),
        ipfsCid: 'Qm' + Math.random().toString(36).substring(2, 15),
        productCount: Math.floor(Math.random() * 10000) + 100
      })
      setStep('ready')
      setIsProcessing(false)
    }, 2000)
  }

  const submitToBlockchain = async () => {
    setStep('submitting')
    setTimeout(() => {
      onSuccess()
      onClose()
    }, 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Create New Batch</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Upload */}
        {step === 'upload' && (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition cursor-pointer">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
                id="csv-upload"
              />
              <label htmlFor="csv-upload" className="cursor-pointer block">
                <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Click to upload CSV</p>
                <p className="text-sm text-gray-400">Format: SKU, Name, Manufacturer, Date</p>
              </label>
            </div>
            {csvFile && (
              <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 p-2 rounded">
                <FileText className="w-4 h-4" />
                {csvFile.name}
              </div>
            )}
            <Button 
              onClick={processBatch} 
              disabled={!csvFile}
              className="w-full"
            >
              Process Batch
            </Button>
          </div>
        )}

        {/* Step 2: Processing */}
        {step === 'processing' && (
          <div className="text-center py-8">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Processing your batch...</p>
            <p className="text-sm text-gray-400 mt-1">Generating Merkle tree & uploading to IPFS</p>
          </div>
        )}

        {/* Step 3: Ready */}
        {step === 'ready' && batchData && (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2 text-green-700 mb-3">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Batch Ready to Submit!</span>
              </div>
              <div className="space-y-2 text-sm">
                <p className="flex justify-between">
                  <span className="text-gray-500">Products:</span>
                  <span className="font-medium">{batchData.productCount.toLocaleString()}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-500">Merkle Root:</span>
                  <span className="font-mono text-xs">{batchData.merkleRoot.slice(0, 20)}...</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-500">IPFS CID:</span>
                  <span className="font-mono text-xs">{batchData.ipfsCid}</span>
                </p>
                <p className="flex justify-between text-green-700 font-medium pt-2 border-t">
                  <span>Estimated Gas Cost:</span>
                  <span>~$0.018</span>
                </p>
              </div>
            </div>
            <Button onClick={submitToBlockchain} className="w-full bg-green-600 hover:bg-green-700">
              Submit to Blockchain
            </Button>
          </div>
        )}

        {/* Step 4: Submitting */}
        {step === 'submitting' && (
          <div className="text-center py-8">
            <Loader2 className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Submitting to Arbitrum...</p>
            <p className="text-sm text-gray-400 mt-1">Waiting for confirmation</p>
          </div>
        )}
      </div>
    </div>
  )
}
