import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import Sidebar from '../Sidebar/Sidebar';
import { useLanguage } from '../../contexts/LanguageContext';

const Layout = () => {
  const { dir } = useLanguage();
  
  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900" dir={dir}>
      <Header />
      <div className="flex pt-16">
        <Sidebar />
        <main className="flex-1 lg:mr-64 transition-all duration-300">
          <div className="p-4 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;