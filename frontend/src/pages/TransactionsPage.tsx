import { AppLayout } from '@/components/layout/AppLayout';
import { ComingSoon } from '@/components/common/ComingSoon';

export const TransactionsPage = () => {
    return (
        <AppLayout title='Transactions'>
            <ComingSoon
                title='Transaction History'
                description='Track all your income and expenses. Filter, search, and categorize transactions to better understand your spending patterns.'
            />
        </AppLayout>
    );
};
