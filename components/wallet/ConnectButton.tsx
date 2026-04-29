'use client'

import { ConnectButton as RainbowConnectButton } from '@rainbow-me/rainbowkit'

export function ConnectButton() {
    return (
        <RainbowConnectButton.Custom>
            {({
                account,
                chain,
                openAccountModal,
                openChainModal,
                openConnectModal,
                mounted,
            }) => {
                const ready = mounted
                const connected = ready && account && chain

                return (
                    <div
                        {...(!ready && {
                            'aria-hidden': true,
                            style: {
                                opacity: 0,
                                pointerEvents: 'none',
                                userSelect: 'none',
                            },
                        })}
                    >
                        {(() => {
                            if (!connected) {
                                return (
                                    <button
                                        onClick={openConnectModal}
                                        type="button"
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                                    >
                                        Connect Wallet
                                    </button>
                                )
                            }

                            if (chain.unsupported) {
                                return (
                                    <button
                                        onClick={openChainModal}
                                        type="button"
                                        className="bg-red-600 text-white px-4 py-2 rounded-lg"
                                    >
                                        Wrong network
                                    </button>
                                )
                            }

                            return (
                                <div className="flex gap-2">
                                    <button
                                        onClick={openChainModal}
                                        type="button"
                                        className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm"
                                    >
                                        {chain.name}
                                    </button>
                                    <button
                                        onClick={openAccountModal}
                                        type="button"
                                        className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm"
                                    >
                                        {account.displayName}
                                    </button>
                                </div>
                            )
                        })()}
                    </div>
                )
            }}
        </RainbowConnectButton.Custom>
    )
}