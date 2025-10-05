import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecuritySection = ({ user, onSecurityUpdate }) => {
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(user?.twoFactorEnabled || false);

  const activeSessions = [
    {
      id: 1,
      device: "MacBook Pro",
      browser: "Chrome 118.0",
      location: "New York, NY",
      lastActive: "2 minutes ago",
      isCurrent: true
    },
    {
      id: 2,
      device: "iPhone 15 Pro",
      browser: "Safari Mobile",
      location: "New York, NY",
      lastActive: "1 hour ago",
      isCurrent: false
    },
    {
      id: 3,
      device: "Windows PC",
      browser: "Edge 118.0",
      location: "Boston, MA",
      lastActive: "2 days ago",
      isCurrent: false
    }
  ];

  const loginHistory = [
    {
      id: 1,
      timestamp: "2025-10-05 14:30:00",
      device: "MacBook Pro",
      location: "New York, NY",
      status: "success"
    },
    {
      id: 2,
      timestamp: "2025-10-04 09:15:00",
      device: "iPhone 15 Pro",
      location: "New York, NY",
      status: "success"
    },
    {
      id: 3,
      timestamp: "2025-10-03 16:45:00",
      device: "Windows PC",
      location: "Boston, MA",
      status: "success"
    },
    {
      id: 4,
      timestamp: "2025-10-02 11:20:00",
      device: "Unknown Device",
      location: "Los Angeles, CA",
      status: "failed"
    }
  ];

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
    if (passwordErrors?.[field]) {
      setPasswordErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validatePassword = () => {
    const errors = {};
    
    if (!passwordData?.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }
    
    if (!passwordData?.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (passwordData?.newPassword?.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters';
    }
    
    if (passwordData?.newPassword !== passwordData?.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setPasswordErrors(errors);
    return Object.keys(errors)?.length === 0;
  };

  const handlePasswordSubmit = async () => {
    if (!validatePassword()) return;

    setIsChangingPassword(true);
    // Mock password change
    setTimeout(() => {
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordForm(false);
      setIsChangingPassword(false);
      onSecurityUpdate({ passwordChanged: true });
    }, 2000);
  };

  const handleTwoFactorToggle = async (enabled) => {
    setTwoFactorEnabled(enabled);
    // Mock 2FA toggle
    setTimeout(() => {
      onSecurityUpdate({ twoFactorEnabled: enabled });
    }, 1000);
  };

  const handleTerminateSession = (sessionId) => {
    // Mock session termination
    console.log('Terminating session:', sessionId);
  };

  return (
    <div className="space-y-6">
      {/* Password Management */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Password</h3>
          <Button
            variant="outline"
            size="sm"
            iconName="Key"
            iconPosition="left"
            onClick={() => setShowPasswordForm(!showPasswordForm)}
          >
            Change Password
          </Button>
        </div>

        {showPasswordForm && (
          <div className="space-y-4 pt-4 border-t border-border">
            <Input
              label="Current Password"
              type="password"
              value={passwordData?.currentPassword}
              onChange={(e) => handlePasswordChange('currentPassword', e?.target?.value)}
              error={passwordErrors?.currentPassword}
              required
            />

            <Input
              label="New Password"
              type="password"
              value={passwordData?.newPassword}
              onChange={(e) => handlePasswordChange('newPassword', e?.target?.value)}
              error={passwordErrors?.newPassword}
              description="Must be at least 8 characters long"
              required
            />

            <Input
              label="Confirm New Password"
              type="password"
              value={passwordData?.confirmPassword}
              onChange={(e) => handlePasswordChange('confirmPassword', e?.target?.value)}
              error={passwordErrors?.confirmPassword}
              required
            />

            <div className="flex space-x-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setShowPasswordForm(false);
                  setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                  setPasswordErrors({});
                }}
                disabled={isChangingPassword}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                loading={isChangingPassword}
                onClick={handlePasswordSubmit}
              >
                Update Password
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Two-Factor Authentication */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Two-Factor Authentication</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Add an extra layer of security to your account
            </p>
          </div>
          <Checkbox
            checked={twoFactorEnabled}
            onChange={(e) => handleTwoFactorToggle(e?.target?.checked)}
          />
        </div>

        {twoFactorEnabled && (
          <div className="mt-4 p-4 bg-success/10 border border-success/20 rounded-lg">
            <div className="flex items-center text-success">
              <Icon name="Shield" size={16} className="mr-2" />
              <span className="text-sm font-medium">Two-factor authentication is enabled</span>
            </div>
            <p className="text-xs text-success/80 mt-1">
              Your account is protected with 2FA using your authenticator app
            </p>
          </div>
        )}
      </div>
      {/* Active Sessions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Active Sessions</h3>
        <div className="space-y-3">
          {activeSessions?.map((session) => (
            <div key={session?.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                  <Icon 
                    name={session?.device?.includes('iPhone') ? 'Smartphone' : 
                          session?.device?.includes('MacBook') ? 'Laptop' : 'Monitor'} 
                    size={20} 
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {session?.device} • {session?.browser}
                    {session?.isCurrent && (
                      <span className="ml-2 px-2 py-0.5 bg-success/10 text-success text-xs rounded-full">
                        Current
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {session?.location} • {session?.lastActive}
                  </p>
                </div>
              </div>
              {!session?.isCurrent && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleTerminateSession(session?.id)}
                >
                  Terminate
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Login History */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Login Activity</h3>
        <div className="space-y-3">
          {loginHistory?.map((login) => (
            <div key={login?.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${
                  login?.status === 'success' ? 'bg-success' : 'bg-error'
                }`}></div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {login?.device} • {login?.location}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(login.timestamp)?.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs ${
                login?.status === 'success' ?'bg-success/10 text-success' :'bg-error/10 text-error'
              }`}>
                {login?.status === 'success' ? 'Success' : 'Failed'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SecuritySection;