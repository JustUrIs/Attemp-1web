import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

// Import components
import BottomNavigation from './components/BottomNavigation';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import PlusScreen from './screens/PlusScreen';
import InboxScreen from './screens/InboxScreen';
import AccountScreen from './screens/AccountScreen';

function App() {
  const [currentTab, setCurrentTab] = useState('home');

  return (
    <Router>
      <div className="app">
        <div className="app-content">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/search" element={<SearchScreen />} />
              <Route path="/plus" element={<PlusScreen />} />
              <Route path="/inbox" element={<InboxScreen />} />
              <Route path="/account" element={<AccountScreen />} />
            </Routes>
          </AnimatePresence>
        </div>
        <BottomNavigation currentTab={currentTab} setCurrentTab={setCurrentTab} />
      </div>
    </Router>
  );
}

export default App;
