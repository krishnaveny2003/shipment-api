
import React from 'react';
import {
  BrowserRouter as Router,
  Route,
  Routes
} from 'react-router-dom';

import Footer from './components/Footer';
import Header from './components/Header';
import ListShipmentComponent from './components/ListShipmentComponent';
import ShipmentFormComponent from './components/ShipmentFormComponent';

const App: React.FC = () => {
  return (
    <Router>
      <Header />

      <div className="container mt-4 mb-5 pb-5">
        <Routes>
          {/* Shipment List */}
          <Route
            path="/"
            element={<ListShipmentComponent />}
          />

          {/* Add Shipment */}
          <Route
            path="/add-shipment"
            element={<ShipmentFormComponent />}
          />

          {/* Update Shipment */}
          <Route
            path="/update-shipment/:id"
            element={<ShipmentFormComponent />}
          />

          {/* Page Not Found */}
          <Route
            path="*"
            element={
              <h3 className="text-center text-danger">
                Page not found
              </h3>
            }
          />
        </Routes>
      </div>

      <Footer />
    </Router>
  );
};

export default App;
