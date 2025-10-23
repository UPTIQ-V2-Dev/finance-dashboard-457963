import type { DashboardData, PortfolioSummary, Account, Transaction, ExpenseTrend } from '@/types/dashboard';

export const testPortfolioSummary: PortfolioSummary = {
    totalBalance: 100000.0,
    totalGains: 5000.0,
    totalGainsPercentage: 5.26,
    monthlyChange: 1200.0,
    monthlyChangePercentage: 1.22
};

export const testAccounts: Account[] = [
    {
        id: 'acc1',
        name: 'Test Checking',
        type: 'CHECKING',
        balance: 5000.0,
        currency: 'USD',
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
    },
    {
        id: 'acc2',
        name: 'Test Savings',
        type: 'SAVINGS',
        balance: 15000.0,
        currency: 'USD',
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
    }
];

export const testTransactions: Transaction[] = [
    {
        id: 'tx1',
        accountId: 'acc1',
        amount: -50.0,
        type: 'EXPENSE',
        category: 'Food & Dining',
        description: 'Test restaurant',
        date: '2024-01-01T00:00:00Z',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
    },
    {
        id: 'tx2',
        accountId: 'acc2',
        amount: 1000.0,
        type: 'INCOME',
        category: 'Salary',
        description: 'Test salary',
        date: '2024-01-02T00:00:00Z',
        createdAt: '2024-01-02T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z'
    }
];

export const testExpenseTrends: ExpenseTrend[] = [
    { month: 'Jan', amount: 2000, category: 'Total' },
    { month: 'Feb', amount: 2200, category: 'Total' },
    { month: 'Mar', amount: 1800, category: 'Total' }
];

export const testDashboardData: DashboardData = {
    portfolioSummary: testPortfolioSummary,
    accounts: testAccounts,
    recentTransactions: testTransactions,
    expenseTrends: testExpenseTrends
};
