# Financial Dashboard - Implementation Plan

## Project Overview

A simple financial dashboard built with React 19, Vite, shadcn/ui, and Tailwind v4. The dashboard will provide users with portfolio overview, transaction management, budget tracking, and financial insights.

## Technical Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **UI Library**: shadcn/ui with Radix UI components
- **Styling**: Tailwind CSS v4
- **State Management**: TanStack Query + React hooks
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts
- **Testing**: Vitest + React Testing Library
- **HTTP Client**: Axios

## Application Structure

### Core Layout Components

- `src/components/layout/AppLayout.tsx` - Main app shell with sidebar
- `src/components/layout/Sidebar.tsx` - Navigation sidebar
- `src/components/layout/Header.tsx` - Top header with user menu
- `src/components/layout/MobileNav.tsx` - Mobile navigation drawer

### Page-by-Page Implementation Plan

#### 1. Dashboard/Overview Page (`/`)

**File**: `src/pages/DashboardPage.tsx`

**Components**:

- `src/components/dashboard/PortfolioSummary.tsx` - Total balance, gains/losses
- `src/components/dashboard/AccountCards.tsx` - Account overview cards
- `src/components/dashboard/RecentTransactions.tsx` - Latest transactions list
- `src/components/dashboard/ExpenseChart.tsx` - Monthly expense chart
- `src/components/dashboard/QuickActions.tsx` - Add transaction, transfer buttons

**API Endpoints**:

- `GET /api/dashboard/summary` - Portfolio summary data
- `GET /api/dashboard/recent-transactions` - Recent transactions
- `GET /api/dashboard/expense-trends` - Monthly expense data

**Utils**:

- `src/utils/currency.ts` - Currency formatting
- `src/utils/dateHelpers.ts` - Date formatting and calculations

#### 2. Accounts Page (`/accounts`)

**File**: `src/pages/AccountsPage.tsx`

**Components**:

- `src/components/accounts/AccountsList.tsx` - All accounts grid/list
- `src/components/accounts/AccountCard.tsx` - Individual account card
- `src/components/accounts/AddAccountModal.tsx` - Add new account form
- `src/components/accounts/AccountDetails.tsx` - Account detail view

**API Endpoints**:

- `GET /api/accounts` - All user accounts
- `POST /api/accounts` - Create new account
- `PUT /api/accounts/:id` - Update account
- `DELETE /api/accounts/:id` - Delete account

**Types**:

- `src/types/accounts.ts` - Account interfaces and enums

#### 3. Transactions Page (`/transactions`)

**File**: `src/pages/TransactionsPage.tsx`

**Components**:

- `src/components/transactions/TransactionTable.tsx` - Paginated transactions table
- `src/components/transactions/TransactionFilters.tsx` - Date, category, amount filters
- `src/components/transactions/AddTransactionModal.tsx` - Add transaction form
- `src/components/transactions/EditTransactionModal.tsx` - Edit transaction form
- `src/components/transactions/TransactionRow.tsx` - Table row component
- `src/components/transactions/CategoryBadge.tsx` - Category display badge

**API Endpoints**:

- `GET /api/transactions` - Paginated transactions with filters
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

**Types**:

- `src/types/transactions.ts` - Transaction, Category interfaces

#### 4. Budget Page (`/budget`)

**File**: `src/pages/BudgetPage.tsx`

**Components**:

- `src/components/budget/BudgetOverview.tsx` - Monthly budget summary
- `src/components/budget/CategoryBudgets.tsx` - Budget by category
- `src/components/budget/BudgetProgress.tsx` - Progress bars for each category
- `src/components/budget/SetBudgetModal.tsx` - Create/edit budget form
- `src/components/budget/BudgetChart.tsx` - Spending vs budget chart

**API Endpoints**:

- `GET /api/budget/current` - Current month budget
- `POST /api/budget` - Create/update budget
- `GET /api/budget/spending/:month` - Monthly spending by category

**Types**:

- `src/types/budget.ts` - Budget, BudgetCategory interfaces

#### 5. Reports Page (`/reports`)

**File**: `src/pages/ReportsPage.tsx`

**Components**:

- `src/components/reports/DateRangePicker.tsx` - Report date selection
- `src/components/reports/ExpenseBreakdown.tsx` - Expense pie chart
- `src/components/reports/IncomeVsExpenses.tsx` - Income vs expenses line chart
- `src/components/reports/CategoryTrends.tsx` - Category spending trends
- `src/components/reports/ExportButton.tsx` - Export reports as PDF/CSV

**API Endpoints**:

- `GET /api/reports/expenses` - Expense data for date range
- `GET /api/reports/income` - Income data for date range
- `GET /api/reports/trends` - Category trend data

**Utils**:

- `src/utils/reportHelpers.ts` - Data aggregation and formatting
- `src/utils/exportHelpers.ts` - Export functionality

#### 6. Settings Page (`/settings`)

**File**: `src/pages/SettingsPage.tsx`

**Components**:

- `src/components/settings/ProfileSettings.tsx` - User profile form
- `src/components/settings/SecuritySettings.tsx` - Password change, 2FA
- `src/components/settings/AppearanceSettings.tsx` - Theme selection
- `src/components/settings/NotificationSettings.tsx` - Email/push preferences
- `src/components/settings/DataManagement.tsx` - Import/export data

**API Endpoints**:

- `GET /api/user/profile` - User profile data
- `PUT /api/user/profile` - Update profile
- `POST /api/user/change-password` - Change password

### Common Components & Utils

**Shared Components**:

- `src/components/common/LoadingSpinner.tsx`
- `src/components/common/ErrorBoundary.tsx`
- `src/components/common/ConfirmDialog.tsx`
- `src/components/common/DataTable.tsx` - Reusable table component
- `src/components/common/ChartContainer.tsx` - Chart wrapper with loading states

**Custom Hooks**:

- `src/hooks/useAccounts.ts` - Accounts data management
- `src/hooks/useTransactions.ts` - Transactions CRUD operations
- `src/hooks/useBudget.ts` - Budget data and operations
- `src/hooks/useLocalStorage.ts` - Local storage utilities
- `src/hooks/useDebounce.ts` - Debounced values for search/filters

**Services**:

- `src/services/api.ts` - Base API client configuration
- `src/services/accounts.ts` - Accounts API calls
- `src/services/transactions.ts` - Transactions API calls
- `src/services/budget.ts` - Budget API calls
- `src/services/reports.ts` - Reports API calls

**Types**:

- `src/types/api.ts` - Common API response types
- `src/types/user.ts` - User and auth types
- `src/types/common.ts` - Shared interfaces

**Utils**:

- `src/utils/validation.ts` - Zod schemas for forms
- `src/utils/constants.ts` - App constants and enums
- `src/utils/formatters.ts` - Data formatting utilities

### Routing Setup

**File**: `src/App.tsx`

```typescript
// Route structure:
// / - Dashboard
// /accounts - Accounts management
// /transactions - Transaction history
// /budget - Budget planning
// /reports - Financial reports
// /settings - User settings
```

## Testing Strategy

### Test Structure & Organization

- **Test Files Location**: Adjacent to source files with `.test.tsx` suffix
- **Test Utils**: `src/test-utils/` for shared testing utilities
- **Mocks**: `src/__mocks__/` for service and API mocks
- **Setup**: `src/test/setup.ts` for global test configuration

### Testing Framework & Tools

- **Unit/Component Testing**: Vitest + React Testing Library
- **API Mocking**: MSW (Mock Service Worker)
- **Coverage**: Vitest coverage with v8 provider
- **Test Utilities**: Custom render with providers

### Test File Organization

```
src/
├── components/
│   ├── dashboard/
│   │   ├── PortfolioSummary.tsx
│   │   └── PortfolioSummary.test.tsx
├── pages/
│   ├── DashboardPage.tsx
│   └── DashboardPage.test.tsx
├── hooks/
│   ├── useAccounts.ts
│   └── useAccounts.test.ts
├── services/
│   ├── accounts.ts
│   └── accounts.test.ts
└── test-utils/
    ├── renderWithProviders.tsx
    ├── mockData.ts
    └── msw-handlers.ts
```

### Key Test Utilities

**Setup Files**:

- `src/test/setup.ts` - Global test setup, extend expect matchers
- `src/test-utils/renderWithProviders.tsx` - Custom render with React Query & Router
- `src/test-utils/mockData.ts` - Shared mock data for tests
- `src/__mocks__/handlers.ts` - MSW request handlers

**Example Test Patterns**:

#### Component Tests

```typescript
// src/components/dashboard/PortfolioSummary.test.tsx
- Renders portfolio data correctly
- Shows loading state while fetching
- Displays error state on API failure
- Formats currency values properly
- Handles empty/zero balance states
```

#### Page Tests

```typescript
// src/pages/DashboardPage.test.tsx
- Renders all dashboard sections
- Loads data on mount
- Handles navigation to other pages
- Shows appropriate loading/error states
- Responsive layout behavior
```

#### Hook Tests

```typescript
// src/hooks/useAccounts.test.ts
- Fetches accounts data correctly
- Handles create account mutation
- Updates cache on successful operations
- Provides proper loading/error states
- Optimistic updates work correctly
```

#### Service Tests

```typescript
// src/services/accounts.test.ts
- API endpoints called with correct parameters
- Request/response data transformation
- Error handling and retry logic
- Authentication headers included
- Proper error messages returned
```

### API Mocking Strategy

**MSW Handlers** (`src/test-utils/msw-handlers.ts`):

- Mock all API endpoints used in the app
- Provide realistic response data
- Support different response scenarios (success, error, loading)
- Enable testing of error handling and edge cases

### Critical Test Cases

#### Form Validation Tests

- Required field validation
- Data format validation (email, currency, dates)
- Custom business rule validation
- Form submission with valid/invalid data
- Real-time validation feedback

#### State Transition Tests

- Loading → Success → Data display
- Loading → Error → Error handling
- Optimistic updates → Success/Rollback
- Form states: pristine → dirty → submitting → success/error

#### Error Handling Tests

- Network request failures
- Validation errors from API
- Unexpected server errors
- Offline/connection issues
- User permission errors

#### User Interaction Tests

- Form submissions and validations
- Navigation between pages
- Filter and search functionality
- Modal open/close interactions
- Table sorting and pagination

### Test Scripts (package.json)

```json
{
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:ci": "vitest run",
    "test:coverage": "vitest run --coverage"
}
```

### Coverage Goals

- **Components**: 90%+ coverage for UI logic
- **Services**: 95%+ coverage for API interactions
- **Utils/Helpers**: 100% coverage for pure functions
- **Pages**: 80%+ coverage for integration scenarios
- **Overall Project**: 85%+ coverage target

### Test Environment Setup

- **DOM Environment**: Happy-DOM for faster tests
- **Test Database**: In-memory/mock data for consistency
- **Authentication**: Mock auth context for protected routes
- **Timers**: Mock Date/setTimeout for time-dependent tests

This comprehensive testing strategy ensures code reliability, facilitates refactoring, and provides confidence in feature development and bug fixes.

## Implementation Phases

### Phase 1: Foundation (Week 1)

- Set up routing and layout components
- Implement authentication flow
- Create base API service layer
- Set up testing infrastructure

### Phase 2: Core Features (Week 2-3)

- Dashboard overview page
- Accounts management
- Basic transaction CRUD

### Phase 3: Advanced Features (Week 4)

- Budget tracking
- Reports and analytics
- Settings and preferences

### Phase 4: Polish & Testing (Week 5)

- Comprehensive testing suite
- Performance optimization
- Mobile responsiveness
- Error handling improvements
