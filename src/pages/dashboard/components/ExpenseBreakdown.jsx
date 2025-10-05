import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ExpenseBreakdown = ({ expenseData, onPeriodChange }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const periodOptions = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
  ];

  const COLORS = [
    '#1E40AF', // blue-700
    '#059669', // emerald-600
    '#DC2626', // red-600
    '#F59E0B', // amber-500
    '#7C3AED', // violet-600
    '#EC4899', // pink-500
    '#10B981', // emerald-500
    '#6366F1', // indigo-500
    '#EF4444', // red-500
    '#8B5CF6'  // violet-500
  ];

  const handlePeriodChange = (value) => {
    setSelectedPeriod(value);
    onPeriodChange(value);
  };

  const totalExpenses = expenseData?.reduce((sum, item) => sum + item?.amount, 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      const percentage = ((data?.amount / totalExpenses) * 100)?.toFixed(1);
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-popover-foreground">{data?.name}</p>
          <p className="text-sm text-muted-foreground">
            {formatCurrency(data?.amount)} ({percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(selectedCategory === category ? null : category);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Expense Breakdown</h2>
          <p className="text-sm text-muted-foreground">
            Total: {formatCurrency(totalExpenses)}
          </p>
        </div>
        <Select
          options={periodOptions}
          value={selectedPeriod}
          onChange={handlePeriodChange}
          className="w-32"
        />
      </div>
      {/* Chart Container */}
      <div className="mb-6">
        {expenseData?.length > 0 ? (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="amount"
                  onMouseEnter={(data, index) => handleCategoryClick(data?.name)}
                >
                  {expenseData?.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS?.[index % COLORS?.length]}
                      stroke={selectedCategory === entry?.name ? '#000' : 'none'}
                      strokeWidth={selectedCategory === entry?.name ? 2 : 0}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-80 flex items-center justify-center">
            <div className="text-center">
              <Icon name="PieChart" size={48} className="text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No expense data available</p>
            </div>
          </div>
        )}
      </div>
      {/* Category List */}
      <div className="space-y-3">
        <h3 className="text-lg font-medium text-foreground">Categories</h3>
        {expenseData?.map((category, index) => {
          const percentage = ((category?.amount / totalExpenses) * 100)?.toFixed(1);
          const isSelected = selectedCategory === category?.name;
          
          return (
            <div
              key={category?.name}
              className={`p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                isSelected ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
              }`}
              onClick={() => handleCategoryClick(category?.name)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                  />
                  <div>
                    <h4 className="font-medium text-foreground">{category?.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {category?.transactions} transactions
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">
                    {formatCurrency(category?.amount)}
                  </p>
                  <p className="text-sm text-muted-foreground">{percentage}%</p>
                </div>
              </div>
              {/* Progress Bar */}
              <div className="mt-2 w-full bg-muted rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: COLORS?.[index % COLORS?.length]
                  }}
                />
              </div>
              {/* Category Details (when selected) */}
              {isSelected && (
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Average per transaction</p>
                      <p className="font-medium text-foreground">
                        {formatCurrency(category?.amount / category?.transactions)}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">vs. last month</p>
                      <p className={`font-medium ${
                        category?.change >= 0 ? 'text-error' : 'text-success'
                      }`}>
                        {category?.change >= 0 ? '+' : ''}{category?.change?.toFixed(1)}%
                      </p>
                    </div>
                  </div>
                  
                  {/* AI Insight */}
                  {category?.insight && (
                    <div className="mt-3 p-2 bg-accent/10 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <Icon name="Lightbulb" size={14} className="text-accent mt-0.5" />
                        <p className="text-xs text-muted-foreground">{category?.insight}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Target"
            iconPosition="left"
            className="flex-1"
          >
            Set Budget Goals
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="TrendingDown"
            iconPosition="left"
            className="flex-1"
          >
            Optimize Spending
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseBreakdown;