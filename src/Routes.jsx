import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AuthenticationPage from './pages/authentication';
import AccountManagement from './pages/account-management';
import TransactionManagement from './pages/transaction-management';
import Dashboard from './pages/dashboard';
import UserProfile from './pages/user-profile'; // <-- THIS LINE IS FIXED
import BudgetPlanningPage from './pages/budget-planning';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          <Route path="/" element={<AuthenticationPage />} />
          <Route path="/authentication" element={<AuthenticationPage />} />
          <Route path="/account-management" element={<AccountManagement />} />
          <Route path="/transaction-management" element={<TransactionManagement />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/user-profile" element={<UserProfile />} />
          <Route path="/budget-planning" element={<BudgetPlanningPage />} />
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};
 
export default Routes;
