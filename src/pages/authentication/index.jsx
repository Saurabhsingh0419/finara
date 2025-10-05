import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WelcomeHeader from './components/WelcomeHeader';
import AuthenticationForm from './components/AuthenticationForm';
import SecurityBadges from './components/SecurityBadges';

const AuthenticationPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/dashboard');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="relative min-h-screen flex">
        {/* Left Panel - Welcome Content (Hidden on mobile) */}
        <div className="hidden lg:flex lg:w-1/2 xl:w-2/5 bg-card border-r border-border">
          <div className="flex flex-col justify-center px-12 py-16 w-full max-w-lg mx-auto">
            <WelcomeHeader />
            <div className="mt-12">
              <SecurityBadges />
            </div>
          </div>
        </div>

        {/* Right Panel - Authentication Form */}
        <div className="flex-1 lg:w-1/2 xl:w-3/5 flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            {/* Mobile Welcome Header */}
            <div className="lg:hidden mb-8">
              <WelcomeHeader />
            </div>

            {/* Authentication Form */}
            <div className="bg-card border border-border rounded-2xl shadow-xl p-8">
              <AuthenticationForm />
            </div>

            {/* Mobile Security Badges */}
            <div className="lg:hidden mt-8">
              <SecurityBadges />
            </div>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-xs text-muted-foreground">
                © {new Date()?.getFullYear()} Finara. All rights reserved.
              </p>
              <div className="flex items-center justify-center space-x-4 mt-2">
                <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </button>
                <span className="text-xs text-muted-foreground">•</span>
                <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </button>
                <span className="text-xs text-muted-foreground">•</span>
                <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                  Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationPage;