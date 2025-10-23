import { ReactNode } from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';
import { Header } from './Header';

interface AppLayoutProps {
    children: ReactNode;
    title: string;
}

export const AppLayout = ({ children, title }: AppLayoutProps) => {
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <Header title={title} />
                <main className='flex flex-1 flex-col gap-6 p-6'>{children}</main>
            </SidebarInset>
        </SidebarProvider>
    );
};
