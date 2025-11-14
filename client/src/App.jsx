import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AllNews from './components/AllNews';
import TopHeadlines from './components/TopHeadlines';
import CountryNews from './components/CountryNews';

function App() {
  return (
    <Router>
      <Header />
      <main className="pt-24 min-h-screen">
        <Routes>
          <Route path="/" element={<AllNews />} />
          <Route path="/top-headlines/:category" element={<TopHeadlines />} />
          <Route path="/country/:iso" element={<CountryNews />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
