import { Wallet, CreditCard, PiggyBank, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/utils/currency';
import type { Account } from '@/types/dashboard';
import { cn } from '@/lib/utils';

interface AccountCardsProps {
    accounts: Account[];
}

const getAccountIcon = (type: Account['type']) => {
    switch (type) {
        case 'CHECKING':
            return Wallet;
        case 'SAVINGS':
            return PiggyBank;
        case 'CREDIT':
            return CreditCard;
        case 'INVESTMENT':
            return TrendingUp;
        default:
            return Wallet;
    }
};

const getAccountTypeLabel = (type: Account['type']) => {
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

const getAccountVariant = (type: Account['type']) => {
    switch (type) {
        case 'CHECKING':
            return 'default';
        case 'SAVINGS':
            return 'secondary';
        case 'CREDIT':
            return 'destructive';
        case 'INVESTMENT':
            return 'outline';
        default:
            return 'default';
    }
};

export const AccountCards = ({ accounts }: AccountCardsProps) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Accounts Overview</CardTitle>
                <CardDescription>Your financial accounts at a glance</CardDescription>
            </CardHeader>
            <CardContent>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    {accounts.map(account => {
                        const Icon = getAccountIcon(account.type);
                        const isNegativeBalance = account.balance < 0;

                        return (
                            <div
                                key={account.id}
                                className='rounded-lg border p-4 transition-colors hover:bg-accent/5'
                            >
                                <div className='flex items-start justify-between'>
                                    <div className='flex items-center gap-3'>
                                        <div
                                            className={cn(
                                                'rounded-md p-2',
                                                account.type === 'CHECKING' &&
                                                    'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
                                                account.type === 'SAVINGS' &&
                                                    'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400',
                                                account.type === 'CREDIT' &&
                                                    'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400',
                                                account.type === 'INVESTMENT' &&
                                                    'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400'
                                            )}
                                        >
                                            <Icon className='h-4 w-4' />
                                        </div>
                                        <div>
                                            <h4 className='text-sm font-medium'>{account.name}</h4>
                                            <Badge
                                                variant={getAccountVariant(account.type)}
                                                className='text-xs'
                                            >
                                                {getAccountTypeLabel(account.type)}
                                            </Badge>
                                        </div>
                                    </div>

                                    <div className='text-right'>
                                        <p
                                            className={cn(
                                                'text-lg font-semibold',
                                                isNegativeBalance ? 'text-red-600' : 'text-foreground'
                                            )}
                                        >
                                            {formatCurrency(account.balance)}
                                        </p>
                                        <p className='text-xs text-muted-foreground'>{account.currency}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
};
