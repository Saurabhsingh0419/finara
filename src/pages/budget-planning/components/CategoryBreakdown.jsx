import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CategoryBreakdown = ({ categories, onCategoryDrillDown }) => {
  const [viewType, setViewType] = useState('pie'); // 'pie' or 'bar'
  const [selectedCategory, setSelectedCategory] = useState(null);

  const COLORS = [
    'var(--color-primary)',
    'var(--color-accent)',
    'var(--color-warning)',
    'var(--color-success)',
    'var(--color-secondary)',
    'var(--color-error)',
    '#8B5CF6',
    '#F97316'
  ];

  const formatCurrency = (value) => {
    return `$${value?.toLocaleString()}`;
  };

  const formatPercentage = (value, total) => {
    return `${((value / total) * 100)?.toFixed(1)}%`;
  };

  const totalSpent = categories?.reduce((sum, cat) => sum + cat?.spent, 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-popover-foreground mb-1">{data?.name}</p>
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Spent:</span>
              <span className="text-sm font-medium text-popover-foreground">
                {formatCurrency(data?.spent)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Budget:</span>
              <span className="text-sm font-medium text-popover-foreground">
                {formatCurrency(data?.budget)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Percentage:</span>
              <span className="text-sm font-medium text-popover-foreground">
                {formatPercentage(data?.spent, totalSpent)}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-popover-foreground mb-1">{data?.name}</p>
          <div className="flex justify-between items-center">
            <span className="text-xs text-muted-foreground">Amount:</span>
            <span className="text-sm font-medium text-popover-foreground">
              {formatCurrency(data?.value)} ({formatPercentage(data?.value, totalSpent)})
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    onCategoryDrillDown(category);
  };

  const pieData = categories?.map(cat => ({
    name: cat?.name,
    value: cat?.spent,
    budget: cat?.budget,
    color: cat?.color
  }));

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
            <Icon name="PieChart" size={20} color="white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Category Breakdown</h2>
            <p className="text-sm text-muted-foreground">Detailed expense analysis and budget allocation</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewType === 'pie' ? 'default' : 'outline'}
            size="sm"
            iconName="PieChart"
            iconSize={14}
            onClick={() => setViewType('pie')}
          >
            Pie Chart
          </Button>
          <Button
            variant={viewType === 'bar' ? 'default' : 'outline'}
            size="sm"
            iconName="BarChart3"
            iconSize={14}
            onClick={() => setViewType('bar')}
          >
            Bar Chart
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart Section */}
        <div className="h-80">
          {viewType === 'pie' ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                  onClick={(data) => handleCategoryClick(data)}
                  className="cursor-pointer"
                >
                  {pieData?.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS?.[index % COLORS?.length]}
                      stroke={selectedCategory?.name === entry?.name ? 'var(--color-foreground)' : 'none'}
                      strokeWidth={selectedCategory?.name === entry?.name ? 2 : 0}
                    />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categories} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  tickFormatter={formatCurrency}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="spent" 
                  fill="var(--color-primary)"
                  onClick={(data) => handleCategoryClick(data)}
                  className="cursor-pointer"
                />
                <Bar 
                  dataKey="budget" 
                  fill="var(--color-muted)"
                  opacity={0.6}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Category List Section */}
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-foreground mb-4">Category Details</h3>
          <div className="space-y-3 max-h-72 overflow-y-auto">
            {categories?.map((category, index) => {
              const percentage = (category?.spent / totalSpent) * 100;
              const budgetUsage = (category?.spent / category?.budget) * 100;
              
              return (
                <div 
                  key={category?.id}
                  className={`bg-muted/30 rounded-lg p-4 cursor-pointer transition-all duration-200 hover:bg-muted/50 ${
                    selectedCategory?.id === category?.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handleCategoryClick(category)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                      />
                      <div className="flex items-center space-x-2">
                        <Icon name={category?.icon} size={16} className="text-muted-foreground" />
                        <span className="font-medium text-foreground">{category?.name}</span>
                      </div>
                    </div>
                    <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Spent:</span>
                      <span className="font-medium text-foreground">
                        {formatCurrency(category?.spent)} ({percentage?.toFixed(1)}%)
                      </span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Budget:</span>
                      <span className="font-medium text-foreground">
                        {formatCurrency(category?.budget)}
                      </span>
                    </div>
                    
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          budgetUsage >= 100 ? 'bg-error' : budgetUsage >= 80 ? 'bg-warning' : 'bg-success'
                        }`}
                        style={{ width: `${Math.min(budgetUsage, 100)}%` }}
                      />
                    </div>
                    
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">
                        {budgetUsage?.toFixed(1)}% of budget used
                      </span>
                      <span className={`font-medium ${
                        category?.spent <= category?.budget ? 'text-success' : 'text-error'
                      }`}>
                        {category?.spent <= category?.budget 
                          ? `$${(category?.budget - category?.spent)?.toLocaleString()} remaining`
                          : `$${(category?.spent - category?.budget)?.toLocaleString()} over budget`
                        }
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Summary Section */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="DollarSign" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Total Spent</span>
          </div>
          <div className="text-2xl font-bold text-foreground">
            {formatCurrency(totalSpent)}
          </div>
        </div>

        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Target" size={16} className="text-accent" />
            <span className="text-sm font-medium text-foreground">Total Budget</span>
          </div>
          <div className="text-2xl font-bold text-foreground">
            {formatCurrency(categories?.reduce((sum, cat) => sum + cat?.budget, 0))}
          </div>
        </div>

        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-foreground">Largest Category</span>
          </div>
          <div className="text-lg font-bold text-foreground">
            {categories?.reduce((max, cat) => cat?.spent > max?.spent ? cat : max, categories?.[0])?.name}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryBreakdown;