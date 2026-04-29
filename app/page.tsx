'use client'

import Link from 'next/link'
import { ConnectButton } from '@/components/wallet/ConnectButton'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"></div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Smart Supply Chain
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-gray-600">
            <a href="#features" className="hover:text-blue-600 transition">Features</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition">How It Works</a>
          </div>
          <ConnectButton />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm mb-6">
            <span>✓ 99.9987% Gas Reduction</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Track Your Supply Chain
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
              On the Blockchain
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Reduce tracking costs from $14,500 to $0.018 per 10,000 products.
            Tamper-proof. Instant verification. Enterprise-ready.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
                Launch Dashboard
              </button>
            </Link>
            <Link href="/verify">
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition">
                Verify Product
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600">99.9987%</div>
              <div className="text-gray-600 mt-2">Gas Reduction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600">21,000</div>
              <div className="text-gray-600 mt-2">Effective TPS</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600">10,000</div>
              <div className="text-gray-600 mt-2">Products/Batch</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600">95.6%</div>
              <div className="text-gray-600 mt-2">Attack Mitigation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose Smart Supply Chain?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "99.9987% Gas Reduction", desc: "From $14,500 to $0.018 per 10,000 products" },
              { title: "QR Code Verification", desc: "Scan to verify product authenticity instantly" },
              { title: "Tamper-Proof", desc: "Blockchain-secured audit trail" },
              { title: "21,000 TPS", desc: "1,400x faster than Ethereum mainnet" },
              { title: "Hybrid Storage", desc: "IPFS + Arbitrum for optimal cost" },
              { title: "Global Access", desc: "Verify from anywhere, anytime" },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Supply Chain?</h2>
          <p className="text-lg mb-8 opacity-90">Join businesses already saving 99.9987% on tracking costs</p>
          <Link href="/dashboard">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition">
              Get Started Free
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>© 2025 Smart Supply Chain. Built on Arbitrum Nova.</p>
        </div>
      </footer>
    </div>
  )
}
