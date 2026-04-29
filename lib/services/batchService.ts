import { MerkleTree } from 'merkletreejs'
import keccak256 from 'keccak256'

export interface Product {
    sku: string
    name: string
    manufacturer: string
    manufactureDate: string
    expiryDate?: string
    batchNumber?: string
}

export interface BatchResult {
    merkleRoot: string
    ipfsCid: string
    productCount: number
    products: Product[]
}

export const batchService = {
    async processCSV(file: File): Promise<BatchResult> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader()

            reader.onload = async (e) => {
                try {
                    const text = e.target?.result as string
                    const lines = text.split('\n')
                    const headers = lines[0].split(',')

                    const products: Product[] = []

                    for (let i = 1; i < lines.length && i < 10001; i++) {
                        const values = lines[i].split(',')
                        if (values.length < 4) continue

                        products.push({
                            sku: values[0].trim(),
                            name: values[1].trim(),
                            manufacturer: values[2].trim(),
                            manufactureDate: values[3].trim(),
                            expiryDate: values[4]?.trim(),
                            batchNumber: `BATCH-${Date.now()}-${i}`,
                        })
                    }

                    if (products.length === 0) {
                        reject(new Error('No valid products found in CSV'))
                        return
                    }

                    // Generate Merkle Tree
                    const leaves = products.map(p => keccak256(JSON.stringify(p)))
                    const tree = new MerkleTree(leaves, keccak256, { sortPairs: true })
                    const merkleRoot = `0x${tree.getRoot().toString('hex')}`

                    // Simulate IPFS upload (replace with actual Pinata upload)
                    const mockCid = `Qm${Math.random().toString(36).substring(2, 15)}`

                    resolve({
                        merkleRoot,
                        ipfsCid: mockCid,
                        productCount: products.length,
                        products,
                    })
                } catch (error) {
                    reject(error)
                }
            }

            reader.onerror = () => reject(new Error('Failed to read file'))
            reader.readAsText(file)
        })
    },

    async uploadToIPFS(data: any): Promise<string> {
        // Implement actual Pinata upload here
        const response = await fetch('/api/ipfs/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })
        const result = await response.json()
        return result.cid
    },
}