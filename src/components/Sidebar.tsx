import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layers, KeySquare, Settings } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const loc = useLocation();
  const linkCls = (p:string)=>`flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800 ${loc.pathname.startsWith(p)?'font-semibold bg-gray-200 dark:bg-gray-800':''}`;
  return (
    <aside className="hidden md:flex w-56 flex-col border-r border-gray-200 dark:border-gray-800 p-2 gap-1">
      <Link to="/collections" className={linkCls('/collections')}><Layers className="w-4 h-4"/> Collections</Link>
      <Link to="/keys" className={linkCls('/keys')}><KeySquare className="w-4 h-4"/> API Keys</Link>
      <Link to="/settings" className={linkCls('/settings')}><Settings className="w-4 h-4"/> Settings</Link>
    </aside>
  );
};
