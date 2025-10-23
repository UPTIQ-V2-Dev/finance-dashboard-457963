import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DashboardPage } from '@/pages/DashboardPage';
import { AccountsPage } from '@/pages/AccountsPage';
import { TransactionsPage } from '@/pages/TransactionsPage';
import { BudgetPage } from '@/pages/BudgetPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { SettingsPage } from '@/pages/SettingsPage';

// Create a client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            retry: 1
        }
    }
});

export const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <Router>
                <Routes>
                    <Route
                        path='/'
                        element={<DashboardPage />}
                    />
                    <Route
                        path='/accounts'
                        element={<AccountsPage />}
                    />
                    <Route
                        path='/transactions'
                        element={<TransactionsPage />}
                    />
                    <Route
                        path='/budget'
                        element={<BudgetPage />}
                    />
                    <Route
                        path='/reports'
                        element={<ReportsPage />}
                    />
                    <Route
                        path='/settings'
                        element={<SettingsPage />}
                    />
                </Routes>
            </Router>
        </QueryClientProvider>
    );
};
