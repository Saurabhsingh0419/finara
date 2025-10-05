import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BudgetProgress = ({ budgetData, onUpdateBudget }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return 'bg-error';
    if (percentage >= 75) return 'bg-warning';
    return 'bg-success';
  };

  const getProgressTextColor = (percentage) => {
    if (percentage >= 90) return 'text-error';
    if (percentage >= 75) return 'text-warning';
    return 'text-success';
  };

  const handleEditBudget = (categoryId, newAmount) => {
    onUpdateBudget(categoryId, newAmount);
    setEditingCategory(null);
    setIsEditing(false);
  };

  const totalBudget = budgetData?.categories?.reduce((sum, cat) => sum + cat?.budgeted, 0);
  const totalSpent = budgetData?.categories?.reduce((sum, cat) => sum + cat?.spent, 0);
  const overallProgress = (totalSpent / totalBudget) * 100;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Monthly Budget</h2>
          <p className="text-sm text-muted-foreground">October 2025</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName={isEditing ? "Check" : "Edit"}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? 'Done' : 'Edit'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Settings"
            onClick={() => {/* Handle settings */}}
          />
        </div>
      </div>
      {/* Overall Progress */}
      <div className="mb-6 p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-medium text-foreground">Overall Progress</h3>
          <span className={`text-sm font-medium ${getProgressTextColor(overallProgress)}`}>
            {overallProgress?.toFixed(1)}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-3 mb-2">
          <div 
            className={`h-3 rounded-full transition-all duration-300 ${getProgressColor(overallProgress)}`}
            style={{ width: `${Math.min(overallProgress, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            Spent: {formatCurrency(totalSpent)}
          </span>
          <span className="text-muted-foreground">
            Budget: {formatCurrency(totalBudget)}
          </span>
        </div>
      </div>
      {/* Category Breakdown */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-foreground">Categories</h3>
        {budgetData?.categories?.map((category) => {
          const progress = (category?.spent / category?.budgeted) * 100;
          const remaining = category?.budgeted - category?.spent;
          
          return (
            <div key={category?.id} className="p-4 border border-border rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${category?.color}`}>
                    <Icon name={category?.icon} size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{category?.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {remaining >= 0 ? `${formatCurrency(remaining)} remaining` : `${formatCurrency(Math.abs(remaining))} over budget`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    {formatCurrency(category?.spent)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    of {formatCurrency(category?.budgeted)}
                  </p>
                </div>
              </div>
              {/* Progress Bar */}
              <div className="w-full bg-muted rounded-full h-2 mb-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(progress)}`}
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              {/* Progress Details */}
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${getProgressTextColor(progress)}`}>
                  {progress?.toFixed(1)}% used
                </span>
                {isEditing && (
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Edit"
                    onClick={() => setEditingCategory(category?.id)}
                  >
                    Adjust
                  </Button>
                )}
              </div>
              {/* AI Insights */}
              {category?.aiInsight && (
                <div className="mt-3 p-3 bg-accent/10 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <Icon name="Lightbulb" size={16} className="text-accent mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-accent">AI Insight</p>
                      <p className="text-sm text-muted-foreground">{category?.aiInsight}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* AI Recommendations */}
      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={16} className="text-primary" />
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-foreground mb-2">AI Budget Optimization</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Based on your spending patterns, you could save ${Math.round(totalBudget * 0.12)} this month by:
            </p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={14} className="text-success" />
                <span>Reducing dining out by 20% (save $180)</span>
              </li>
              <li className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={14} className="text-success" />
                <span>Switching to a cheaper gym membership (save $45)</span>
              </li>
              <li className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={14} className="text-success" />
                <span>Consolidating subscription services (save $25)</span>
              </li>
            </ul>
            <Button
              variant="outline"
              size="sm"
              iconName="ArrowRight"
              iconPosition="right"
              className="mt-3"
              onClick={() => {/* Navigate to budget planning */}}
            >
              Apply Suggestions
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetProgress;