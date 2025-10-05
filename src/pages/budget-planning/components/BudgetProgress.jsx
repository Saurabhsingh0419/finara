import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BudgetProgress = ({ budgets, onUpdateBudget }) => {
  const [editingBudget, setEditingBudget] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleEditStart = (budget) => {
    setEditingBudget(budget?.id);
    setEditValue(budget?.planned?.toString());
  };

  const handleEditSave = (budgetId) => {
    const newAmount = parseFloat(editValue);
    if (newAmount > 0) {
      onUpdateBudget(budgetId, newAmount);
    }
    setEditingBudget(null);
    setEditValue('');
  };

  const handleEditCancel = () => {
    setEditingBudget(null);
    setEditValue('');
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 100) return 'bg-error';
    if (percentage >= 80) return 'bg-warning';
    return 'bg-success';
  };

  const getStatusIcon = (percentage) => {
    if (percentage >= 100) return 'AlertTriangle';
    if (percentage >= 80) return 'AlertCircle';
    return 'CheckCircle';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Monthly Budget Progress</h2>
        <div className="text-sm text-muted-foreground">
          October 2025
        </div>
      </div>
      <div className="space-y-6">
        {budgets?.map((budget) => {
          const percentage = (budget?.spent / budget?.planned) * 100;
          const remaining = budget?.planned - budget?.spent;
          
          return (
            <div key={budget?.id} className="bg-muted/30 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${budget?.color}`}>
                    <Icon name={budget?.icon} size={20} color="white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{budget?.category}</h3>
                    <p className="text-sm text-muted-foreground">{budget?.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={getStatusIcon(percentage)} 
                    size={16} 
                    className={percentage >= 100 ? 'text-error' : percentage >= 80 ? 'text-warning' : 'text-success'}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Edit2"
                    iconSize={14}
                    onClick={() => handleEditStart(budget)}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Spent</span>
                  <span className="font-medium text-foreground">${budget?.spent?.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Planned</span>
                  {editingBudget === budget?.id ? (
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(e?.target?.value)}
                        className="w-20 px-2 py-1 text-xs border border-border rounded text-right"
                        autoFocus
                      />
                      <Button
                        variant="ghost"
                        size="xs"
                        iconName="Check"
                        iconSize={12}
                        onClick={() => handleEditSave(budget?.id)}
                      />
                      <Button
                        variant="ghost"
                        size="xs"
                        iconName="X"
                        iconSize={12}
                        onClick={handleEditCancel}
                      />
                    </div>
                  ) : (
                    <span className="font-medium text-foreground">${budget?.planned?.toLocaleString()}</span>
                  )}
                </div>

                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(percentage)}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">
                    {percentage?.toFixed(1)}% used
                  </span>
                  <span className={`text-xs font-medium ${remaining >= 0 ? 'text-success' : 'text-error'}`}>
                    {remaining >= 0 ? `$${remaining?.toLocaleString()} remaining` : `$${Math.abs(remaining)?.toLocaleString()} over budget`}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="TrendingUp" size={16} className="text-primary" />
          <span className="text-sm font-medium text-primary">Budget Summary</span>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Total Planned:</span>
            <span className="ml-2 font-medium text-foreground">
              ${budgets?.reduce((sum, b) => sum + b?.planned, 0)?.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground">Total Spent:</span>
            <span className="ml-2 font-medium text-foreground">
              ${budgets?.reduce((sum, b) => sum + b?.spent, 0)?.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetProgress;