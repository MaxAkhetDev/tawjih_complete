// @ts-nocheck
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header.tsx';
import Sidebar from './Sidebar.tsx';
import NotificationManager from '../ui/NotificationManager.tsx';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarHovered, setSidebarHovered] = useState(false);

  const handleMenuClick = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleSidebarCollapse = (collapsed: boolean) => {
    setSidebarCollapsed(collapsed);
  };

  const handleSidebarHover = (hovered: boolean) => {
    setSidebarHovered(hovered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar fixe */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={handleSidebarClose}
        onCollapseChange={handleSidebarCollapse}
        onHoverChange={handleSidebarHover}
      />
      
      {/* Contenu principal avec marge correcte pour le sidebar */}
      <div className={`transition-all duration-300 ${
        sidebarCollapsed && !sidebarHovered ? 'md:ml-16' : 'md:ml-72'
      }`}>
        {/* Header */}
        <Header onMenuClick={handleMenuClick} />
        
        {/* Gestionnaire de notifications */}
        <div className="px-4 pt-4">
          <div className="max-w-7xl mx-auto">
            <NotificationManager />
          </div>
        </div>
        
        {/* Main content */}
        <main className="p-4">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;