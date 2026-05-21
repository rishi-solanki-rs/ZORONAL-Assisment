import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import AddCompany from '../pages/AddCompany';
import CompanyDetails from '../pages/CompanyDetails';
import NotFound from '../pages/NotFound';

const AppRoutes = () => (
  <Routes>
    <Route element={<MainLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/add-company" element={<AddCompany />} />
      <Route path="/company/:id" element={<CompanyDetails />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
