import { useQuery } from '@tanstack/react-query';
import { getDashboardData, getPortfolioSummary, getRecentTransactions, getExpenseTrends } from '@/services/dashboard';

export const useDashboardData = () => {
    return useQuery({
        queryKey: ['dashboard'],
        queryFn: getDashboardData,
        staleTime: 5 * 60 * 1000 // 5 minutes
    });
};

export const usePortfolioSummary = () => {
    return useQuery({
        queryKey: ['portfolio-summary'],
        queryFn: getPortfolioSummary,
        staleTime: 5 * 60 * 1000
    });
};

export const useRecentTransactions = (limit = 5) => {
    return useQuery({
        queryKey: ['recent-transactions', limit],
        queryFn: () => getRecentTransactions(limit),
        staleTime: 2 * 60 * 1000 // 2 minutes
    });
};

export const useExpenseTrends = (months = 6) => {
    return useQuery({
        queryKey: ['expense-trends', months],
        queryFn: () => getExpenseTrends(months),
        staleTime: 10 * 60 * 1000 // 10 minutes
    });
};
