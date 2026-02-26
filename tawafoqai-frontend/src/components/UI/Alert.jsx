import React from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export const Alert = ({ 
  children, 
  variant = 'info', 
  title,
  onClose,
  className = '' 
}) => {
  const variants = {
    info: {
      container: 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800',
      icon: 'text-primary-600 dark:text-primary-400',
      title: 'text-primary-800 dark:text-primary-200',
      text: 'text-primary-700 dark:text-primary-300',
    },
    success: {
      container: 'bg-success-50 dark:bg-success-900/20 border-success-200 dark:border-success-800',
      icon: 'text-success-600 dark:text-success-400',
      title: 'text-success-800 dark:text-success-200',
      text: 'text-success-700 dark:text-success-300',
    },
    warning: {
      container: 'bg-warning-50 dark:bg-warning-900/20 border-warning-200 dark:border-warning-800',
      icon: 'text-warning-600 dark:text-warning-400',
      title: 'text-warning-800 dark:text-warning-200',
      text: 'text-warning-700 dark:text-warning-300',
    },
    error: {
      container: 'bg-error-50 dark:bg-error-900/20 border-error-200 dark:border-error-800',
      icon: 'text-error-600 dark:text-error-400',
      title: 'text-error-800 dark:text-error-200',
      text: 'text-error-700 dark:text-error-300',
    },
  };

  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertCircle,
    error: AlertCircle,
  };

  const Icon = icons[variant];
  const styles = variants[variant];

  return (
    <div className={`rounded-lg border p-4 ${styles.container} ${className}`}>
      <div className="flex gap-3">
        <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${styles.icon}`} />
        <div className="flex-1">
          {title && (
            <h3 className={`text-sm font-medium mb-1 ${styles.title}`}>
              {title}
            </h3>
          )}
          <div className={`text-sm ${styles.text}`}>
            {children}
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className={`flex-shrink-0 -mr-1 -mt-1 p-1 rounded hover:bg-black/5 dark:hover:bg-white/5 ${styles.icon}`}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export const EmptyState = ({ 
  icon: Icon, 
  title, 
  description, 
  action,
  className = '' 
}) => (
  <div className={`text-center py-12 px-4 ${className}`}>
    {Icon && (
      <div className="w-16 h-16 bg-secondary-100 dark:bg-secondary-700 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon className="w-8 h-8 text-secondary-400" />
      </div>
    )}
    <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-1">
      {title}
    </h3>
    {description && (
      <p className="text-sm text-secondary-500 dark:text-secondary-400 mb-4 max-w-sm mx-auto">
        {description}
      </p>
    )}
    {action && <div>{action}</div>}
  </div>
);

export default Alert;