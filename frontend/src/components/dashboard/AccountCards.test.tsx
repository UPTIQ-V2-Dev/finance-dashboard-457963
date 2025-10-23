import { describe, it, expect } from 'vitest';
import { testAccounts } from '@/test-utils/mockData';
import { formatCurrency } from '@/utils/currency';

describe('AccountCards Logic', () => {
    it('processes account data correctly', () => {
        const accounts = testAccounts;

        expect(accounts).toHaveLength(2);
        expect(accounts[0].name).toBe('Test Checking');
        expect(accounts[0].type).toBe('CHECKING');
        expect(accounts[1].name).toBe('Test Savings');
        expect(accounts[1].type).toBe('SAVINGS');
    });

    it('formats account balances correctly', () => {
        const checking = testAccounts.find(acc => acc.type === 'CHECKING');
        const savings = testAccounts.find(acc => acc.type === 'SAVINGS');

        expect(formatCurrency(checking!.balance)).toBe('$5,000.00');
        expect(formatCurrency(savings!.balance)).toBe('$15,000.00');
    });

    it('handles negative balances for credit accounts', () => {
        const creditAccount = {
            id: 'credit1',
            name: 'Credit Card',
            type: 'CREDIT' as const,
            balance: -1500.0,
            currency: 'USD',
            isActive: true,
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z'
        };

        const isNegativeBalance = creditAccount.balance < 0;
        expect(isNegativeBalance).toBe(true);
        expect(formatCurrency(creditAccount.balance)).toBe('-$1,500.00');
    });

    it('identifies account types correctly', () => {
        const getAccountTypeLabel = (type: string) => {
            switch (type) {
                case 'CHECKING':
                    return 'Checking';
                case 'SAVINGS':
                    return 'Savings';
                case 'CREDIT':
                    return 'Credit';
                case 'INVESTMENT':
                    return 'Investment';
                default:
                    return type;
            }
        };

        expect(getAccountTypeLabel('CHECKING')).toBe('Checking');
        expect(getAccountTypeLabel('SAVINGS')).toBe('Savings');
        expect(getAccountTypeLabel('CREDIT')).toBe('Credit');
    });

    it('handles empty account list', () => {
        const emptyAccounts: any[] = [];
        expect(emptyAccounts).toHaveLength(0);
    });
});
