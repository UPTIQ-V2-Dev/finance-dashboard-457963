import { AppLayout } from '@/components/layout/AppLayout';
import { ComingSoon } from '@/components/common/ComingSoon';

export const ReportsPage = () => {
    return (
        <AppLayout title='Reports'>
            <ComingSoon
                title='Financial Reports'
                description='Generate detailed reports and analytics about your finances. Export data, view trends, and gain insights into your financial health.'
            />
        </AppLayout>
    );
};
