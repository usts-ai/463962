export interface Contract {
  id: string;
  name: string;
  type: string;
  deploymentDate: string;
  status: 'active' | 'pending' | 'failed';
  transactions: number;
  volume: number;
  address: string;
}

export interface Stats {
  totalContracts: number;
  activeContracts: number;
  totalVolume: number;
  dailyTransactions: number;
}

export interface ChartData {
  label: string;
  data: number[];
}

export const contractsData: Contract[] = [
  {
    id: '1',
    name: 'TokenSOL-X',
    type: 'ERC-20-like',
    deploymentDate: '12/08/2025',
    status: 'active',
    transactions: 1243,
    volume: 45678,
    address: '8xj4M9JEqG3xZ7KpM...',
  },
  {
    id: '2',
    name: 'NFT Collection Alpha',
    type: 'NFT',
    deploymentDate: '28/08/2025',
    status: 'active',
    transactions: 876,
    volume: 12450,
    address: '3dF6Q8rJnVp2sT7L...',
  },
  {
    id: '3',
    name: 'DeFi Staking',
    type: 'Staking',
    deploymentDate: '01/09/2025',
    status: 'pending',
    transactions: 0,
    volume: 0,
    address: '7bR2P5qTxHgK9mZ3...',
  },
  {
    id: '4',
    name: 'Governance DAO',
    type: 'DAO',
    deploymentDate: '25/08/2025',
    status: 'active',
    transactions: 532,
    volume: 9876,
    address: '4jK8L1pWxZq3rV5D...',
  },
  {
    id: '5',
    name: 'DEX Exchange',
    type: 'Exchange',
    deploymentDate: '02/09/2025',
    status: 'failed',
    transactions: 0,
    volume: 0,
    address: '5mN9B3cXsV2jP7R1...',
  }
];

export const statsData: Stats = {
  totalContracts: 127,
  activeContracts: 98,
  totalVolume: 1245000,
  dailyTransactions: 3567,
};

export const transactionChartData: ChartData = {
  label: 'Transactions',
  data: [1200, 1900, 3000, 5000, 4800, 3800, 6000, 7200, 8400, 7800, 9500, 11000],
};

export const volumeChartData: ChartData = {
  label: 'Volume (SOL)',
  data: [5000, 12000, 18000, 25000, 30000, 28000, 35000, 42000, 38000, 45000, 52000, 60000],
};

export const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

export const contractTemplates = [
  { id: '1', name: 'Token Standard SPL', description: 'Créez un token standard sur Solana compatible avec les wallets et échanges.' },
  { id: '2', name: 'Collection NFT', description: 'Déployez une collection complète de NFTs avec métadonnées personnalisables.' },
  { id: '3', name: 'Contrat de Staking', description: 'Mettez en place un système de staking avec récompenses automatisées.' },
  { id: '4', name: 'DAO Governance', description: 'Créez un système de gouvernance décentralisée avec votes et propositions.' },
  { id: '5', name: 'Contrat DeFi', description: 'Déployez des solutions DeFi comme prêts, emprunts ou yield farming.' },
  { id: '6', name: 'Marketplace', description: 'Créez une place de marché pour échanger des tokens ou des NFTs.' },
];
