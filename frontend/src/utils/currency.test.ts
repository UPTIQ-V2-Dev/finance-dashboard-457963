import { describe, it, expect } from 'vitest';
import { formatCurrency, formatNumber, formatPercentage } from './currency';

describe('Currency Utils', () => {
    describe('formatCurrency', () => {
        it('formats positive amounts correctly', () => {
            expect(formatCurrency(1000)).toBe('$1,000.00');
            expect(formatCurrency(1234.56)).toBe('$1,234.56');
            expect(formatCurrency(0.99)).toBe('$0.99');
        });

        it('formats negative amounts correctly', () => {
            expect(formatCurrency(-1000)).toBe('-$1,000.00');
            expect(formatCurrency(-1234.56)).toBe('-$1,234.56');
        });

        it('formats zero correctly', () => {
            expect(formatCurrency(0)).toBe('$0.00');
        });

        it('handles large numbers correctly', () => {
            expect(formatCurrency(1000000)).toBe('$1,000,000.00');
            expect(formatCurrency(1000000.99)).toBe('$1,000,000.99');
        });

        it('uses custom currency when provided', () => {
            expect(formatCurrency(1000, 'EUR')).toBe('€1,000.00');
            expect(formatCurrency(1000, 'GBP')).toBe('£1,000.00');
        });

        it('maintains decimal precision', () => {
            expect(formatCurrency(1234.5)).toBe('$1,234.50');
            expect(formatCurrency(1234.1)).toBe('$1,234.10');
            expect(formatCurrency(1234)).toBe('$1,234.00');
        });
    });

    describe('formatNumber', () => {
        it('formats integers without decimals', () => {
            expect(formatNumber(1000)).toBe('1,000');
            expect(formatNumber(1234)).toBe('1,234');
        });

        it('formats decimals with appropriate precision', () => {
            expect(formatNumber(1234.56)).toBe('1,234.56');
            expect(formatNumber(1234.5)).toBe('1,234.5');
        });

        it('handles zero correctly', () => {
            expect(formatNumber(0)).toBe('0');
        });

        it('handles negative numbers', () => {
            expect(formatNumber(-1234.56)).toBe('-1,234.56');
        });

        it('limits decimal places to 2', () => {
            expect(formatNumber(1234.56789)).toBe('1,234.57');
        });
    });

    describe('formatPercentage', () => {
        it('formats positive percentages with + sign', () => {
            expect(formatPercentage(5.25)).toBe('+5.25%');
            expect(formatPercentage(10)).toBe('+10.00%');
            expect(formatPercentage(0.5)).toBe('+0.50%');
        });

        it('formats negative percentages with - sign', () => {
            expect(formatPercentage(-5.25)).toBe('-5.25%');
            expect(formatPercentage(-10)).toBe('-10.00%');
        });

        it('formats zero correctly', () => {
            expect(formatPercentage(0)).toBe('+0.00%');
        });

        it('maintains 2 decimal places', () => {
            expect(formatPercentage(5)).toBe('+5.00%');
            expect(formatPercentage(5.1)).toBe('+5.10%');
            expect(formatPercentage(5.12345)).toBe('+5.12%');
        });

        it('handles very small numbers', () => {
            expect(formatPercentage(0.01)).toBe('+0.01%');
            expect(formatPercentage(-0.01)).toBe('-0.01%');
        });

        it('handles large numbers', () => {
            expect(formatPercentage(150.5)).toBe('+150.50%');
            expect(formatPercentage(-150.5)).toBe('-150.50%');
        });
    });
});
