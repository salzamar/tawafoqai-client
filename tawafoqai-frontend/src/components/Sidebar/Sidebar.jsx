import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useIsMobile } from '../../hooks/useWindowSize';
import {
  LayoutDashboard,
  Search,
  BookOpen,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const Sidebar = () => {
  const { t, isRTL } = useLanguage();
  const location = useLocation();
  const isMobile = useIsMobile();
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: t('dashboard') },
    { path: '/search', icon: Search, label: t('search') },
    { path: '/regulations', icon: BookOpen, label: t('regulations') },
    { path: '/reports', icon: FileText, label: t('reports') },
    { path: '/settings', icon: Settings, label: t('settings') },
  ];

  // Don't render sidebar on mobile
  if (isMobile) {
    return null;
  }

  return (
    <aside
      className={`fixed right-0 top-16 h-[calc(100vh-4rem)] bg-white dark:bg-secondary-800 border-l border-secondary-200 dark:border-secondary-700 transition-all duration-300 z-40 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Collapse Toggle */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -left-3 top-4 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-md hover:bg-primary-700 transition-colors"
      >
        {isCollapsed ? (
          isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
        ) : (
          isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />
        )}
      </button>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                  : 'text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-700/50'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : ''}`} />
              {!isCollapsed && (
                <span className="font-medium text-sm">{item.label}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Section */}
      {!isCollapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-secondary-200 dark:border-secondary-700">
          <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg p-4 text-white">
            <p className="text-sm font-medium mb-1">النسخة التجريبية</p>
            <p className="text-xs opacity-80">جرب الميزات المتقدمة</p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;