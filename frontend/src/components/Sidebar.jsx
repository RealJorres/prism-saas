import React from "react";

export default function Sidebar({ menu = [] }) {
  return (
    <aside className="hidden lg:flex w-64 flex-col bg-white/90 backdrop-blur-sm border-r border-gray-200 p-6">
      {/* Logo/Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-sm">
            <span className="text-xl font-bold text-white">P</span>
          </div>
          <div className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
            PRISM
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menu.map((item) => (
          <a 
            key={item.href} 
            href={item.href}
            className="flex items-center gap-3 p-3 rounded-xl text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group"
          >
            {item.icon && (
              <div className="text-gray-500 group-hover:text-blue-500 transition-colors">
                <item.icon size={20} />
              </div>
            )}
            <span className="font-medium group-hover:text-blue-600">{item.label}</span>
            {item.badge && (
              <span className="ml-auto px-2 py-1 text-xs font-medium bg-blue-100 text-blue-600 rounded-full">
                {item.badge}
              </span>
            )}
          </a>
        ))}
      </nav>

      {/* User Profile/Footer */}
      <div className="mt-auto pt-6 border-t border-gray-100">

        {/* Version info */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>v1.0 • PRISM</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
