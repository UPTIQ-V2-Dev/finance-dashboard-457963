import { AppLayout } from '@/components/layout/AppLayout';
import { ComingSoon } from '@/components/common/ComingSoon';

export const AccountsPage = () => {
    return (
        <AppLayout title='Accounts'>
            <ComingSoon
                title='Accounts Management'
                description='View and manage all your financial accounts in one place. Add new accounts, track balances, and organize your finances.'
            />
        </AppLayout>
    );
};
