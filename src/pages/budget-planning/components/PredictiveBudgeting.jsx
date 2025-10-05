import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PredictiveBudgeting = ({ forecastData, scenarios }) => {
  const [selectedScenario, setSelectedScenario] = useState('current');
  const [viewType, setViewType] = useState('forecast'); // 'forecast' or 'scenarios'

  const scenarioOptions = [
    { id: 'current', label: 'Current Spending', color: '#1E40AF' },
    { id: 'optimized', label: 'AI Optimized', color: '#059669' },
    { id: 'conservative', label: 'Conservative', color: '#F59E0B' },
    { id: 'aggressive', label: 'Aggressive Savings', color: '#DC2626' }
  ];

  const getCurrentScenarioData = () => {
    return scenarios?.find(s => s?.id === selectedScenario) || scenarios?.[0];
  };

  const formatCurrency = (value) => {
    return `$${value?.toLocaleString()}`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-popover-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-muted-foreground">{entry?.dataKey}:</span>
              <span className="font-medium text-popover-foreground">
                {formatCurrency(entry?.value)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <Icon name="TrendingUp" size={20} color="white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Predictive Budgeting</h2>
            <p className="text-sm text-muted-foreground">AI-powered financial forecasting and scenario modeling</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewType === 'forecast' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewType('forecast')}
          >
            Forecast
          </Button>
          <Button
            variant={viewType === 'scenarios' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewType('scenarios')}
          >
            Scenarios
          </Button>
        </div>
      </div>
      {viewType === 'forecast' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-muted/30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Calendar" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">Month-End Balance</span>
              </div>
              <div className="text-2xl font-bold text-foreground">
                {formatCurrency(forecastData?.monthEndBalance)}
              </div>
              <div className="flex items-center space-x-1 mt-1">
                <Icon 
                  name={forecastData?.balanceChange >= 0 ? "TrendingUp" : "TrendingDown"} 
                  size={12} 
                  className={forecastData?.balanceChange >= 0 ? "text-success" : "text-error"}
                />
                <span className={`text-xs ${forecastData?.balanceChange >= 0 ? "text-success" : "text-error"}`}>
                  {forecastData?.balanceChange >= 0 ? '+' : ''}{formatCurrency(forecastData?.balanceChange)} vs last month
                </span>
              </div>
            </div>

            <div className="bg-muted/30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Target" size={16} className="text-warning" />
                <span className="text-sm font-medium text-foreground">Projected Savings</span>
              </div>
              <div className="text-2xl font-bold text-foreground">
                {formatCurrency(forecastData?.projectedSavings)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {((forecastData?.projectedSavings / forecastData?.totalIncome) * 100)?.toFixed(1)}% of income
              </div>
            </div>

            <div className="bg-muted/30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="AlertTriangle" size={16} className="text-error" />
                <span className="text-sm font-medium text-foreground">Risk Level</span>
              </div>
              <div className="text-lg font-bold text-foreground">
                {forecastData?.riskLevel}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Based on spending volatility
              </div>
            </div>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData?.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="month" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  tickFormatter={formatCurrency}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="balance" 
                  stroke="var(--color-primary)" 
                  strokeWidth={2}
                  dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="var(--color-accent)" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
      {viewType === 'scenarios' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {scenarioOptions?.map((scenario) => (
              <Button
                key={scenario?.id}
                variant={selectedScenario === scenario?.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedScenario(scenario?.id)}
              >
                {scenario?.label}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Scenario Comparison</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={getCurrentScenarioData()?.comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="category" 
                      stroke="var(--color-muted-foreground)"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="var(--color-muted-foreground)"
                      fontSize={12}
                      tickFormatter={formatCurrency}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="current" fill="var(--color-secondary)" />
                    <Bar dataKey="projected" fill="var(--color-primary)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground">Scenario Impact</h3>
              <div className="space-y-3">
                {getCurrentScenarioData()?.impacts?.map((impact, index) => (
                  <div key={index} className="bg-muted/30 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{impact?.metric}</span>
                      <span className={`text-sm font-bold ${impact?.change >= 0 ? 'text-success' : 'text-error'}`}>
                        {impact?.change >= 0 ? '+' : ''}{formatCurrency(impact?.change)}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">{impact?.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Lightbulb" size={16} className="text-primary" />
              <span className="text-sm font-medium text-primary">Scenario Recommendation</span>
            </div>
            <p className="text-sm text-foreground">
              {getCurrentScenarioData()?.recommendation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictiveBudgeting;