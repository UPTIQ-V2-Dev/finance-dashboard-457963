import { api } from '@/lib/api';
import type { DashboardData, PortfolioSummary, Transaction, ExpenseTrend } from '@/types/dashboard';
import { mockDashboardData, mockPortfolioSummary, mockTransactions, mockExpenseTrends } from '@/data/mockData';

export const getDashboardData = async (): Promise<DashboardData> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return new Promise(resolve => {
            setTimeout(() => resolve(mockDashboardData), 500);
        });
    }

    const response = await api.get('/dashboard/overview');
    return response.data;
};

export const getPortfolioSummary = async (): Promise<PortfolioSummary> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return new Promise(resolve => {
            setTimeout(() => resolve(mockPortfolioSummary), 300);
        });
    }

    const response = await api.get('/dashboard/summary');
    return response.data;
};

export const getRecentTransactions = async (limit = 5): Promise<Transaction[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return new Promise(resolve => {
            setTimeout(() => resolve(mockTransactions.slice(0, limit)), 400);
        });
    }

    const response = await api.get(`/dashboard/recent-transactions?limit=${limit}`);
    return response.data.results;
};

export const getExpenseTrends = async (months = 6): Promise<ExpenseTrend[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return new Promise(resolve => {
            setTimeout(() => resolve(mockExpenseTrends.slice(-months)), 350);
        });
    }

    const response = await api.get(`/dashboard/expense-trends?months=${months}`);
    return response.data;
};
