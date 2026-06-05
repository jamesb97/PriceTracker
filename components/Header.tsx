import React from "react";
import { ShoppingCart, Plus, RefreshCw, LogOut, UserCircle } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

interface HeaderProps {
  onAddClick: () => void;
  onRefreshClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddClick, onRefreshClick }) => {
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-gray-900 leading-none">
                Price Tracker
              </span>
              <span className="text-xs text-indigo-600 font-medium tracking-wider">
                AI POWERED
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onRefreshClick}
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg font-medium transition-all active:scale-95"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={onAddClick}
              className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg font-medium transition-all active:scale-95 shadow-md hover:shadow-lg"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Track Product</span>
              <span className="sm:hidden">Add</span>
            </button>

            {user && (
              <div className="flex items-center gap-2 ml-2 pl-3 border-l border-gray-200">
                <div className="hidden sm:flex items-center gap-1.5 text-sm text-gray-600">
                  <UserCircle className="w-5 h-5 text-gray-400" />
                  <span className="font-medium">{user.name}</span>
                </div>
                <button
                  onClick={signOut}
                  className="flex items-center gap-1.5 text-gray-500 hover:text-red-600 px-2 py-2 rounded-lg hover:bg-red-50 transition-colors"
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm">Sign out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
