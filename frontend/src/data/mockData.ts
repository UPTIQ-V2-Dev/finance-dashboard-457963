import type { PaginatedResponse } from '@/types/api';
import type { AuthResponse, User } from '@/types/user';
import type { DashboardData, PortfolioSummary, Account, Transaction, ExpenseTrend } from '@/types/dashboard';

export const mockUser: User = {
    id: 1,
    email: 'user@example.com',
    name: 'John Doe',
    role: 'USER',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};

export const mockAdminUser: User = {
    id: 2,
    email: 'admin@example.com',
    name: 'Jane Smith',
    role: 'ADMIN',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};

export const mockUsers: User[] = [mockUser, mockAdminUser];

export const mockAuthResponse: AuthResponse = {
    user: mockUser,
    tokens: {
        access: {
            token: 'mock-access-token',
            expires: new Date(Date.now() + 15 * 60 * 1000).toISOString()
        },
        refresh: {
            token: 'mock-refresh-token',
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        }
    }
};

export const mockPaginatedUsers: PaginatedResponse<User> = {
    results: mockUsers,
    page: 1,
    limit: 10,
    totalPages: 1,
    totalResults: 2
};

// Financial Dashboard Mock Data
export const mockPortfolioSummary: PortfolioSummary = {
    totalBalance: 125750.5,
    totalGains: 8750.25,
    totalGainsPercentage: 7.48,
    monthlyChange: 2150.75,
    monthlyChangePercentage: 1.74
};

export const mockAccounts: Account[] = [
    {
        id: '1',
        name: 'Main Checking',
        type: 'CHECKING',
        balance: 12500.0,
        currency: 'USD',
        isActive: true,
        createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '2',
        name: 'Emergency Savings',
        type: 'SAVINGS',
        balance: 25000.0,
        currency: 'USD',
        isActive: true,
        createdAt: new Date(Date.now() - 300 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '3',
        name: 'Investment Portfolio',
        type: 'INVESTMENT',
        balance: 85750.5,
        currency: 'USD',
        isActive: true,
        createdAt: new Date(Date.now() - 200 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '4',
        name: 'Credit Card',
        type: 'CREDIT',
        balance: -2500.0,
        currency: 'USD',
        isActive: true,
        createdAt: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString()
    }
];

export const mockTransactions: Transaction[] = [
    {
        id: '1',
        accountId: '1',
        amount: -45.5,
        type: 'EXPENSE',
        category: 'Food & Dining',
        description: 'Restaurant dinner',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '2',
        accountId: '2',
        amount: 2500.0,
        type: 'INCOME',
        category: 'Salary',
        description: 'Monthly salary deposit',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '3',
        accountId: '1',
        amount: -120.0,
        type: 'EXPENSE',
        category: 'Transportation',
        description: 'Gas station',
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '4',
        accountId: '1',
        amount: -85.25,
        type: 'EXPENSE',
        category: 'Shopping',
        description: 'Online purchase',
        date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '5',
        accountId: '3',
        amount: 150.75,
        type: 'INCOME',
        category: 'Investment',
        description: 'Dividend payment',
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    }
];

export const mockExpenseTrends: ExpenseTrend[] = [
    { month: 'Jan', amount: 2800, category: 'Total' },
    { month: 'Feb', amount: 3200, category: 'Total' },
    { month: 'Mar', amount: 2950, category: 'Total' },
    { month: 'Apr', amount: 3400, category: 'Total' },
    { month: 'May', amount: 3100, category: 'Total' },
    { month: 'Jun', amount: 3750, category: 'Total' }
];

export const mockDashboardData: DashboardData = {
    portfolioSummary: mockPortfolioSummary,
    accounts: mockAccounts,
    recentTransactions: mockTransactions.slice(0, 5),
    expenseTrends: mockExpenseTrends
};
