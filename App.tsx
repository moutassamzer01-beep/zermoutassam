
import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Dashboard from './components/Dashboard';
import SectionView from './components/SectionView';
import TestYourself from './components/TestYourself';
import { Category } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [view, setView] = useState<'dashboard' | 'section' | 'test'>('dashboard');

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleSelectCategory = (category: Category) => {
    setActiveCategory(category);
    setView('section');
  };

  const handleGoToTest = (category: Category) => {
    setActiveCategory(category);
    setView('test');
  };

  const handleBackToDashboard = () => {
    setActiveCategory(null);
    setView('dashboard');
  };

  if (!isAuthenticated) {
    return <WelcomeScreen onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {view === 'dashboard' && (
        <Dashboard onSelectCategory={handleSelectCategory} onSelectTest={handleGoToTest} />
      )}
      
      {view === 'section' && activeCategory && (
        <SectionView 
          category={activeCategory} 
          onBack={handleBackToDashboard} 
          onTest={() => setView('test')}
        />
      )}

      {view === 'test' && activeCategory && (
        <TestYourself 
          category={activeCategory} 
          onBack={() => setView('section')} 
          onExit={handleBackToDashboard}
        />
      )}
    </div>
  );
};

export default App;
