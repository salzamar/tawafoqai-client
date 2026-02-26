import React from 'react';

export const Card = ({ children, className = '', padding = 'normal' }) => {
  const paddingClasses = {
    none: '',
    small: 'p-4',
    normal: 'p-6',
    large: 'p-8',
  };

  return (
    <div className={`bg-white dark:bg-secondary-800 rounded-xl shadow-sm border border-secondary-200 dark:border-secondary-700 ${paddingClasses[padding]} ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader = ({ title, subtitle, action, icon: Icon }) => (
  <div className="flex items-start justify-between mb-4">
    <div className="flex items-center gap-3">
      {Icon && (
        <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
        </div>
      )}
      <div>
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm text-secondary-500 dark:text-secondary-400">
            {subtitle}
          </p>
        )}
      </div>
    </div>
    {action && <div>{action}</div>}
  </div>
);

export const StatCard = ({ title, value, change, changeType = 'neutral', icon: Icon, trend }) => {
  const changeColors = {
    positive: 'text-success-600 dark:text-success-400',
    negative: 'text-error-600 dark:text-error-400',
    neutral: 'text-secondary-600 dark:text-secondary-400',
  };

  const changeIcons = {
    positive: '↑',
    negative: '↓',
    neutral: '→',
  };

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-secondary-500 dark:text-secondary-400">
            {title}
          </p>
          <p className="text-2xl font-bold text-secondary-900 dark:text-white mt-1">
            {value}
          </p>
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              <span className={changeColors[changeType]}>
                {changeIcons[changeType]} {Math.abs(change)}%
              </span>
              <span className="text-xs text-secondary-400">من الشهر الماضي</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
        )}
      </div>
    </Card>
  );
};

export const ProgressCard = ({ title, progress, total, subtitle }) => (
  <Card>
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-secondary-900 dark:text-white">{title}</h3>
        <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
          {progress}%
        </span>
      </div>
      <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2.5">
        <div
          className="bg-primary-600 h-2.5 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      {subtitle && (
        <p className="text-sm text-secondary-500 dark:text-secondary-400">{subtitle}</p>
      )}
    </div>
  </Card>
);

export default Card;