import React from 'react';
import logo from '../ui/assets/cka-logo.png';

const Navbar = () => {
  return (
    <header className="flex justify-between items-center p-4 md:p-6 bg-white shadow-sm border-b">
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <img src={logo} alt="CKA Logo" className="w-12 h-auto" />
        <h1 className="text-xl font-semibold text-gray-800 hidden sm:block">CKA Manager</h1>
      </div>

      {/* Email */}
      <div>
        <p className="text-sm md:text-base text-gray-600 font-medium">rbagade911@gmail.com</p>
      </div>
    </header>
  );
};

export default Navbar;
