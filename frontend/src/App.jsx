import { BrowserRouter, Routes, Route, Outlet, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Store from "./pages/Store";
import Articals from "./pages/Articals";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Analytics from "./Dashboard/Pages/Analytics";
import D_Header from "./Dashboard/Components/D_Header";
import D_Menubar from "./Dashboard/Components/D_Menubar";
import Profile from "./Dashboard/Pages/Profile";
import Payment from "./Dashboard/Pages/Payment";
import MedicalLedger from "./Dashboard/Pages/Ledger";
import StaffAttendance from "./Dashboard/Pages/StaffAttendance";
import RegisterBook from "./Dashboard/Pages/RegisterBook";
import Products from "./Dashboard/Pages/Products";
import CompanyDirectory from "./Dashboard/Pages/CompanyDirectory";
import Purchase_Sale from "./Dashboard/Pages/Purchase_Sale";
import ShowLedger from "./Dashboard/Pages/ShowLedger";
import { isDemoSignedIn } from "./utils/demoSession";
import Loader from "./components/Loader";

function ProtectedCompanyDirectory() {
  return isDemoSignedIn()
    ? <CompanyDirectory />
    : <Navigate to="/login" replace state={{ from: "/dashboard/companies" }} />;
}

/* ---------- PUBLIC LAYOUT ---------- */
function PublicLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Header setSidebarOpen={setSidebarOpen} />
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <Outlet />
      <Footer />
    </>
  );
}

/* ---------- DASHBOARD LAYOUT (FIXED) ---------- */
function DashboardLayout() {
  const location = useLocation();
  const [mobileMenubarOpen, setMobileMenubarOpen] = useState(false);

  const showHeader = ["/dashboard", "/dashboard/analytics", "/dashboard/profile"].includes(location.pathname);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_85%_10%,rgba(20,184,166,0.10),transparent_28rem),linear-gradient(135deg,#f8fafc_0%,#eef7f4_100%)]">
      <D_Menubar mobileMenubarOpen={mobileMenubarOpen} setMobileMenubarOpen={setMobileMenubarOpen} />
      <div className="min-h-screen md:ml-72">
        {showHeader && <D_Header setMobileMenubarOpen={setMobileMenubarOpen} />}
        <div className="px-4 md:px-6 pb-24">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

/* ---------- APP ---------- */
export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && <Loader onFinish={() => setShowIntro(false)} />}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="products" element={<Store />} />
          </Route>

          {/* Standalone pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/articals" element={<Articals />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="profile" element={<Profile />} />
            <Route path="payment" element={<Payment />} />
            <Route path="ledger" element={<MedicalLedger />} />
            <Route path="ledger/:partyId" element={<ShowLedger />} />
            <Route path="staffattendance" element={<StaffAttendance />} />
            <Route path="registerbook" element={<RegisterBook />} />
            <Route path="products" element={<Products />} />
            <Route path="companies" element={<ProtectedCompanyDirectory />} />
            <Route path="purchase-sale" element={<Purchase_Sale />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
