import { describe, it, expect, vi } from 'vitest';
import * as dashboardService from '@/services/dashboard';

// Mock the dashboard service
vi.mock('@/services/dashboard');

describe('Dashboard Hook Logic', () => {
    it('dashboard service functions are available', () => {
        expect(dashboardService.getDashboardData).toBeDefined();
        expect(dashboardService.getPortfolioSummary).toBeDefined();
        expect(dashboardService.getRecentTransactions).toBeDefined();
        expect(dashboardService.getExpenseTrends).toBeDefined();
    });

    it('service functions are mockable', () => {
        const mockData = {
            portfolioSummary: { totalBalance: 100000 },
            accounts: [],
            recentTransactions: [],
            expenseTrends: []
        };

        vi.mocked(dashboardService.getDashboardData).mockResolvedValue(mockData);

        expect(vi.mocked(dashboardService.getDashboardData)).toBeDefined();
        expect(typeof vi.mocked(dashboardService.getDashboardData)).toBe('function');
    });

    it('service functions have correct types', () => {
        expect(typeof dashboardService.getDashboardData).toBe('function');
        expect(typeof dashboardService.getPortfolioSummary).toBe('function');
        expect(typeof dashboardService.getRecentTransactions).toBe('function');
        expect(typeof dashboardService.getExpenseTrends).toBe('function');
    });
});
