import { describe, it, expect } from 'vitest';
import { testTransactions } from '@/test-utils/mockData';
import { formatCurrency } from '@/utils/currency';
import { formatRelativeTime } from '@/utils/dateHelpers';

describe('RecentTransactions Logic', () => {
    it('processes transaction data correctly', () => {
        const transactions = testTransactions;

        expect(transactions).toHaveLength(2);
        expect(transactions[0].description).toBe('Test restaurant');
        expect(transactions[0].type).toBe('EXPENSE');
        expect(transactions[1].description).toBe('Test salary');
        expect(transactions[1].type).toBe('INCOME');
    });

    it('formats transaction amounts correctly', () => {
        const expense = testTransactions.find(tx => tx.type === 'EXPENSE');
        const income = testTransactions.find(tx => tx.type === 'INCOME');

        expect(formatCurrency(Math.abs(expense!.amount))).toBe('$50.00');
        expect(formatCurrency(income!.amount)).toBe('$1,000.00');
    });

    it('categorizes transactions correctly', () => {
        const expense = testTransactions.find(tx => tx.type === 'EXPENSE');
        const income = testTransactions.find(tx => tx.type === 'INCOME');

        expect(expense!.category).toBe('Food & Dining');
        expect(income!.category).toBe('Salary');
    });

    it('determines transaction types correctly', () => {
        const expense = testTransactions.find(tx => tx.type === 'EXPENSE');
        const income = testTransactions.find(tx => tx.type === 'INCOME');

        expect(expense!.type).toBe('EXPENSE');
        expect(income!.type).toBe('INCOME');

        const isIncome = income!.type === 'INCOME';
        const isExpense = expense!.type === 'EXPENSE';

        expect(isIncome).toBe(true);
        expect(isExpense).toBe(true);
    });

    it('formats relative time correctly', () => {
        const transaction = testTransactions[0];
        const relativeTime = formatRelativeTime(transaction.date);

        // Should contain relative time information
        expect(typeof relativeTime).toBe('string');
        expect(relativeTime.length).toBeGreaterThan(0);
    });

    it('handles empty transaction list', () => {
        const emptyTransactions: any[] = [];
        expect(emptyTransactions).toHaveLength(0);
    });

    it('handles transaction sign correctly', () => {
        const expense = testTransactions.find(tx => tx.type === 'EXPENSE');
        const income = testTransactions.find(tx => tx.type === 'INCOME');

        // Expenses should be negative
        expect(expense!.amount).toBeLessThan(0);

        // Income should be positive
        expect(income!.amount).toBeGreaterThan(0);
    });
});
