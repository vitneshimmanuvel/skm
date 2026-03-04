import React, { Suspense } from 'react';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './src/pages/Home';
import Vehicles from './src/pages/Vehicles';
import Drivers from './src/pages/Drivers';
import GPS from './src/pages/GPS';
import Fuel from './src/pages/Fuel';
import FASTag from './src/pages/FASTag';
import Maintenance from './src/pages/Maintenance';
import Tyres from './src/pages/Tyres';
import Trips from './src/pages/Trips';
import Inventory from './src/pages/Inventory';
import Reports from './src/pages/Reports';
import Alerts from './src/pages/Alerts';
import SAPExport from './src/pages/SAPExport';
import Settings from './src/pages/Settings';
import NotFound from './src/pages/NotFound';

const App: React.FC = () => {
  return (
    <Theme appearance="dark" radius="large" scaling="100%">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/gps" element={<GPS />} />
          <Route path="/fuel" element={<Fuel />} />
          <Route path="/fastag" element={<FASTag />} />
          <Route path="/maintenance" element={<Maintenance />} />
          <Route path="/tyres" element={<Tyres />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/sap-export" element={<SAPExport />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="dark"
        />
      </Router>
    </Theme>
  );
};

export default App;