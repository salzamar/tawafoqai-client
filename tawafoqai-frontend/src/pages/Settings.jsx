import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { 
  User, 
  Bell, 
  Globe, 
  Moon, 
  Sun, 
  Shield,
  ChevronRight
} from 'lucide-react';

const Settings = () => {
  const { t, language, setLanguage, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const settingSections = [
    {
      title: 'Profile',
      title_ar: 'الملف الشخصي',
      icon: User,
      items: [
        { label: 'Personal Information', label_ar: 'المعلومات الشخصية', value: 'Demo User' },
        { label: 'Email', label_ar: 'البريد الإلكتروني', value: 'demo@tawafoq.ai' },
        { label: 'Role', label_ar: 'الدور', value: 'Administrator' },
      ]
    },
    {
      title: 'Notifications',
      title_ar: 'الإشعارات',
      icon: Bell,
      items: [
        { label: 'Email Alerts', label_ar: 'تنبيهات البريد الإلكتروني', type: 'toggle', value: true },
        { label: 'Regulatory Updates', label_ar: 'تحديثات اللوائح', type: 'toggle', value: true },
        { label: 'Deadline Reminders', label_ar: 'تذكيرات المواعيد النهائية', type: 'toggle', value: false },
      ]
    },
    {
      title: 'Security',
      title_ar: 'الأمان',
      icon: Shield,
      items: [
        { label: 'Two-Factor Auth', label_ar: 'المصادقة الثنائية', type: 'toggle', value: false },
        { label: 'Change Password', label_ar: 'تغيير كلمة المرور', type: 'link' },
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
          {t('settings')}
        </h1>
        <p className="text-secondary-500 dark:text-secondary-400 mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Language & Theme Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm border border-secondary-100 dark:border-secondary-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-primary-600" />
              <span className="font-medium text-secondary-900 dark:text-white">
                {language === 'ar' ? 'اللغة' : 'Language'}
              </span>
            </div>
            <button
              onClick={toggleLanguage}
              className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg font-medium hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors"
            >
              {language === 'ar' ? 'English' : 'العربية'}
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm border border-secondary-100 dark:border-secondary-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-primary-600" />
              ) : (
                <Sun className="w-5 h-5 text-primary-600" />
              )}
              <span className="font-medium text-secondary-900 dark:text-white">
                {language === 'ar' ? 'المظهر' : 'Theme'}
              </span>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded-lg font-medium hover:bg-secondary-200 dark:hover:bg-secondary-600 transition-colors"
            >
              {theme === 'dark' ? (
                <span className="flex items-center gap-2">
                  <Sun className="w-4 h-4" />
                  {language === 'ar' ? 'فاتح' : 'Light'}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Moon className="w-4 h-4" />
                  {language === 'ar' ? 'داكن' : 'Dark'}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      {settingSections.map((section, idx) => (
        <div 
          key={idx}
          className="bg-white dark:bg-secondary-800 rounded-xl shadow-sm border border-secondary-100 dark:border-secondary-700 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-secondary-100 dark:border-secondary-700 flex items-center gap-3">
            <section.icon className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              {language === 'ar' ? section.title_ar : section.title}
            </h2>
          </div>
          <div className="divide-y divide-secondary-100 dark:divide-secondary-700">
            {section.items.map((item, itemIdx) => (
              <div 
                key={itemIdx}
                className="px-6 py-4 flex items-center justify-between hover:bg-secondary-50 dark:hover:bg-secondary-700/50 transition-colors"
              >
                <span className="text-secondary-700 dark:text-secondary-300">
                  {language === 'ar' ? item.label_ar : item.label}
                </span>
                {item.type === 'toggle' ? (
                  <button
                    className={`w-12 h-6 rounded-full transition-colors ${
                      item.value ? 'bg-primary-600' : 'bg-secondary-300 dark:bg-secondary-600'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                      item.value ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                ) : item.type === 'link' ? (
                  <div className="flex items-center gap-2 text-primary-600">
                    <span className="text-sm">{item.value}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                ) : (
                  <span className="text-secondary-500 dark:text-secondary-400">{item.value}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Version Info */}
      <div className="text-center text-sm text-secondary-400">
        TawafoqAI v1.0.0 • MENA Regulatory Intelligence Platform
      </div>
    </div>
  );
};

export default Settings;
