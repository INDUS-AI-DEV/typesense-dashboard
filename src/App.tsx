import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import CollectionsPage from './pages/CollectionsPage';
import CollectionDetailPage from './pages/CollectionDetailPage';
import KeysPage from './pages/KeysPage';
import SynonymsPage from './pages/SynonymsPage';
import OverridesPage from './pages/OverridesPage';
import SettingsPage from './pages/SettingsPage';
import { TypesenseProvider } from './context/TypesenseContext';

export default function App() {
  const [dark, setDark] = useState<boolean>(() => localStorage.getItem('theme') === 'dark');
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('theme', dark?'dark':'light'); }, [dark]);
  return (
    <TypesenseProvider>
      <div className="h-full flex bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header dark={dark} setDark={setDark} />
          <main className="flex-1 overflow-auto p-4">
            <Routes>
              <Route path="/" element={<Navigate to="/collections" />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/collections/:name" element={<CollectionDetailPage />} />
              <Route path="/synonyms/:name" element={<SynonymsPage />} />
              <Route path="/overrides/:name" element={<OverridesPage />} />
              <Route path="/keys" element={<KeysPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<div>404</div>} />
            </Routes>
          </main>
        </div>
      </div>
    </TypesenseProvider>
  );
}
