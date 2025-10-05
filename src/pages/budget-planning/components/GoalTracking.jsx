import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GoalTracking = ({ goals, onUpdateGoal, onCreateGoal }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [newGoal, setNewGoal] = useState({
    title: '',
    targetAmount: '',
    currentAmount: '',
    targetDate: '',
    category: 'savings',
    description: ''
  });

  const goalCategories = [
    { id: 'savings', label: 'Emergency Fund', icon: 'Shield', color: 'bg-success' },
    { id: 'vacation', label: 'Vacation', icon: 'Plane', color: 'bg-accent' },
    { id: 'house', label: 'House Down Payment', icon: 'Home', color: 'bg-primary' },
    { id: 'car', label: 'Car Purchase', icon: 'Car', color: 'bg-warning' },
    { id: 'education', label: 'Education', icon: 'GraduationCap', color: 'bg-secondary' },
    { id: 'retirement', label: 'Retirement', icon: 'PiggyBank', color: 'bg-error' },
    { id: 'other', label: 'Other', icon: 'Target', color: 'bg-muted' }
  ];

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100);
  };

  const getTimeRemaining = (targetDate) => {
    const now = new Date();
    const target = new Date(targetDate);
    const diffTime = target - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return '1 day left';
    if (diffDays < 30) return `${diffDays} days left`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months left`;
    return `${Math.ceil(diffDays / 365)} years left`;
  };

  const getRequiredMonthlySaving = (current, target, targetDate) => {
    const now = new Date();
    const target_date = new Date(targetDate);
    const monthsRemaining = Math.max(1, (target_date - now) / (1000 * 60 * 60 * 24 * 30));
    return (target - current) / monthsRemaining;
  };

  const handleCreateGoal = () => {
    if (newGoal?.title && newGoal?.targetAmount && newGoal?.targetDate) {
      const goalData = {
        ...newGoal,
        id: Date.now()?.toString(),
        targetAmount: parseFloat(newGoal?.targetAmount),
        currentAmount: parseFloat(newGoal?.currentAmount) || 0,
        createdAt: new Date()?.toISOString()
      };
      onCreateGoal(goalData);
      setNewGoal({
        title: '',
        targetAmount: '',
        currentAmount: '',
        targetDate: '',
        category: 'savings',
        description: ''
      });
      setShowCreateModal(false);
    }
  };

  const getCategoryInfo = (categoryId) => {
    return goalCategories?.find(cat => cat?.id === categoryId) || goalCategories?.[0];
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Target" size={20} color="white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Financial Goals</h2>
            <p className="text-sm text-muted-foreground">Track progress toward your financial objectives</p>
          </div>
        </div>
        <Button
          variant="default"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          iconSize={14}
          onClick={() => setShowCreateModal(true)}
        >
          Add Goal
        </Button>
      </div>
      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals?.map((goal) => {
          const categoryInfo = getCategoryInfo(goal?.category);
          const progressPercentage = getProgressPercentage(goal?.currentAmount, goal?.targetAmount);
          const timeRemaining = getTimeRemaining(goal?.targetDate);
          const requiredMonthlySaving = getRequiredMonthlySaving(goal?.currentAmount, goal?.targetAmount, goal?.targetDate);
          
          return (
            <div 
              key={goal?.id}
              className={`bg-muted/30 rounded-lg p-4 border border-border cursor-pointer transition-all duration-200 hover:bg-muted/50 ${
                selectedGoal?.id === goal?.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedGoal(selectedGoal?.id === goal?.id ? null : goal)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${categoryInfo?.color}`}>
                    <Icon name={categoryInfo?.icon} size={20} color="white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{goal?.title}</h3>
                    <p className="text-sm text-muted-foreground">{categoryInfo?.label}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Edit2"
                  iconSize={14}
                  onClick={(e) => {
                    e?.stopPropagation();
                    // Handle edit goal
                  }}
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Progress</span>
                  <span className="text-sm font-medium text-foreground">
                    ${goal?.currentAmount?.toLocaleString()} / ${goal?.targetAmount?.toLocaleString()}
                  </span>
                </div>

                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">
                    {progressPercentage?.toFixed(1)}% complete
                  </span>
                  <span className={`font-medium ${
                    timeRemaining?.includes('Overdue') ? 'text-error' : 
                    timeRemaining?.includes('day') ? 'text-warning' : 'text-success'
                  }`}>
                    {timeRemaining}
                  </span>
                </div>

                {selectedGoal?.id === goal?.id && (
                  <div className="mt-4 pt-4 border-t border-border space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Target Date:</span>
                        <div className="font-medium text-foreground">
                          {new Date(goal.targetDate)?.toLocaleDateString()}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Remaining:</span>
                        <div className="font-medium text-foreground">
                          ${(goal?.targetAmount - goal?.currentAmount)?.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div className="bg-primary/5 rounded-md p-3 border border-primary/20">
                      <div className="flex items-center space-x-2 mb-1">
                        <Icon name="Calculator" size={14} className="text-primary" />
                        <span className="text-sm font-medium text-primary">Monthly Savings Needed</span>
                      </div>
                      <div className="text-lg font-bold text-foreground">
                        ${requiredMonthlySaving?.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        To reach your goal on time
                      </p>
                    </div>

                    {goal?.description && (
                      <div>
                        <span className="text-sm text-muted-foreground">Description:</span>
                        <p className="text-sm text-foreground mt-1">{goal?.description}</p>
                      </div>
                    )}

                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Plus"
                        iconSize={14}
                        onClick={(e) => {
                          e?.stopPropagation();
                          // Handle add money to goal
                        }}
                      >
                        Add Money
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Calendar"
                        iconSize={14}
                        onClick={(e) => {
                          e?.stopPropagation();
                          // Handle adjust target date
                        }}
                      >
                        Adjust Date
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {/* Create Goal Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-300 p-4">
          <div className="bg-card rounded-lg border border-border p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Create New Goal</h3>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                iconSize={16}
                onClick={() => setShowCreateModal(false)}
              />
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Goal Title</label>
                <input
                  type="text"
                  value={newGoal?.title}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, title: e?.target?.value }))}
                  placeholder="e.g., Emergency Fund"
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Category</label>
                <select
                  value={newGoal?.category}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, category: e?.target?.value }))}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {goalCategories?.map(category => (
                    <option key={category?.id} value={category?.id}>
                      {category?.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Target Amount</label>
                  <input
                    type="number"
                    value={newGoal?.targetAmount}
                    onChange={(e) => setNewGoal(prev => ({ ...prev, targetAmount: e?.target?.value }))}
                    placeholder="10000"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Current Amount</label>
                  <input
                    type="number"
                    value={newGoal?.currentAmount}
                    onChange={(e) => setNewGoal(prev => ({ ...prev, currentAmount: e?.target?.value }))}
                    placeholder="0"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Target Date</label>
                <input
                  type="date"
                  value={newGoal?.targetDate}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, targetDate: e?.target?.value }))}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Description (Optional)</label>
                <textarea
                  value={newGoal?.description}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, description: e?.target?.value }))}
                  placeholder="Add any additional details about your goal..."
                  rows={3}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleCreateGoal}
                disabled={!newGoal?.title || !newGoal?.targetAmount || !newGoal?.targetDate}
              >
                Create Goal
              </Button>
            </div>
          </div>
        </div>
      )}
      {goals?.length === 0 && !showCreateModal && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Target" size={32} className="text-primary" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No Financial Goals Yet</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Set your first financial goal to start tracking your progress
          </p>
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            onClick={() => setShowCreateModal(true)}
          >
            Create Your First Goal
          </Button>
        </div>
      )}
    </div>
  );
};

export default GoalTracking;