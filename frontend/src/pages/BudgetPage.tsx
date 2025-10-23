import { AppLayout } from '@/components/layout/AppLayout';
import { ComingSoon } from '@/components/common/ComingSoon';

export const BudgetPage = () => {
    return (
        <AppLayout title='Budget'>
            <ComingSoon
                title='Budget Planning'
                description='Set spending limits for different categories and track your progress. Get insights into your spending habits and stay on track with your financial goals.'
            />
        </AppLayout>
    );
};
