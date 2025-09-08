














import './App.css';
import React, { useState } from 'react';

import Navbar from './Component/Navbar';
import NavbarHin from './Component/NavbarHin';
import HindiNews from './Component/HindiNews';
import News from './Component/News';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const App = () => {
  const [language, setLanguage] = useState('en'); // default English
  



  const renderRoutes = () => {
    if (language === 'hi') {
      return (
        <>
          <Route path="/" element={<HindiNews key="top" category="top" size={5} />} />
          <Route path="/business" element={<HindiNews key="business" category="business" size={5} />} />
          <Route path="/crime" element={<HindiNews key="crime" category="crime" size={5} />} />
          <Route path="/domestic" element={<HindiNews key="domestic" category="domestic" size={5} />} />
          <Route path="/education" element={<HindiNews key="education" category="education" size={5} />} />
          <Route path="/environment" element={<HindiNews key="environment" category="environment" size={5} />} />
          <Route path="/food" element={<HindiNews key="food" category="food" size={5} />} />
          <Route path="/health" element={<HindiNews key="health" category="health" size={5} />} />
          <Route path="/lifestyle" element={<HindiNews key="lifestyle" category="lifestyle" size={5} />} />
          <Route path="/politics" element={<HindiNews key="politics" category="politics" size={5} />} />
          <Route path="/science" element={<HindiNews key="science" category="science" size={5} />} />
          <Route path="/sports" element={<HindiNews key="sports" category="sports" size={5} />} />
          <Route path="/technology" element={<HindiNews key="technology" category="technology" size={5} />} />
          <Route path="/tourism" element={<HindiNews key="tourism" category="tourism" size={5} />} />
          <Route path="/world" element={<HindiNews key="world" category="world" size={5} />} />
          <Route path="/other" element={<HindiNews key="other" category="other" size={5} />} />
          <Route path="/entertainment" element={<HindiNews key="entertainment" category="entertainment" size={5} />} />
        </>
      );
    } else {
      return (
        <>
          <Route path="/" element={<News key="general" pageSize={9} country="us" category="general" />} />
          <Route path="/business" element={<News key="business" pageSize={9} country="us" category="business" />} />
          <Route path="/entertainment" element={<News key="entertainment" pageSize={9} country="us" category="entertainment" />} />
          <Route path="/health" element={<News key="health" pageSize={9} country="us" category="health" />} />
          <Route path="/science" element={<News key="science" pageSize={9} country="us" category="science" />} />
          <Route path="/sports" element={<News key="sports" pageSize={9} country="us" category="sports" />} />
          <Route path="/technology" element={<News key="technology" pageSize={9} country="us" category="technology" />} />
        </>
      );
    }
  };

  return (
    <Router>
      {language === 'hi'
        ? <NavbarHin setLanguage={setLanguage} />
        : <Navbar setLanguage={setLanguage} />}
      <Routes>
        {renderRoutes()}
      </Routes>
    </Router>
  );
};

export default App;


