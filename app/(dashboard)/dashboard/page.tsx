'use client'

import { useState, useEffect } from 'react'
import { useAccount, useContractRead } from 'wagmi'
import { CONTRACT_ADDRESS, SMART_SUPPLY_CHAIN_ABI } from '@/lib/contract/config'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Package, Truck, TrendingUp, DollarSign, QrCode, Upload, Clock, ShieldCheck } from 'lucide-react'
import { BatchForm } from '@/components/batches/BatchForm'
import { BatchList } from '@/components/batches/BatchList'
import { toast } from 'sonner'
import Link from 'next/link'

export default function DashboardPage() {
    const { address, isConnected } = useAccount()
    const [showCreateModal, setShowCreateModal] = useState(false)
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalBatches: 0,
        totalSavings: 0,
        verificationRate: 99.99
    })

    // Read total batches from contract
    const { data: batchCounter } = useContractRead({
        address: CONTRACT_ADDRESS,
        abi: SMART_SUPPLY_CHAIN_ABI,
        functionName: 'batchCounter',
        watch: true,
    })

    useEffect(() => {
        if (batchCounter) {
            setStats(prev => ({ ...prev, totalBatches: Number(batchCounter) }))
        }
    }, [batchCounter])

    const statCards = [
        { title: "Total Products", value: stats.totalProducts.toLocaleString(), icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
        { title: "Total Batches", value: stats.totalBatches.toLocaleString(), icon: Truck, color: "text-green-600", bg: "bg-green-50" },
        { title: "Gas Saved", value: `$${stats.totalSavings.toLocaleString()}`, icon: DollarSign, color: "text-purple-600", bg: "bg-purple-50" },
        { title: "Verification Rate", value: `${stats.verificationRate}%`, icon: ShieldCheck, color: "text-orange-600", bg: "bg-orange-50" },
    ]

    if (!isConnected) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Card className="max-w-md w-full text-center p-8">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="w-10 h-10 text-blue-600" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Connect Your Wallet</h2>
                    <p className="text-gray-600 mb-6">Please connect your wallet to access the manufacturer dashboard.</p>
                    <Button className="w-full">Connect Wallet</Button>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container-custom py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Manufacturer Dashboard</h1>
                    <p className="text-gray-600 mt-1">Manage your supply chain on the blockchain</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {statCards.map((stat, idx) => (
                        <Card key={idx} className="card-hover">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-500">{stat.title}</p>
                                        <p className="text-2xl font-bold mt-1">{stat.value}</p>
                                    </div>
                                    <div className={`${stat.bg} p-3 rounded-xl`}>
                                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Recent Batches</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <BatchList />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <Button onClick={() => setShowCreateModal(true)} className="w-full">
                                <Upload className="w-4 h-4 mr-2" />
                                Create New Batch
                            </Button>
                            <Link href="/batches">
                                <Button variant="outline" className="w-full">
                                    <Package className="w-4 h-4 mr-2" />
                                    View All Batches
                                </Button>
                            </Link>
                            <Link href="/verify">
                                <Button variant="outline" className="w-full">
                                    <QrCode className="w-4 h-4 mr-2" />
                                    Test Verification
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Activity */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="w-5 h-5" />
                            Recent Activity
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map((_, idx) => (
                                <div key={idx} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                        <Truck className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">Batch #{idx + 1} Created</p>
                                        <p className="text-sm text-gray-500">10,000 products • 0.018 gas cost</p>
                                    </div>
                                    <span className="text-sm text-gray-400">2 min ago</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Create Batch Modal */}
            {showCreateModal && (
                <BatchForm onClose={() => setShowCreateModal(false)} onSuccess={() => {
                    setShowCreateModal(false)
                    toast.success('Batch created successfully!')
                }} />
            )}
        </div>
    )
}