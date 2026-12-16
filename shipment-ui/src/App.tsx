
import React from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import ListShipmentComponent from './components/ListShipmentComponent';

const App: React.FC = () => {
  return (
    <div>
      <Header />

      <div className="container mt-4 mb-5 pb-5">
        <ListShipmentComponent />
      </div>

      <Footer />
    </div>
  );
};

export default App;
