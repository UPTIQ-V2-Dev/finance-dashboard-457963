import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getDashboardData, getPortfolioSummary, getRecentTransactions, getExpenseTrends } from './dashboard';
import { api } from '@/lib/api';

// Mock the API module
vi.mock('@/lib/api', () => ({
    api: {
        get: vi.fn()
    }
}));

// Mock the environment variable
vi.mock('@/lib/constants', () => ({
    // We'll control the mock data behavior in individual tests
}));

describe('Dashboard Service', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        // Reset environment variable mock
        vi.stubEnv('VITE_USE_MOCK_DATA', 'false');
    });

    describe('getDashboardData', () => {
        it('returns mock data when VITE_USE_MOCK_DATA is true', async () => {
            vi.stubEnv('VITE_USE_MOCK_DATA', 'true');

            const result = await getDashboardData();

            expect(result).toBeDefined();
            expect(result.portfolioSummary).toBeDefined();
            expect(result.accounts).toBeInstanceOf(Array);
            expect(result.recentTransactions).toBeInstanceOf(Array);
            expect(result.expenseTrends).toBeInstanceOf(Array);
        });

        it('calls API when mock data is disabled', async () => {
            const mockResponse = {
                data: { portfolioSummary: {}, accounts: [], recentTransactions: [], expenseTrends: [] }
            };
            vi.mocked(api.get).mockResolvedValue(mockResponse);

            await getDashboardData();

            expect(api.get).toHaveBeenCalledWith('/dashboard/overview');
        });

        it('returns API response data correctly', async () => {
            const expectedData = {
                portfolioSummary: { totalBalance: 50000 },
                accounts: [{ id: '1', name: 'Test Account' }],
                recentTransactions: [{ id: '1', description: 'Test Transaction' }],
                expenseTrends: [{ month: 'Jan', amount: 1000 }]
            };
            vi.mocked(api.get).mockResolvedValue({ data: expectedData });

            const result = await getDashboardData();

            expect(result).toEqual(expectedData);
        });
    });

    describe('getPortfolioSummary', () => {
        it('returns mock data when VITE_USE_MOCK_DATA is true', async () => {
            vi.stubEnv('VITE_USE_MOCK_DATA', 'true');

            const result = await getPortfolioSummary();

            expect(result).toBeDefined();
            expect(result.totalBalance).toBeDefined();
            expect(result.totalGains).toBeDefined();
        });

        it('calls correct API endpoint', async () => {
            const mockResponse = { data: { totalBalance: 100000, totalGains: 5000 } };
            vi.mocked(api.get).mockResolvedValue(mockResponse);

            await getPortfolioSummary();

            expect(api.get).toHaveBeenCalledWith('/dashboard/summary');
        });
    });

    describe('getRecentTransactions', () => {
        it('uses default limit of 5', async () => {
            const mockResponse = { data: { results: [] } };
            vi.mocked(api.get).mockResolvedValue(mockResponse);

            await getRecentTransactions();

            expect(api.get).toHaveBeenCalledWith('/dashboard/recent-transactions?limit=5');
        });

        it('uses custom limit when provided', async () => {
            const mockResponse = { data: { results: [] } };
            vi.mocked(api.get).mockResolvedValue(mockResponse);

            await getRecentTransactions(10);

            expect(api.get).toHaveBeenCalledWith('/dashboard/recent-transactions?limit=10');
        });

        it('returns results array from API response', async () => {
            const expectedTransactions = [{ id: '1', description: 'Test' }];
            const mockResponse = { data: { results: expectedTransactions } };
            vi.mocked(api.get).mockResolvedValue(mockResponse);

            const result = await getRecentTransactions();

            expect(result).toEqual(expectedTransactions);
        });
    });

    describe('getExpenseTrends', () => {
        it('uses default months of 6', async () => {
            const mockResponse = { data: [] };
            vi.mocked(api.get).mockResolvedValue(mockResponse);

            await getExpenseTrends();

            expect(api.get).toHaveBeenCalledWith('/dashboard/expense-trends?months=6');
        });

        it('uses custom months when provided', async () => {
            const mockResponse = { data: [] };
            vi.mocked(api.get).mockResolvedValue(mockResponse);

            await getExpenseTrends(12);

            expect(api.get).toHaveBeenCalledWith('/dashboard/expense-trends?months=12');
        });

        it('returns expense trends data', async () => {
            const expectedTrends = [{ month: 'Jan', amount: 2000, category: 'Total' }];
            const mockResponse = { data: expectedTrends };
            vi.mocked(api.get).mockResolvedValue(mockResponse);

            const result = await getExpenseTrends();

            expect(result).toEqual(expectedTrends);
        });
    });
});
