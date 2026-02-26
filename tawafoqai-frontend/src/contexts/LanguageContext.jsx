import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const LanguageContext = createContext(null);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  ar: {
    // Navigation
    dashboard: 'لوحة التحكم',
    search: 'البحث',
    regulations: 'اللوائح',
    reports: 'التقارير',
    settings: 'الإعدادات',
    logout: 'تسجيل الخروج',
    
    // Common
    welcome: 'مرحباً',
    loading: 'جاري التحميل...',
    save: 'حفظ',
    cancel: 'إلغاء',
    delete: 'حذف',
    edit: 'تعديل',
    create: 'إنشاء',
    search_placeholder: 'ابحث في اللوائح والقوانين...',
    no_results: 'لا توجد نتائج',
    
    // Dashboard
    total_regulations: 'إجمالي اللوائح',
    recent_updates: 'التحديثات الأخيرة',
    compliance_score: 'مؤشر الالتزام',
    active_projects: 'المشاريع النشطة',
    
    // Regulations
    regulation_title: 'عنوان اللائحة',
    category: 'التصنيف',
    status: 'الحالة',
    last_updated: 'آخر تحديث',
    effective_date: 'تاريخ النفاذ',
    
    // Settings
    profile: 'الملف الشخصي',
    notifications: 'الإشعارات',
    language: 'اللغة',
    theme: 'المظهر',
    
    // Auth
    login: 'تسجيل الدخول',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    forgot_password: 'نسيت كلمة المرور؟',
  },
  en: {
    // Navigation
    dashboard: 'Dashboard',
    search: 'Search',
    regulations: 'Regulations',
    reports: 'Reports',
    settings: 'Settings',
    logout: 'Logout',
    
    // Common
    welcome: 'Welcome',
    loading: 'Loading...',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    create: 'Create',
    search_placeholder: 'Search regulations and laws...',
    no_results: 'No results found',
    
    // Dashboard
    total_regulations: 'Total Regulations',
    recent_updates: 'Recent Updates',
    compliance_score: 'Compliance Score',
    active_projects: 'Active Projects',
    
    // Regulations
    regulation_title: 'Regulation Title',
    category: 'Category',
    status: 'Status',
    last_updated: 'Last Updated',
    effective_date: 'Effective Date',
    
    // Settings
    profile: 'Profile',
    notifications: 'Notifications',
    language: 'Language',
    theme: 'Theme',
    
    // Auth
    login: 'Login',
    email: 'Email',
    password: 'Password',
    forgot_password: 'Forgot password?',
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('tawafoq_language') || 'ar';
  });

  const [dir, setDir] = useState(language === 'ar' ? 'rtl' : 'ltr');

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [dir, language]);

  const toggleLanguage = useCallback(() => {
    const newLang = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
    setDir(newLang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('tawafoq_language', newLang);
  }, [language]);

  const setLanguagePref = useCallback((lang) => {
    setLanguage(lang);
    setDir(lang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('tawafoq_language', lang);
  }, []);

  const t = useCallback((key) => {
    return translations[language]?.[key] || key;
  }, [language]);

  const value = {
    language,
    dir,
    toggleLanguage,
    setLanguage: setLanguagePref,
    t,
    isRTL: dir === 'rtl',
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;