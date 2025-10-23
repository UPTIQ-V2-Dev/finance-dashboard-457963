import { describe, it, expect } from 'vitest';
import { testPortfolioSummary } from '@/test-utils/mockData';
import { formatCurrency, formatPercentage } from '@/utils/currency';

describe('PortfolioSummary Logic', () => {
    it('formats currency values correctly', () => {
        const { totalBalance, totalGains, monthlyChange } = testPortfolioSummary;

        expect(formatCurrency(totalBalance)).toBe('$100,000.00');
        expect(formatCurrency(totalGains)).toBe('$5,000.00');
        expect(formatCurrency(monthlyChange)).toBe('$1,200.00');
    });

    it('formats percentage values correctly', () => {
        const { totalGainsPercentage, monthlyChangePercentage } = testPortfolioSummary;

        expect(formatPercentage(totalGainsPercentage)).toBe('+5.26%');
        expect(formatPercentage(monthlyChangePercentage)).toBe('+1.22%');
    });

    it('determines positive gains correctly', () => {
        const isPositiveGains = testPortfolioSummary.totalGains >= 0;
        const isPositiveMonthly = testPortfolioSummary.monthlyChange >= 0;

        expect(isPositiveGains).toBe(true);
        expect(isPositiveMonthly).toBe(true);
    });

    it('handles negative values correctly', () => {
        const negativeGains = -2000;
        const isNegative = negativeGains < 0;

        expect(isNegative).toBe(true);
        expect(formatCurrency(Math.abs(negativeGains))).toBe('$2,000.00');
        expect(formatPercentage(-2.5)).toBe('-2.50%');
    });

    it('handles zero values correctly', () => {
        expect(formatCurrency(0)).toBe('$0.00');
        expect(formatPercentage(0)).toBe('+0.00%');
    });
});
