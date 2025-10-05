import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import AccountCard from './components/AccountCard';
import BudgetProgress from './components/BudgetProgress';
import RecentTransactions from './components/RecentTransactions';
import ExpenseBreakdown from './components/ExpenseBreakdown';
import AIInsights from './components/AIInsights';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('month');

  // Mock data for accounts
  const [accounts] = useState([
    {
      id: 1,
      name: "Primary Checking",
      type: "checking",
      balance: 4250.75,
      accountNumber: "****1234",
      isDefault: true,
      weeklyChange: 125.50
    },
    {
      id: 2,
      name: "High Yield Savings",
      type: "savings",
      balance: 15750.00,
      accountNumber: "****5678",
      isDefault: false,
      weeklyChange: 45.25
    },
    {
      id: 3,
      name: "Investment Portfolio",
      type: "investment",
      balance: 28900.45,
      accountNumber: "****9012",
      isDefault: false,
      weeklyChange: -230.75
    },
    {
      id: 4,
      name: "Credit Card",
      type: "credit",
      balance: -1250.30,
      accountNumber: "****3456",
      isDefault: false,
      weeklyChange: -85.20
    }
  ]);

  // Mock data for budget
  const [budgetData] = useState({
    categories: [
      {
        id: 1,
        name: "Food & Dining",
        icon: "UtensilsCrossed",
        color: "bg-orange-500",
        budgeted: 800,
        spent: 650,
        aiInsight: "You're spending 18% less on dining compared to last month. Consider allocating some savings to your emergency fund."
      },
      {
        id: 2,
        name: "Transportation",
        icon: "Car",
        color: "bg-blue-500",
        budgeted: 400,
        spent: 380,
        aiInsight: "Gas prices have decreased. You might save an additional $50 this month."
      },
      {
        id: 3,
        name: "Shopping",
        icon: "ShoppingBag",
        color: "bg-purple-500",
        budgeted: 600,
        spent: 720,
        aiInsight: "You've exceeded your shopping budget by 20%. Consider reviewing recent purchases."
      },
      {
        id: 4,
        name: "Entertainment",
        icon: "Film",
        color: "bg-pink-500",
        budgeted: 300,
        spent: 185,
        aiInsight: "Great job staying under budget! You have $115 remaining for entertainment."
      },
      {
        id: 5,
        name: "Utilities",
        icon: "Zap",
        color: "bg-yellow-500",
        budgeted: 250,
        spent: 245,
        aiInsight: "Your utility costs are consistent. Consider energy-saving measures for long-term savings."
      }
    ]
  });

  // Mock data for recent transactions
  const [transactions] = useState([
    {
      id: 1,
      description: "Whole Foods Market",
      amount: 127.45,
      type: "expense",
      category: "food",
      account: "Primary Checking",
      date: new Date(Date.now() - 86400000),
      isAnomaly: false,
      isRecurring: false,
      tags: ["groceries", "organic"]
    },
    {
      id: 2,
      description: "Salary Deposit",
      amount: 3500.00,
      type: "income",
      category: "income",
      account: "Primary Checking",
      date: new Date(Date.now() - 172800000),
      isAnomaly: false,
      isRecurring: true,
      tags: ["salary", "monthly"]
    },
    {
      id: 3,
      description: "Netflix Subscription",
      amount: 15.99,
      type: "expense",
      category: "entertainment",
      account: "Credit Card",
      date: new Date(Date.now() - 259200000),
      isAnomaly: false,
      isRecurring: true,
      tags: ["subscription", "streaming"]
    },
    {
      id: 4,
      description: "Luxury Restaurant",
      amount: 285.75,
      type: "expense",
      category: "food",
      account: "Credit Card",
      date: new Date(Date.now() - 345600000),
      isAnomaly: true,
      isRecurring: false,
      tags: ["dining", "special occasion"]
    },
    {
      id: 5,
      description: "Gas Station",
      amount: 52.30,
      type: "expense",
      category: "transport",
      account: "Primary Checking",
      date: new Date(Date.now() - 432000000),
      isAnomaly: false,
      isRecurring: false,
      tags: ["fuel", "commute"]
    }
  ]);

  // Mock data for expense breakdown
  const [expenseData] = useState([
    { name: "Food & Dining", amount: 650, transactions: 24, change: -12.5, insight: "You're eating out less frequently, saving an average of $45 per week." },
    { name: "Transportation", amount: 380, transactions: 18, change: 8.2, insight: "Consider carpooling or public transport to reduce costs." },
    { name: "Shopping", amount: 720, transactions: 15, change: 25.3, insight: "Recent purchases include several non-essential items." },
    { name: "Entertainment", amount: 185, transactions: 8, change: -18.7, insight: "Great job finding free and low-cost entertainment options." },
    { name: "Utilities", amount: 245, transactions: 4, change: 2.1, insight: "Utility costs are stable and within expected range." },
    { name: "Healthcare", amount: 150, transactions: 3, change: -5.4, insight: "Regular health checkups are helping prevent larger expenses." },
    { name: "Other", amount: 95, transactions: 6, change: 12.8, insight: "Miscellaneous expenses have increased slightly this month." }
  ]);

  // Mock data for AI insights
  const [aiInsights] = useState([
    {
      type: "savings",
      title: "Optimize Your Subscription Spending",
      description: "You have 8 active subscriptions totaling $127/month. 3 haven't been used in the last 30 days.",
      impact: "Cancel unused subscriptions to save $45/month ($540/year)",
      actionType: "transactions",
      actionText: "Review Subscriptions"
    },
    {
      type: "budget",
      title: "Adjust Your Food Budget",
      description: "Your dining expenses have decreased by 18% over the past 3 months, but your budget remains unchanged.",
      impact: "Reallocate $150/month to savings or investment goals",
      actionType: "budget",
      actionText: "Update Budget"
    },
    {
      type: "investment",
      title: "Investment Opportunity",
      description: "You have $2,500 sitting in low-yield savings. Market conditions are favorable for diversification.",
      impact: "Potential additional returns of $180-$300 annually",
      actionType: "accounts",
      actionText: "Explore Options"
    },
    {
      type: "anomaly",
      title: "Unusual Spending Detected",
      description: "Your restaurant spending spiked 340% last week. This appears to be a one-time event.",
      impact: "Monitor similar patterns to maintain budget goals",
      actionType: "transactions",
      actionText: "Review Transactions"
    }
  ]);

  // Mock data for predictions
  const [predictions] = useState({
    expectedBalance: 4850.25,
    projectedSpending: 2650.00,
    potentialSavings: 425.75
  });

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleAddAccount = () => {
    navigate('/account-management', { state: { action: 'add' } });
  };

  const handleUpdateBudget = (categoryId, newAmount) => {
    // Handle budget update logic
    console.log('Updating budget for category:', categoryId, 'to:', newAmount);
  };

  const handleTransactionFilter = (filter) => {
    // Handle transaction filtering logic
    console.log('Filtering transactions by:', filter);
  };

  const handleExpensePeriodChange = (period) => {
    setSelectedTimeframe(period);
    // Handle expense period change logic
    console.log('Changing expense period to:', period);
  };

  const totalBalance = accounts?.reduce((sum, account) => {
    return account?.type === 'credit' ? sum + account?.balance : sum + account?.balance;
  }, 0);

  const totalAssets = accounts?.filter(account => account?.type !== 'credit')?.reduce((sum, account) => sum + account?.balance, 0);

  const totalLiabilities = Math.abs(accounts?.filter(account => account?.type === 'credit')?.reduce((sum, account) => sum + account?.balance, 0));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your financial dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Financial Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Welcome back! Here's your financial overview for {new Date()?.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
                onClick={() => {/* Handle export */}}
              >
                Export Report
              </Button>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                onClick={() => navigate('/transaction-management', { state: { action: 'add' } })}
              >
                Add Transaction
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Icon name="Wallet" size={24} className="text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Net Worth</p>
                  <p className="text-2xl font-bold text-foreground">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })?.format(totalBalance)}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-success/10 to-success/5 border border-success/20 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Icon name="TrendingUp" size={24} className="text-success" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Assets</p>
                  <p className="text-2xl font-bold text-foreground">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })?.format(totalAssets)}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-warning/10 to-warning/5 border border-warning/20 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Icon name="TrendingDown" size={24} className="text-warning" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Liabilities</p>
                  <p className="text-2xl font-bold text-foreground">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })?.format(totalLiabilities)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Left Column - Accounts & Budget */}
          <div className="xl:col-span-8 space-y-8">
            {/* Accounts Section */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-foreground">Your Accounts</h2>
                <Button
                  variant="outline"
                  iconName="Plus"
                  iconPosition="left"
                  onClick={handleAddAccount}
                >
                  Add Account
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {accounts?.map((account) => (
                  <AccountCard key={account?.id} account={account} />
                ))}
              </div>
            </div>

            {/* Budget Progress */}
            <BudgetProgress 
              budgetData={budgetData} 
              onUpdateBudget={handleUpdateBudget} 
            />

            {/* Expense Breakdown */}
            <ExpenseBreakdown 
              expenseData={expenseData}
              onPeriodChange={handleExpensePeriodChange}
            />
          </div>

          {/* Right Column - Transactions & Insights */}
          <div className="xl:col-span-4 space-y-8">
            {/* Recent Transactions */}
            <RecentTransactions 
              transactions={transactions}
              onFilterChange={handleTransactionFilter}
            />

            {/* AI Insights */}
            <AIInsights 
              insights={aiInsights}
              predictions={predictions}
            />
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="TrendingUp" size={20} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Finara</p>
                <p className="text-sm text-muted-foreground">AI-Powered Wealth Management</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} Finara. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;