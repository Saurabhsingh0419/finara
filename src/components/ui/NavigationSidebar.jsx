import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Icon from '../AppIcon';

const NavigationSidebar = ({ isCollapsed = false, onToggleCollapse }) => {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: 'Home',
      tooltip: 'Financial overview and AI insights'
    },
    {
      label: 'Accounts',
      path: '/account-management',
      icon: 'Wallet',
      tooltip: 'Manage your financial accounts'
    },
    {
      label: 'Transactions',
      path: '/transaction-management',
      icon: 'Receipt',
      tooltip: 'Track and categorize transactions'
    },
    {
      label: 'Budget',
      path: '/budget-planning',
      icon: 'PieChart',
      tooltip: 'AI-powered budget optimization'
    },
    {
      label: 'Profile',
      path: '/user-profile',
      icon: 'User',
      tooltip: 'Account settings and preferences'
    }
  ];

  const isActiveRoute = (path) => {
    return pathname === path;
  };

  const handleMobileToggle = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={handleMobileToggle}
        className="lg:hidden fixed top-4 left-4 z-300 p-2 rounded-lg bg-card border border-border shadow-financial-sm"
        aria-label="Toggle navigation menu"
      >
        <Icon name={isMobileOpen ? 'X' : 'Menu'} size={24} />
      </button>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-200"
          onClick={closeMobileMenu}
        />
      )}
      {/* Desktop Sidebar */}
      <aside
        className={`
          hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-100
          flex-col bg-card border-r border-border
          transition-all duration-200 ease-out
          ${isCollapsed ? 'w-16' : 'w-64'}
        `}
      >
        {/* Logo Section */}
        <div className="flex items-center h-16 px-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={20} color="white" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="text-lg font-semibold text-foreground">Finara</span>
                <span className="text-xs text-muted-foreground">Wealth Management</span>
              </div>
            )}
          </div>
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className={`ml-auto p-1 rounded-md hover:bg-muted transition-colors ${isCollapsed ? 'mx-auto' : ''}`}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <Icon name={isCollapsed ? 'ChevronRight' : 'ChevronLeft'} size={16} />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              href={item?.path}
              className={`
                nav-item group relative
                ${isActiveRoute(item?.path) ? 'nav-item-active' : 'nav-item-inactive'}
                ${isCollapsed ? 'justify-center px-2' : ''}
              `}
              title={isCollapsed ? item?.tooltip : ''}
            >
              <Icon 
                name={item?.icon} 
                size={20} 
                className={`${isCollapsed ? '' : 'mr-3'} flex-shrink-0`}
              />
              {!isCollapsed && (
                <span className="font-medium">{item?.label}</span>
              )}
              
              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-popover border border-border rounded-md shadow-financial-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-300">
                  <span className="text-sm text-popover-foreground">{item?.label}</span>
                </div>
              )}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          {!isCollapsed && (
            <div className="text-xs text-muted-foreground">
              <p>© 2025 Finara</p>
              <p>AI-Powered Wealth Management</p>
            </div>
          )}
        </div>
      </aside>
      {/* Mobile Sidebar */}
      <aside
        className={`
          lg:hidden fixed inset-y-0 left-0 z-300
          w-64 bg-card border-r border-border
          transform transition-transform duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo Section */}
        <div className="flex items-center h-16 px-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={20} color="white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-foreground">Finara</span>
              <span className="text-xs text-muted-foreground">Wealth Management</span>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              href={item?.path}
              onClick={closeMobileMenu}
              className={`
                nav-item
                ${isActiveRoute(item?.path) ? 'nav-item-active' : 'nav-item-inactive'}
              `}
            >
              <Icon name={item?.icon} size={20} className="mr-3 flex-shrink-0" />
              <span className="font-medium">{item?.label}</span>
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <div className="text-xs text-muted-foreground">
            <p>© 2025 Finara</p>
            <p>AI-Powered Wealth Management</p>
          </div>
        </div>
      </aside>
      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-100 bg-card border-t border-border">
        <div className="flex items-center justify-around py-2">
          {navigationItems?.slice(0, 4)?.map((item) => (
            <Link
              key={item?.path}
              href={item?.path}
              className={`
                flex flex-col items-center py-2 px-3 rounded-lg transition-colors duration-200
                ${isActiveRoute(item?.path) 
                  ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Icon name={item?.icon} size={20} />
              <span className="text-xs mt-1 font-medium">{item?.label}</span>
            </Link>
          ))}
          <button
            onClick={handleMobileToggle}
            className="flex flex-col items-center py-2 px-3 rounded-lg text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <Icon name="MoreHorizontal" size={20} />
            <span className="text-xs mt-1 font-medium">More</span>
          </button>
        </div>
      </nav>
    </>
  );
};

export default NavigationSidebar;