import { ArrowUpRight, ArrowDownLeft, MoreHorizontal } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/utils/currency';
import { formatRelativeTime } from '@/utils/dateHelpers';
import type { Transaction } from '@/types/dashboard';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface RecentTransactionsProps {
    transactions: Transaction[];
}

const getCategoryColor = (category: string) => {
    const colors = {
        'Food & Dining': 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300',
        'Transportation': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
        'Shopping': 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
        'Salary': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
        'Investment': 'bg-teal-100 text-teal-800 dark:bg-teal-900/20 dark:text-teal-300',
        'Utilities': 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    };
    return (
        colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    );
};

export const RecentTransactions = ({ transactions }: RecentTransactionsProps) => {
    return (
        <Card>
            <CardHeader className='flex flex-row items-center justify-between'>
                <div>
                    <CardTitle>Recent Transactions</CardTitle>
                    <CardDescription>Your latest financial activity</CardDescription>
                </div>
                <Button
                    variant='outline'
                    size='sm'
                    asChild
                >
                    <Link to='/transactions'>View All</Link>
                </Button>
            </CardHeader>
            <CardContent>
                <div className='space-y-4'>
                    {transactions.map(transaction => (
                        <div
                            key={transaction.id}
                            className='flex items-center justify-between p-3 rounded-lg hover:bg-accent/5 transition-colors'
                        >
                            <div className='flex items-center gap-3'>
                                <div
                                    className={cn(
                                        'rounded-full p-2',
                                        transaction.type === 'INCOME'
                                            ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400'
                                            : 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                                    )}
                                >
                                    {transaction.type === 'INCOME' ? (
                                        <ArrowDownLeft className='h-4 w-4' />
                                    ) : (
                                        <ArrowUpRight className='h-4 w-4' />
                                    )}
                                </div>

                                <div className='flex-1'>
                                    <div className='flex items-center gap-2'>
                                        <p className='text-sm font-medium'>{transaction.description}</p>
                                        <Badge
                                            variant='outline'
                                            className={getCategoryColor(transaction.category)}
                                        >
                                            {transaction.category}
                                        </Badge>
                                    </div>
                                    <p className='text-xs text-muted-foreground'>
                                        {formatRelativeTime(transaction.date)}
                                    </p>
                                </div>
                            </div>

                            <div className='flex items-center gap-2'>
                                <p
                                    className={cn(
                                        'text-sm font-semibold',
                                        transaction.type === 'INCOME' ? 'text-green-600' : 'text-red-600'
                                    )}
                                >
                                    {transaction.type === 'INCOME' ? '+' : ''}
                                    {formatCurrency(Math.abs(transaction.amount))}
                                </p>

                                <Button
                                    variant='ghost'
                                    size='icon'
                                    className='h-8 w-8'
                                >
                                    <MoreHorizontal className='h-4 w-4' />
                                </Button>
                            </div>
                        </div>
                    ))}

                    {transactions.length === 0 && (
                        <div className='text-center py-8 text-muted-foreground'>
                            <p className='text-sm'>No recent transactions</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};
