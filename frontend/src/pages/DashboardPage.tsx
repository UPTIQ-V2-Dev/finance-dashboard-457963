import { AppLayout } from '@/components/layout/AppLayout';
import { PortfolioSummary } from '@/components/dashboard/PortfolioSummary';
import { AccountCards } from '@/components/dashboard/AccountCards';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { ExpenseChart } from '@/components/dashboard/ExpenseChart';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { useDashboardData } from '@/hooks/useDashboard';

const DashboardSkeleton = () => (
    <div className='space-y-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
            {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton
                    key={i}
                    className='h-32 rounded-lg'
                />
            ))}
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
            <div className='lg:col-span-2'>
                <Skeleton className='h-80 rounded-lg' />
            </div>
            <div>
                <Skeleton className='h-80 rounded-lg' />
            </div>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            <Skeleton className='h-60 rounded-lg' />
            <Skeleton className='h-60 rounded-lg' />
        </div>
    </div>
);

export const DashboardPage = () => {
    const { data: dashboardData, isLoading, error } = useDashboardData();

    if (isLoading) {
        return (
            <AppLayout title='Dashboard'>
                <DashboardSkeleton />
            </AppLayout>
        );
    }

    if (error) {
        return (
            <AppLayout title='Dashboard'>
                <Alert variant='destructive'>
                    <AlertCircle className='h-4 w-4' />
                    <AlertDescription>Failed to load dashboard data. Please try again later.</AlertDescription>
                </Alert>
            </AppLayout>
        );
    }

    if (!dashboardData) {
        return (
            <AppLayout title='Dashboard'>
                <Alert>
                    <AlertCircle className='h-4 w-4' />
                    <AlertDescription>No dashboard data available.</AlertDescription>
                </Alert>
            </AppLayout>
        );
    }

    return (
        <AppLayout title='Dashboard'>
            <div className='space-y-6'>
                {/* Portfolio Summary Cards */}
                <PortfolioSummary data={dashboardData.portfolioSummary} />

                {/* Main Content Grid */}
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                    {/* Expense Chart - Takes 2/3 width on large screens */}
                    <div className='lg:col-span-2'>
                        <ExpenseChart data={dashboardData.expenseTrends} />
                    </div>

                    {/* Quick Actions - Takes 1/3 width on large screens */}
                    <div>
                        <QuickActions />
                    </div>
                </div>

                {/* Bottom Section */}
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                    {/* Accounts Overview */}
                    <AccountCards accounts={dashboardData.accounts} />

                    {/* Recent Transactions */}
                    <RecentTransactions transactions={dashboardData.recentTransactions} />
                </div>
            </div>
        </AppLayout>
    );
};
