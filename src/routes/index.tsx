import { Route, Routes } from 'react-router-dom';
import DashboardPage from '../modules/dashboard/pages/DashboardPage';
import CarListPage from '../modules/cars/pages/CarListPage';
import CarDetailPage from '../modules/cars/pages/CarDetailPage';
import CarFormPage from '../modules/cars/pages/CarFormPage';
import CustomerListPage from '../modules/customers/pages/CustomerListPage';
import CustomerDetailPage from '../modules/customers/pages/CustomerDetailPage';
import CustomerFormPage from '../modules/customers/pages/CustomerFormPage';
import RentalListPage from '../modules/rentals/pages/RentalListPage';
import RentalDetailPage from '../modules/rentals/pages/RentalDetailPage';
import RentalFormPage from '../modules/rentals/pages/RentalFormPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />

      <Route path="/cars" element={<CarListPage />} />
      <Route path="/cars/new" element={<CarFormPage />} />
      <Route path="/cars/:id" element={<CarDetailPage />} />
      <Route path="/cars/:id/edit" element={<CarFormPage />} />

      <Route path="/customers" element={<CustomerListPage />} />
      <Route path="/customers/new" element={<CustomerFormPage />} />
      <Route path="/customers/:id" element={<CustomerDetailPage />} />
      <Route path="/customers/:id/edit" element={<CustomerFormPage />} />

      <Route path="/rentals" element={<RentalListPage />} />
      <Route path="/rentals/new" element={<RentalFormPage />} />
      <Route path="/rentals/:id" element={<RentalDetailPage />} />
      <Route path="/rentals/:id/edit" element={<RentalFormPage />} />
    </Routes>
  );
}

export default AppRoutes;