export interface PortfolioSummary {
    totalBalance: number;
    totalGains: number;
    totalGainsPercentage: number;
    monthlyChange: number;
    monthlyChangePercentage: number;
}

export interface Account {
    id: string;
    name: string;
    type: AccountType;
    balance: number;
    currency: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export type AccountType = 'CHECKING' | 'SAVINGS' | 'CREDIT' | 'INVESTMENT';

export interface Transaction {
    id: string;
    accountId: string;
    amount: number;
    type: TransactionType;
    category: string;
    description: string;
    date: string;
    createdAt: string;
    updatedAt: string;
}

export type TransactionType = 'INCOME' | 'EXPENSE' | 'TRANSFER';

export interface ExpenseTrend {
    month: string;
    amount: number;
    category: string;
}

export interface DashboardData {
    portfolioSummary: PortfolioSummary;
    accounts: Account[];
    recentTransactions: Transaction[];
    expenseTrends: ExpenseTrend[];
}
