import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, ServerCog } from 'lucide-react';
import { useTypesense } from '../context/TypesenseContext';

export const Header: React.FC<{ dark:boolean; setDark:(v:boolean)=>void }> = ({dark,setDark})=>{
  const { cfg } = useTypesense();
  return (
    <header className="border-b border-gray-200 dark:border-gray-800 px-4 py-2 flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm opacity-80">
        <ServerCog className="w-4 h-4" />
        {cfg? (<span>{cfg.protocol}://{cfg.host}:{cfg.port}</span>) : (<span className="italic">Not connected</span>)}
      </div>
      <nav className="flex items-center gap-4 text-sm">
        <Link to="/collections" className="hover:underline">Collections</Link>
        <Link to="/keys" className="hover:underline">Keys</Link>
        <Link to="/settings" className="hover:underline">Settings</Link>
        <button onClick={()=>setDark(!dark)} className="ml-4 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800">{dark? <Sun className="w-4 h-4"/>:<Moon className="w-4 h-4"/>}</button>
      </nav>
    </header>
  );
};
