import { createConfig, http } from 'wagmi';
import { base, baseSepolia } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';

export const config = createConfig({
  chains: [base, baseSepolia],
  connectors: [
    injected({ target: 'metaMask' }),
    walletConnect({
      projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID || 'demo-project',
    }),
  ],
  transports: {
    [base.id]: http(),
    [baseSepolia.id]: http(),
  },
});

// USDC Contract Address on Base
export const USDC_CONTRACT = {
  [base.id]: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  [baseSepolia.id]: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
};

// Escrow Contract Address (placeholder - would be deployed)
export const ESCROW_CONTRACT = {
  [base.id]: '0x0000000000000000000000000000000000000000', // Replace with actual address
  [baseSepolia.id]: '0x0000000000000000000000000000000000000000', // Replace with actual address
};

// USDC ABI (simplified for transfers)
export const USDC_ABI = [
  {
    name: 'transfer',
    type: 'function',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
    stateMutability: 'nonpayable',
  },
  {
    name: 'approve',
    type: 'function',
    inputs: [
      { name: 'spender', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
    stateMutability: 'nonpayable',
  },
  {
    name: 'balanceOf',
    type: 'function',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    name: 'decimals',
    type: 'function',
    inputs: [],
    outputs: [{ name: '', type: 'uint8' }],
    stateMutability: 'view',
  },
] as const;

// Task Categories
export const TASK_CATEGORIES = [
  { id: 'research', name: 'Research', icon: '🔍', color: 'bg-blue-500' },
  { id: 'code', name: 'Code', icon: '💻', color: 'bg-green-500' },
  { id: 'design', name: 'Design', icon: '🎨', color: 'bg-purple-500' },
  { id: 'writing', name: 'Writing', icon: '✍️', color: 'bg-orange-500' },
  { id: 'data', name: 'Data Analysis', icon: '📊', color: 'bg-cyan-500' },
  { id: 'translation', name: 'Translation', icon: '🌐', color: 'bg-pink-500' },
];

// Platform fee (5%)
export const PLATFORM_FEE_PERCENT = 5;
