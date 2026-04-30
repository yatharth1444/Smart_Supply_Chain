'use client'

import { CheckCircle, XCircle } from 'lucide-react'

interface VerificationResultProps {
  result: { verified: boolean; details?: any } | null
}

export function VerificationResult({ result }: VerificationResultProps) {
  if (!result) return null

  return (
    <div className={`rounded-xl p-6 ${result.verified ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
      <div className="text-center">
        {result.verified ? (
          <>
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-3" />
            <h2 className="text-2xl font-bold text-green-700">AUTHENTIC PRODUCT</h2>
            <p className="text-green-600 mt-1">This product is verified on the blockchain</p>
          </>
        ) : (
          <>
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-3" />
            <h2 className="text-2xl font-bold text-red-700">VERIFICATION FAILED</h2>
            <p className="text-red-600 mt-1">This product could not be verified</p>
          </>
        )}
      </div>
    </div>
  )
}
