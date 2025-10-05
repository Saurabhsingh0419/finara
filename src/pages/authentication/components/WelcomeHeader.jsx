import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeHeader = () => {
  return (
    <div className="text-center space-y-6 mb-8">
      {/* Logo */}
      <div className="flex justify-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-lg">
          <Icon name="TrendingUp" size={32} color="white" />
        </div>
      </div>

      {/* Welcome Text */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Welcome to Finara
        </h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          AI-powered wealth management that helps you achieve your financial goals
        </p>
      </div>

      {/* Key Benefits */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
        <div className="flex flex-col items-center space-y-2 p-4">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={20} className="text-accent" />
          </div>
          <div className="text-center">
            <h3 className="text-sm font-medium text-foreground">Smart Insights</h3>
            <p className="text-xs text-muted-foreground">AI-driven financial analysis</p>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-2 p-4">
          <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Target" size={20} className="text-success" />
          </div>
          <div className="text-center">
            <h3 className="text-sm font-medium text-foreground">Goal Tracking</h3>
            <p className="text-xs text-muted-foreground">Achieve financial milestones</p>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-2 p-4">
          <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="Shield" size={20} className="text-warning" />
          </div>
          <div className="text-center">
            <h3 className="text-sm font-medium text-foreground">Secure Platform</h3>
            <p className="text-xs text-muted-foreground">Bank-level security</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-center space-x-8 pt-4 border-t border-border">
        <div className="text-center">
          <div className="text-xl font-bold text-foreground">50K+</div>
          <div className="text-xs text-muted-foreground">Active Users</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold text-foreground">$2.5B+</div>
          <div className="text-xs text-muted-foreground">Assets Managed</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold text-foreground">99.9%</div>
          <div className="text-xs text-muted-foreground">Uptime</div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeHeader;