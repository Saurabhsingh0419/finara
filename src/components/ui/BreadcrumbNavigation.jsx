import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '../AppIcon';

const BreadcrumbNavigation = ({ customBreadcrumbs = null, className = '' }) => {
  const pathname = usePathname();

  // Route mapping for breadcrumb labels
  const routeLabels = {
    '/dashboard': 'Dashboard',
    '/account-management': 'Account Management',
    '/transaction-management': 'Transaction Management',
    '/budget-planning': 'Budget Planning',
    '/user-profile': 'User Profile',
    '/authentication': 'Authentication'
  };

  // Generate breadcrumbs from pathname if no custom breadcrumbs provided
  const generateBreadcrumbs = () => {
    if (customBreadcrumbs) {
      return customBreadcrumbs;
    }

    const pathSegments = pathname?.split('/')?.filter(segment => segment !== '');
    
    // Always start with Dashboard as home
    const breadcrumbs = [
      {
        label: 'Dashboard',
        href: '/dashboard',
        isHome: true
      }
    ];

    // If we're not on dashboard, add current page
    if (pathname !== '/dashboard') {
      const currentLabel = routeLabels?.[pathname] || 'Page';
      breadcrumbs?.push({
        label: currentLabel,
        href: pathname,
        isCurrent: true
      });
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't render if only one breadcrumb (Dashboard) and we're on dashboard
  if (breadcrumbs?.length === 1 && pathname === '/dashboard') {
    return null;
  }

  return (
    <nav 
      aria-label="Breadcrumb" 
      className={`flex items-center space-x-2 text-sm ${className}`}
    >
      <ol className="flex items-center space-x-2">
        {breadcrumbs?.map((breadcrumb, index) => (
          <li key={breadcrumb?.href || index} className="flex items-center">
            {/* Separator */}
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={16} 
                className="text-muted-foreground mx-2" 
              />
            )}
            
            {/* Breadcrumb Item */}
            {breadcrumb?.isCurrent ? (
              <span 
                className="text-foreground font-medium"
                aria-current="page"
              >
                {breadcrumb?.isHome && (
                  <Icon name="Home" size={16} className="inline mr-1" />
                )}
                {breadcrumb?.label}
              </span>
            ) : (
              <Link
                href={breadcrumb?.href}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center"
              >
                {breadcrumb?.isHome && (
                  <Icon name="Home" size={16} className="mr-1" />
                )}
                {breadcrumb?.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

// Custom breadcrumb component for specific use cases
export const CustomBreadcrumb = ({ 
  items, 
  showHome = true, 
  className = '' 
}) => {
  const breadcrumbs = showHome 
    ? [
        {
          label: 'Dashboard',
          href: '/dashboard',
          isHome: true
        },
        ...items
      ]
    : items;

  return (
    <BreadcrumbNavigation 
      customBreadcrumbs={breadcrumbs} 
      className={className}
    />
  );
};

// Specialized breadcrumb for account details
export const AccountBreadcrumb = ({ 
  accountName, 
  accountId, 
  currentPage = null,
  className = '' 
}) => {
  const breadcrumbs = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      isHome: true
    },
    {
      label: 'Accounts',
      href: '/account-management'
    },
    {
      label: accountName || `Account ${accountId}`,
      href: `/account-management/${accountId}`,
      isCurrent: !currentPage
    }
  ];

  if (currentPage) {
    breadcrumbs?.push({
      label: currentPage,
      href: '#',
      isCurrent: true
    });
  }

  return (
    <BreadcrumbNavigation 
      customBreadcrumbs={breadcrumbs} 
      className={className}
    />
  );
};

// Specialized breadcrumb for transaction details
export const TransactionBreadcrumb = ({ 
  transactionId, 
  transactionDescription = null,
  className = '' 
}) => {
  const breadcrumbs = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      isHome: true
    },
    {
      label: 'Transactions',
      href: '/transaction-management'
    },
    {
      label: transactionDescription || `Transaction ${transactionId}`,
      href: `/transaction-management/${transactionId}`,
      isCurrent: true
    }
  ];

  return (
    <BreadcrumbNavigation 
      customBreadcrumbs={breadcrumbs} 
      className={className}
    />
  );
};

// Specialized breadcrumb for budget categories
export const BudgetBreadcrumb = ({ 
  categoryName, 
  categoryId, 
  currentPage = null,
  className = '' 
}) => {
  const breadcrumbs = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      isHome: true
    },
    {
      label: 'Budget Planning',
      href: '/budget-planning'
    },
    {
      label: categoryName || `Category ${categoryId}`,
      href: `/budget-planning/category/${categoryId}`,
      isCurrent: !currentPage
    }
  ];

  if (currentPage) {
    breadcrumbs?.push({
      label: currentPage,
      href: '#',
      isCurrent: true
    });
  }

  return (
    <BreadcrumbNavigation 
      customBreadcrumbs={breadcrumbs} 
      className={className}
    />
  );
};

export default BreadcrumbNavigation;