// @ts-nocheck
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header.tsx';
import Sidebar from './Sidebar.tsx';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleMenuClick = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Header onMenuClick={handleMenuClick} /> */}
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={handleSidebarClose} />
        <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
            <Header onMenuClick={handleMenuClick} />
            <main className="flex-1 p-6">
              <div className="max-w-7xl mx-auto">
                <Outlet />
              </div>
            </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;