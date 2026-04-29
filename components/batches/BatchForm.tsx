'use client'

import { useState } from 'react'
import { useAccount, useContractWrite, useWaitForTransaction } from 'wagmi'
import { CONTRACT_ADDRESS, SMART_SUPPLY_CHAIN_ABI } from '@/lib/contract/config'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Upload, Loader2, FileText, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'
import { batchService } from '@/lib/services/batchService'

interface BatchFormProps {
    onClose: () => void
    onSuccess: () => void
}

export function BatchForm({ onClose, onSuccess }: BatchFormProps) {
    const { address } = useAccount()
    const [csvFile, setCsvFile] = useState<File | null>(null)
    const [isProcessing, setIsProcessing] = useState(false)
    const [batchData, setBatchData] = useState<{ merkleRoot: string; ipfsCid: string; productCount: number } | null>(null)

    // Contract write
    const { write: createBatch, data: txData } = useContractWrite({
        address: CONTRACT_ADDRESS,
        abi: SMART_SUPPLY_CHAIN_ABI,
        functionName: 'createBatch',
        onSuccess: () => {
            toast.success('Transaction submitted! Waiting for confirmation...')
        },
        onError: (error) => {
            toast.error(`Transaction failed: ${error.message}`)
            setIsProcessing(false)
        },
    })

    const { isLoading: isConfirming } = useWaitForTransaction({
        hash: txData?.hash,
        onSuccess: () => {
            toast.success('✅ Batch created successfully! Gas cost: ~$0.018')
            onSuccess()
        },
        onError: () => {
            toast.error('Transaction confirmation failed')
            setIsProcessing(false)
        },
    })

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setCsvFile(file)
    }

    const processBatch = async () => {
        if (!csvFile) {
            toast.error('Please select a CSV file')
            return
        }

        setIsProcessing(true)
        toast.info('Processing batch... This may take a moment')

        try {
            // Process CSV and create batch
            const result = await batchService.processCSV(csvFile)
            setBatchData(result)
            toast.success(`Batch ready! ${result.productCount} products processed`)
        } catch (error) {
            toast.error('Failed to process batch')
            setIsProcessing(false)
        }
    }

    const submitToBlockchain = async () => {
        if (!batchData) return

        createBatch({
            args: [batchData.merkleRoot, batchData.ipfsCid, BigInt(batchData.productCount)],
        })
    }

    return (
        <Modal title="Create New Batch" onClose={onClose}>
            <div className="space-y-6">
                {/* Step 1: Upload CSV */}
                <div>
                    <label className="block text-sm font-medium mb-2">Step 1: Upload Product Data (CSV)</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition">
                        <input
                            type="file"
                            accept=".csv"
                            onChange={handleFileUpload}
                            className="hidden"
                            id="csv-upload"
                        />
                        <label htmlFor="csv-upload" className="cursor-pointer">
                            <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                            <p className="text-gray-600">Click to upload CSV</p>
                            <p className="text-sm text-gray-400">Format: SKU, Name, Manufacturer, Date</p>
                        </label>
                    </div>
                    {csvFile && (
                        <div className="mt-2 text-sm text-green-600 flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            {csvFile.name}
                        </div>
                    )}
                </div>

                {/* Step 2: Process Batch */}
                {csvFile && !batchData && (
                    <Button onClick={processBatch} disabled={isProcessing} className="w-full">
                        {isProcessing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Upload className="w-4 h-4 mr-2" />}
                        Step 2: Process Batch (Generate Merkle Tree + IPFS)
                    </Button>
                )}

                {/* Step 3: Batch Ready */}
                {batchData && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-green-700 mb-3">
                            <CheckCircle className="w-5 h-5" />
                            <span className="font-medium">Batch Ready!</span>
                        </div>
                        <div className="text-sm space-y-1 text-gray-600">
                            <p>📦 Products: {batchData.productCount.toLocaleString()}</p>
                            <p>🔗 Merkle Root: {batchData.merkleRoot.slice(0, 20)}...</p>
                            <p>📡 IPFS CID: {batchData.ipfsCid.slice(0, 20)}...</p>
                            <p className="text-green-700 font-medium mt-2">💰 Estimated Gas Cost: ~$0.018</p>
                        </div>
                    </div>
                )}

                {/* Step 4: Submit to Blockchain */}
                {batchData && (
                    <Button onClick={submitToBlockchain} disabled={isConfirming} className="w-full bg-green-600 hover:bg-green-700">
                        {isConfirming ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                        Step 3: Submit to Blockchain
                    </Button>
                )}

                {/* Transaction Status */}
                {txData?.hash && (
                    <div className="text-center text-sm">
                        <a
                            href={`https://sepolia.arbiscan.io/tx/${txData.hash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                        >
                            View Transaction on Arbiscan →
                        </a>
                    </div>
                )}
            </div>
        </Modal>
    )
}