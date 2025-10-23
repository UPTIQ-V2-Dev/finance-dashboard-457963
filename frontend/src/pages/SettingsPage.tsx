import { AppLayout } from '@/components/layout/AppLayout';
import { ComingSoon } from '@/components/common/ComingSoon';

export const SettingsPage = () => {
    return (
        <AppLayout title='Settings'>
            <ComingSoon
                title='Account Settings'
                description='Customize your profile, security settings, notifications, and app preferences to personalize your experience.'
            />
        </AppLayout>
    );
};
