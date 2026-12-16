
import React from 'react';
import Footer from './components/Footer';
import Header from './components/Header';

const App: React.FC = () => {
  return (
    <div>
      <Header />

      <div className="container mt-4 mb-5 pb-5">
        <p>Page content goes here.</p>
      </div>

      <Footer />
    </div>
  );
};

export default App;
