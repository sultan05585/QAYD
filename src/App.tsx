import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Users from './pages/Users';
import Admin from './pages/Admin';
import Invoices from './pages/Invoices';
import Expenses from './pages/Expenses';
import ReceiptVoucher from './pages/ReceiptVoucher';
import PaymentVoucher from './pages/PaymentVoucher';
import Reports from './pages/Reports';
import Layout from './components/Layout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/customers" element={<Layout><Customers /></Layout>} />
        <Route path="/projects" element={<Layout><Projects /></Layout>} />
        <Route path="/services" element={<Layout><Services /></Layout>} />
        <Route path="/users" element={<Layout><Users /></Layout>} />
        <Route path="/admin" element={<Layout><Admin /></Layout>} />
        <Route path="/invoices" element={<Layout><Invoices /></Layout>} />
        <Route path="/expenses" element={<Layout><Expenses /></Layout>} />
        <Route path="/receipt-voucher" element={<Layout><ReceiptVoucher /></Layout>} />
        <Route path="/payment-voucher" element={<Layout><PaymentVoucher /></Layout>} />
        <Route path="/reports" element={<Layout><Reports /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;