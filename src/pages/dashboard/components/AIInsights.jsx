import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIInsights = ({ insights, predictions }) => {
  const navigate = useNavigate();
  const [activeInsight, setActiveInsight] = useState(0);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const getInsightIcon = (type) => {
    const iconMap = {
      'savings': 'PiggyBank',
      'spending': 'TrendingDown',
      'investment': 'TrendingUp',
      'budget': 'Target',
      'anomaly': 'AlertTriangle',
      'goal': 'Flag',
      'optimization': 'Zap'
    };
    return iconMap?.[type] || 'Brain';
  };

  const getInsightColor = (type) => {
    const colorMap = {
      'savings': 'text-success',
      'spending': 'text-warning',
      'investment': 'text-primary',
      'budget': 'text-accent',
      'anomaly': 'text-error',
      'goal': 'text-purple-600',
      'optimization': 'text-indigo-600'
    };
    return colorMap?.[type] || 'text-primary';
  };

  const getInsightBgColor = (type) => {
    const colorMap = {
      'savings': 'bg-success/10',
      'spending': 'bg-warning/10',
      'investment': 'bg-primary/10',
      'budget': 'bg-accent/10',
      'anomaly': 'bg-error/10',
      'goal': 'bg-purple-600/10',
      'optimization': 'bg-indigo-600/10'
    };
    return colorMap?.[type] || 'bg-primary/10';
  };

  const handleInsightAction = (insight) => {
    switch (insight?.actionType) {
      case 'budget': navigate('/budget-planning');
        break;
      case 'transactions': navigate('/transaction-management');
        break;
      case 'accounts': navigate('/account-management');
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={24} className="text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">AI Financial Insights</h2>
            <p className="text-sm text-muted-foreground">Powered by advanced analytics</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="RefreshCw"
          onClick={() => {/* Refresh insights */}}
        >
          Refresh
        </Button>
      </div>
      {/* Predictions Summary */}
      <div className="mb-6 p-4 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-lg">
        <h3 className="text-lg font-medium text-foreground mb-3">Month-End Predictions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{formatCurrency(predictions?.expectedBalance)}</p>
            <p className="text-sm text-muted-foreground">Expected Balance</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-warning">{formatCurrency(predictions?.projectedSpending)}</p>
            <p className="text-sm text-muted-foreground">Projected Spending</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-success">{formatCurrency(predictions?.potentialSavings)}</p>
            <p className="text-sm text-muted-foreground">Potential Savings</p>
          </div>
        </div>
      </div>
      {/* Insights Carousel */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-foreground">Smart Recommendations</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="ChevronLeft"
              onClick={() => setActiveInsight(Math.max(0, activeInsight - 1))}
              disabled={activeInsight === 0}
            />
            <span className="text-sm text-muted-foreground">
              {activeInsight + 1} of {insights?.length}
            </span>
            <Button
              variant="ghost"
              size="sm"
              iconName="ChevronRight"
              onClick={() => setActiveInsight(Math.min(insights?.length - 1, activeInsight + 1))}
              disabled={activeInsight === insights?.length - 1}
            />
          </div>
        </div>

        {insights?.length > 0 && (
          <div className={`p-4 border rounded-lg ${getInsightBgColor(insights?.[activeInsight]?.type)}`}>
            <div className="flex items-start space-x-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getInsightBgColor(insights?.[activeInsight]?.type)}`}>
                <Icon 
                  name={getInsightIcon(insights?.[activeInsight]?.type)} 
                  size={20} 
                  className={getInsightColor(insights?.[activeInsight]?.type)} 
                />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground mb-2">
                  {insights?.[activeInsight]?.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-3">
                  {insights?.[activeInsight]?.description}
                </p>
                {insights?.[activeInsight]?.impact && (
                  <div className="mb-3 p-2 bg-card/50 rounded-lg">
                    <p className="text-sm font-medium text-foreground">Potential Impact:</p>
                    <p className="text-sm text-muted-foreground">{insights?.[activeInsight]?.impact}</p>
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="ArrowRight"
                    iconPosition="right"
                    onClick={() => handleInsightAction(insights?.[activeInsight])}
                  >
                    {insights?.[activeInsight]?.actionText || 'Take Action'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="X"
                    onClick={() => {/* Dismiss insight */}}
                  >
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Quick Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <h4 className="font-medium text-foreground">Spending Trend</h4>
          </div>
          <p className="text-sm text-muted-foreground">
            Your spending is 12% lower than last month. Keep up the good work!
          </p>
        </div>

        <div className="p-4 border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Target" size={16} className="text-primary" />
            <h4 className="font-medium text-foreground">Budget Performance</h4>
          </div>
          <p className="text-sm text-muted-foreground">
            You're on track to stay within 95% of your monthly budget.
          </p>
        </div>

        <div className="p-4 border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="PiggyBank" size={16} className="text-accent" />
            <h4 className="font-medium text-foreground">Savings Goal</h4>
          </div>
          <p className="text-sm text-muted-foreground">
            You're 68% towards your monthly savings goal of $1,200.
          </p>
        </div>

        <div className="p-4 border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertCircle" size={16} className="text-warning" />
            <h4 className="font-medium text-foreground">Subscription Alert</h4>
          </div>
          <p className="text-sm text-muted-foreground">
            3 subscriptions are due for renewal this week.
          </p>
        </div>
      </div>
      {/* AI Learning Status */}
      <div className="p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Cpu" size={16} className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">AI Learning Progress</p>
              <p className="text-xs text-muted-foreground">
                Analyzing your financial patterns to provide better insights
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-primary">87%</p>
            <p className="text-xs text-muted-foreground">Complete</p>
          </div>
        </div>
        <div className="mt-3 w-full bg-muted rounded-full h-2">
          <div className="bg-primary h-2 rounded-full transition-all duration-300" style={{ width: '87%' }} />
        </div>
      </div>
    </div>
  );
};

export default AIInsights;