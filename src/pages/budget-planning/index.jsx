import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import BudgetProgress from './components/BudgetProgress';
import AIOptimizationSuggestions from './components/AIOptimizationSuggestions';
import PredictiveBudgeting from './components/PredictiveBudgeting';
import CategoryBreakdown from './components/CategoryBreakdown';
import SpendingAnomalyDetection from './components/SpendingAnomalyDetection';
import GoalTracking from './components/GoalTracking';

const BudgetPlanningPage = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [budgets, setBudgets] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [forecastData, setForecastData] = useState({});
  const [scenarios, setScenarios] = useState([]);
  const [categories, setCategories] = useState([]);
  const [anomalies, setAnomalies] = useState([]);
  const [goals, setGoals] = useState([]);

  // Mock data initialization
  useEffect(() => {
    // Budget Progress Mock Data
    setBudgets([
      {
        id: 1,
        category: "Housing",
        description: "Rent, utilities, maintenance",
        planned: 2500,
        spent: 2350,
        icon: "Home",
        color: "bg-primary"
      },
      {
        id: 2,
        category: "Food & Dining",
        description: "Groceries, restaurants, takeout",
        planned: 800,
        spent: 920,
        icon: "UtensilsCrossed",
        color: "bg-accent"
      },
      {
        id: 3,
        category: "Transportation",
        description: "Gas, car payment, maintenance",
        planned: 600,
        spent: 485,
        icon: "Car",
        color: "bg-warning"
      },
      {
        id: 4,
        category: "Entertainment",
        description: "Movies, subscriptions, hobbies",
        planned: 300,
        spent: 275,
        icon: "Gamepad2",
        color: "bg-success"
      },
      {
        id: 5,
        category: "Healthcare",
        description: "Insurance, medical expenses",
        planned: 400,
        spent: 150,
        icon: "Heart",
        color: "bg-error"
      }
    ]);

    // AI Optimization Suggestions Mock Data
    setSuggestions([
      {
        id: 1,
        type: "reduce",
        title: "Reduce Food & Dining Expenses",
        description: "You've exceeded your food budget by 15%. Consider meal planning and cooking at home more often.",
        impact: "high",
        potentialSavings: 120,
        implemented: false,
        confidence: 92,
        details: [
          "Plan weekly meals and create shopping lists",
          "Cook larger portions for leftovers",
          "Limit restaurant visits to 2 times per week",
          "Use grocery store apps for discounts and coupons"
        ]
      },
      {
        id: 2,
        type: "reallocate",
        title: "Reallocate Healthcare Budget",
        description: "You're significantly under budget in healthcare. Consider moving $200 to your emergency fund.",
        impact: "medium",
        potentialSavings: 200,
        implemented: false,
        confidence: 85,
        details: [
          "Move unused healthcare budget to emergency savings",
          "Maintain minimum healthcare reserve for unexpected costs",
          "Consider increasing health insurance deductible for lower premiums"
        ]
      },
      {
        id: 3,
        type: "optimize",
        title: "Optimize Subscription Services",
        description: "AI detected 3 unused subscriptions totaling $47/month in your entertainment category.",
        impact: "medium",
        potentialSavings: 47,
        implemented: true,
        confidence: 98,
        details: [
          "Cancel Netflix duplicate account",
          "Downgrade Spotify to individual plan",
          "Cancel unused gym membership"
        ]
      },
      {
        id: 4,
        type: "automate",
        title: "Automate Savings Transfer",
        description: "Set up automatic transfers to maximize your savings potential based on spending patterns.",
        impact: "high",
        potentialSavings: 350,
        implemented: false,
        confidence: 88,
        details: [
          "Transfer $350 monthly to high-yield savings account",
          "Schedule transfers for day after paycheck",
          "Set up automatic investment contributions"
        ]
      }
    ]);

    // Predictive Budgeting Mock Data
    setForecastData({
      monthEndBalance: 3250,
      balanceChange: 450,
      projectedSavings: 850,
      totalIncome: 6500,
      riskLevel: "Low",
      chartData: [
        { month: "Oct", balance: 3250, predicted: 3250 },
        { month: "Nov", balance: 3700, predicted: 3680 },
        { month: "Dec", balance: 4150, predicted: 4200 },
        { month: "Jan", balance: 4600, predicted: 4750 },
        { month: "Feb", balance: 5050, predicted: 5300 },
        { month: "Mar", balance: 5500, predicted: 5850 }
      ]
    });

    setScenarios([
      {
        id: "current",
        label: "Current Spending",
        comparisonData: [
          { category: "Housing", current: 2350, projected: 2350 },
          { category: "Food", current: 920, projected: 920 },
          { category: "Transport", current: 485, projected: 485 },
          { category: "Entertainment", current: 275, projected: 275 }
        ],
        impacts: [
          { metric: "Monthly Savings", change: 850, description: "Based on current spending patterns" },
          { metric: "Year-end Balance", change: 10200, description: "Projected annual savings" },
          { metric: "Emergency Fund", change: 0, description: "No change to emergency fund contributions" }
        ],
        recommendation: "Your current spending is well-balanced. Consider implementing AI suggestions to increase savings by 20%."
      },
      {
        id: "optimized",
        label: "AI Optimized",
        comparisonData: [
          { category: "Housing", current: 2350, projected: 2350 },
          { category: "Food", current: 920, projected: 800 },
          { category: "Transport", current: 485, projected: 450 },
          { category: "Entertainment", current: 275, projected: 228 }
        ],
        impacts: [
          { metric: "Monthly Savings", change: 1167, description: "Increased savings through optimization" },
          { metric: "Year-end Balance", change: 14004, description: "Enhanced annual savings potential" },
          { metric: "Emergency Fund", change: 200, description: "Additional emergency fund contributions" }
        ],
        recommendation: "This optimized scenario could increase your annual savings by $3,804 while maintaining your lifestyle."
      }
    ]);

    // Category Breakdown Mock Data
    setCategories([
      {
        id: 1,
        name: "Housing",
        spent: 2350,
        budget: 2500,
        icon: "Home",
        color: "bg-primary"
      },
      {
        id: 2,
        name: "Food & Dining",
        spent: 920,
        budget: 800,
        icon: "UtensilsCrossed",
        color: "bg-accent"
      },
      {
        id: 3,
        name: "Transportation",
        spent: 485,
        budget: 600,
        icon: "Car",
        color: "bg-warning"
      },
      {
        id: 4,
        name: "Entertainment",
        spent: 275,
        budget: 300,
        icon: "Gamepad2",
        color: "bg-success"
      },
      {
        id: 5,
        name: "Healthcare",
        spent: 150,
        budget: 400,
        icon: "Heart",
        color: "bg-error"
      },
      {
        id: 6,
        name: "Shopping",
        spent: 320,
        budget: 250,
        icon: "ShoppingBag",
        color: "bg-secondary"
      }
    ]);

    // Spending Anomaly Detection Mock Data
    setAnomalies([
      {
        id: 1,
        type: "unusual_amount",
        title: "Unusually High Restaurant Spending",
        description: "Your restaurant spending this week is 180% higher than your typical pattern.",
        severity: "high",
        amount: 450,
        category: "Food & Dining",
        detectedAt: new Date(Date.now() - 86400000 * 2),
        confidence: 94,
        deviation: 180,
        historicalAverage: 160,
        recommendations: [
          "Review recent restaurant transactions for accuracy",
          "Consider meal planning to reduce dining out",
          "Set weekly spending alerts for dining category"
        ]
      },
      {
        id: 2,
        type: "frequency_spike",
        title: "Increased Online Shopping Frequency",
        description: "You've made 8 online purchases this week compared to your usual 2-3 purchases.",
        severity: "medium",
        amount: 320,
        category: "Shopping",
        detectedAt: new Date(Date.now() - 86400000 * 1),
        confidence: 87,
        deviation: 150,
        historicalAverage: 120,
        recommendations: [
          "Review shopping list before making purchases",
          "Implement a 24-hour waiting period for non-essential items",
          "Unsubscribe from promotional emails"
        ]
      },
      {
        id: 3,
        type: "new_merchant",
        title: "New Subscription Service Detected",
        description: "A new recurring charge of $29.99 was detected from StreamMax Pro.",
        severity: "low",
        amount: 30,
        category: "Entertainment",
        detectedAt: new Date(Date.now() - 86400000 * 3),
        confidence: 99,
        deviation: 100,
        historicalAverage: 0,
        recommendations: [
          "Verify this subscription is intentional",
          "Review all active subscriptions monthly",
          "Cancel unused or duplicate services"
        ]
      }
    ]);

    // Financial Goals Mock Data
    setGoals([
      {
        id: 1,
        title: "Emergency Fund",
        category: "savings",
        targetAmount: 15000,
        currentAmount: 8500,
        targetDate: "2025-12-31",
        description: "Build 6 months of expenses for financial security",
        createdAt: "2025-01-15"
      },
      {
        id: 2,
        title: "European Vacation",
        category: "vacation",
        targetAmount: 5000,
        currentAmount: 2200,
        targetDate: "2025-07-01",
        description: "Two-week trip to Italy and France",
        createdAt: "2025-02-01"
      },
      {
        id: 3,
        title: "House Down Payment",
        category: "house",
        targetAmount: 50000,
        currentAmount: 12000,
        targetDate: "2026-06-01",
        description: "20% down payment for first home purchase",
        createdAt: "2024-12-01"
      }
    ]);
  }, []);

  const handleUpdateBudget = (budgetId, newAmount) => {
    setBudgets(prev => prev?.map(budget => 
      budget?.id === budgetId ? { ...budget, planned: newAmount } : budget
    ));
  };

  const handleImplementSuggestion = async (suggestionId) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSuggestions(prev => prev?.map(suggestion =>
      suggestion?.id === suggestionId ? { ...suggestion, implemented: true } : suggestion
    ));
  };

  const handleCategoryDrillDown = (category) => {
    console.log('Drilling down into category:', category);
    // Handle category drill-down functionality
  };

  const handleDismissAnomaly = (anomalyId) => {
    setAnomalies(prev => prev?.filter(anomaly => anomaly?.id !== anomalyId));
  };

  const handleSetAlert = (alertSettings) => {
    console.log('Alert settings updated:', alertSettings);
    // Handle alert settings update
  };

  const handleUpdateGoal = (goalId, updates) => {
    setGoals(prev => prev?.map(goal =>
      goal?.id === goalId ? { ...goal, ...updates } : goal
    ));
  };

  const handleCreateGoal = (goalData) => {
    setGoals(prev => [...prev, goalData]);
  };

  const sections = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'budget', label: 'Budget Progress', icon: 'PieChart' },
    { id: 'ai-suggestions', label: 'AI Suggestions', icon: 'Brain' },
    { id: 'forecast', label: 'Predictive Budgeting', icon: 'TrendingUp' },
    { id: 'categories', label: 'Category Breakdown', icon: 'BarChart3' },
    { id: 'anomalies', label: 'Anomaly Detection', icon: 'Shield' },
    { id: 'goals', label: 'Financial Goals', icon: 'Target' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="PieChart" size={20} color="white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Budget Planning</h1>
                <p className="text-sm text-muted-foreground">AI-powered budgeting and financial optimization</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconSize={14}
              >
                Export Report
              </Button>
              <Button
                variant="default"
                size="sm"
                iconName="Settings"
                iconSize={14}
              >
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Navigation Tabs */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {sections?.map((section) => (
              <button
                key={section?.id}
                onClick={() => setActiveSection(section?.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors duration-200 whitespace-nowrap ${
                  activeSection === section?.id
                    ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                }`}
              >
                <Icon name={section?.icon} size={16} />
                <span className="text-sm font-medium">{section?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeSection === 'overview' && (
          <div className="space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="DollarSign" size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Budget</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${budgets?.reduce((sum, b) => sum + b?.planned, 0)?.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Icon name="TrendingUp" size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Spent</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${budgets?.reduce((sum, b) => sum + b?.spent, 0)?.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                    <Icon name="PiggyBank" size={20} className="text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Potential Savings</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${suggestions?.reduce((sum, s) => sum + s?.potentialSavings, 0)?.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                    <Icon name="AlertTriangle" size={20} className="text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Active Alerts</p>
                    <p className="text-2xl font-bold text-foreground">{anomalies?.length}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Overview Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <BudgetProgress budgets={budgets} onUpdateBudget={handleUpdateBudget} />
              <AIOptimizationSuggestions 
                suggestions={suggestions?.slice(0, 3)} 
                onImplementSuggestion={handleImplementSuggestion} 
              />
            </div>
          </div>
        )}

        {activeSection === 'budget' && (
          <BudgetProgress budgets={budgets} onUpdateBudget={handleUpdateBudget} />
        )}

        {activeSection === 'ai-suggestions' && (
          <AIOptimizationSuggestions 
            suggestions={suggestions} 
            onImplementSuggestion={handleImplementSuggestion} 
          />
        )}

        {activeSection === 'forecast' && (
          <PredictiveBudgeting 
            forecastData={forecastData} 
            scenarios={scenarios} 
          />
        )}

        {activeSection === 'categories' && (
          <CategoryBreakdown 
            categories={categories} 
            onCategoryDrillDown={handleCategoryDrillDown} 
          />
        )}

        {activeSection === 'anomalies' && (
          <SpendingAnomalyDetection 
            anomalies={anomalies} 
            onDismissAnomaly={handleDismissAnomaly}
            onSetAlert={handleSetAlert}
          />
        )}

        {activeSection === 'goals' && (
          <GoalTracking 
            goals={goals} 
            onUpdateGoal={handleUpdateGoal}
            onCreateGoal={handleCreateGoal}
          />
        )}
      </div>
    </div>
  );
};

export default BudgetPlanningPage;