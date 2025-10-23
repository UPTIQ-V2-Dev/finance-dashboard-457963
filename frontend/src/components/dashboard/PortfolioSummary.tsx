import { TrendingUp, TrendingDown, DollarSign, Percent } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatPercentage } from '@/utils/currency';
import type { PortfolioSummary as PortfolioSummaryType } from '@/types/dashboard';
import { cn } from '@/lib/utils';

interface PortfolioSummaryProps {
    data: PortfolioSummaryType;
}

export const PortfolioSummary = ({ data }: PortfolioSummaryProps) => {
    const isPositiveGains = data.totalGains >= 0;
    const isPositiveMonthly = data.monthlyChange >= 0;

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
            {/* Total Balance */}
            <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                    <CardTitle className='text-sm font-medium'>Total Balance</CardTitle>
                    <DollarSign className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                    <div className='text-2xl font-bold'>{formatCurrency(data.totalBalance)}</div>
                    <p className='text-xs text-muted-foreground'>All accounts combined</p>
                </CardContent>
            </Card>

            {/* Total Gains */}
            <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                    <CardTitle className='text-sm font-medium'>Total Gains</CardTitle>
                    {isPositiveGains ? (
                        <TrendingUp className='h-4 w-4 text-green-600' />
                    ) : (
                        <TrendingDown className='h-4 w-4 text-red-600' />
                    )}
                </CardHeader>
                <CardContent>
                    <div className={cn('text-2xl font-bold', isPositiveGains ? 'text-green-600' : 'text-red-600')}>
                        {formatCurrency(Math.abs(data.totalGains))}
                    </div>
                    <p className='text-xs text-muted-foreground'>
                        {formatPercentage(data.totalGainsPercentage)} all time
                    </p>
                </CardContent>
            </Card>

            {/* Monthly Change */}
            <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                    <CardTitle className='text-sm font-medium'>This Month</CardTitle>
                    {isPositiveMonthly ? (
                        <TrendingUp className='h-4 w-4 text-green-600' />
                    ) : (
                        <TrendingDown className='h-4 w-4 text-red-600' />
                    )}
                </CardHeader>
                <CardContent>
                    <div className={cn('text-2xl font-bold', isPositiveMonthly ? 'text-green-600' : 'text-red-600')}>
                        {formatCurrency(Math.abs(data.monthlyChange))}
                    </div>
                    <p className='text-xs text-muted-foreground'>
                        {formatPercentage(data.monthlyChangePercentage)} from last month
                    </p>
                </CardContent>
            </Card>

            {/* Growth Rate */}
            <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                    <CardTitle className='text-sm font-medium'>Growth Rate</CardTitle>
                    <Percent className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                    <div
                        className={cn(
                            'text-2xl font-bold',
                            data.totalGainsPercentage >= 0 ? 'text-green-600' : 'text-red-600'
                        )}
                    >
                        {formatPercentage(data.totalGainsPercentage)}
                    </div>
                    <p className='text-xs text-muted-foreground'>Portfolio performance</p>
                </CardContent>
            </Card>
        </div>
    );
};
