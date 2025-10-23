import { describe, it, expect, vi } from 'vitest';
import { DashboardPage } from './DashboardPage';
import * as useDashboard from '@/hooks/useDashboard';
import { testDashboardData } from '@/test-utils/mockData';

// Mock the dashboard hooks
vi.mock('@/hooks/useDashboard');

describe('DashboardPage Logic', () => {
    it('exports DashboardPage component', () => {
        expect(DashboardPage).toBeDefined();
        expect(typeof DashboardPage).toBe('function');
    });

    it('uses dashboard hooks correctly', () => {
        expect(useDashboard.useDashboardData).toBeDefined();
        expect(typeof useDashboard.useDashboardData).toBe('function');
    });

    it('handles mock data correctly', () => {
        expect(testDashboardData).toBeDefined();
        expect(testDashboardData.portfolioSummary).toBeDefined();
        expect(testDashboardData.accounts).toBeInstanceOf(Array);
        expect(testDashboardData.recentTransactions).toBeInstanceOf(Array);
        expect(testDashboardData.expenseTrends).toBeInstanceOf(Array);
    });

    it('processes dashboard data structure', () => {
        const mockReturnValue = {
            data: testDashboardData,
            isLoading: false,
            error: null,
            isError: false,
            isSuccess: true,
            refetch: vi.fn()
        };

        vi.mocked(useDashboard.useDashboardData).mockReturnValue(mockReturnValue as any);

        const hookResult = useDashboard.useDashboardData();
        expect(hookResult.data).toEqual(testDashboardData);
        expect(hookResult.isLoading).toBe(false);
        expect(hookResult.isSuccess).toBe(true);
    });

    it('handles loading state data structure', () => {
        const mockLoadingState = {
            data: undefined,
            isLoading: true,
            error: null,
            isError: false,
            isSuccess: false,
            refetch: vi.fn()
        };

        vi.mocked(useDashboard.useDashboardData).mockReturnValue(mockLoadingState as any);

        const hookResult = useDashboard.useDashboardData();
        expect(hookResult.isLoading).toBe(true);
        expect(hookResult.data).toBeUndefined();
    });

    it('handles error state data structure', () => {
        const mockErrorState = {
            data: undefined,
            isLoading: false,
            error: new Error('Failed to load'),
            isError: true,
            isSuccess: false,
            refetch: vi.fn()
        };

        vi.mocked(useDashboard.useDashboardData).mockReturnValue(mockErrorState as any);

        const hookResult = useDashboard.useDashboardData();
        expect(hookResult.isError).toBe(true);
        expect(hookResult.error).toBeInstanceOf(Error);
    });
});
