import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DashboardProvider } from './context/DashboardContext';
import { Layout } from './components/Layout';
import { AnalyticsScreen } from './pages/AnalyticsScreen';
import { ProductsScreen } from './pages/ProductsScreen';
import { AddProductScreen } from './pages/AddProductScreen';
import { EcommerceInsightsScreen } from './pages/EcommerceInsightsScreen';
import { LogisticsScreen } from './pages/LogisticsScreen';

const App: React.FC = () => {
  return (
    <DashboardProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<AnalyticsScreen />} />
            <Route path="products" element={<ProductsScreen />} />
            <Route path="products/add" element={<AddProductScreen />} />
            <Route path="ecommerce" element={<EcommerceInsightsScreen />} />
            <Route path="logistics" element={<LogisticsScreen />} />
          </Route>
        </Routes>
      </Router>
    </DashboardProvider>
  );
};

export default App;
