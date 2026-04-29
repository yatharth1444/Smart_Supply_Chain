export const SMART_SUPPLY_CHAIN_ABI = [
    {
        inputs: [
            { name: "_merkleRoot", type: "bytes32" },
            { name: "_ipfsCid", type: "string" },
            { name: "_productCount", type: "uint256" }
        ],
        name: "createBatch",
        outputs: [{ name: "", type: "uint256" }],
        stateMutability: "nonpayable",
        type: "function"
    },
    {
        inputs: [
            { name: "_batchId", type: "uint256" },
            { name: "_proof", type: "bytes32[]" },
            { name: "_leafHash", type: "bytes32" },
            { name: "_index", type: "uint256" }
        ],
        name: "verifyProduct",
        outputs: [{ name: "", type: "bool" }],
        stateMutability: "view",
        type: "function"
    },
    {
        inputs: [{ name: "_batchId", type: "uint256" }],
        name: "getBatchDetails",
        outputs: [
            { name: "merkleRoot", type: "bytes32" },
            { name: "ipfsCid", type: "string" },
            { name: "manufacturer", type: "address" },
            { name: "status", type: "uint8" },
            { name: "productCount", type: "uint256" },
            { name: "totalTransfers", type: "uint256" },
            { name: "timestamp", type: "uint256" }
        ],
        stateMutability: "view",
        type: "function"
    },
    {
        inputs: [],
        name: "batchCounter",
        outputs: [{ name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function"
    },
    {
        inputs: [{ name: "_batchId", type: "uint256" }],
        name: "updateBatchStatus",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function"
    },
    {
        anonymous: false,
        inputs: [
            { indexed: true, name: "batchId", type: "uint256" },
            { indexed: false, name: "merkleRoot", type: "bytes32" },
            { indexed: false, name: "ipfsCid", type: "string" },
            { indexed: false, name: "productCount", type: "uint256" }
        ],
        name: "BatchCreated",
        type: "event"
    }
] as const