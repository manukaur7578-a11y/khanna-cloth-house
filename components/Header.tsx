
import React from 'react';
import { View } from '../types';

interface HeaderProps {
  currentView: View;
  onNavigate: (view: View) => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate, cartCount }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('customer')}>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              KHANNA CLOTH HUB
            </span>
          </div>

          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => onNavigate('customer')}
              className={`${currentView === 'customer' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500 hover:text-gray-900'} px-1 py-4 text-sm font-medium`}
            >
              Shop Local
            </button>
            <button 
              onClick={() => onNavigate('seller')}
              className={`${currentView === 'seller' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500 hover:text-gray-900'} px-1 py-4 text-sm font-medium`}
            >
              Seller Hub
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onNavigate('checkout')}
              className="relative p-2 text-gray-500 hover:text-gray-900 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
