import { BrowserRouter, Routes, Route, Outlet, Navigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import Intro from "./Components/IntroLoader";
import Loader from "./Components/Loader";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Sidebar from "./Components/Sidebar";

import Landing from "./Pages/Landing";
import Store from "./Pages/Store";
import Articals from "./Pages/Articals";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

import Dashboard from "./Pages/Dashboard";
import Analytics from "./Dashboard/Pages/Analytics";
import D_Header from "./Dashboard/Components/D_Header";
import D_Menubar from "./Dashboard/Components/D_Menubar";
import Profile from "./Dashboard/Pages/Profile";
import Payment from "./Dashboard/Pages/Payment";
import MedicalLedger from "./Dashboard/Pages/Ledger";
import RegisterBook from "./Dashboard/Pages/RegisterBook";
import Products from "./Dashboard/Pages/Products";
import CompanyDirectory from "./Dashboard/Pages/CompanyDirectory";
import Purchase_Sale from "./Dashboard/Pages/Purchase_Sale";
import Sales from "./Dashboard/Pages/Sales";
import ShowLedger from "./Dashboard/Pages/ShowLedger";
import Staff from "./Dashboard/Pages/Staff";
import { isDemoSignedIn } from "./utils/demoSession";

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
  const [dashboardLoading, setDashboardLoading] = useState(true);

  useEffect(() => {
    const loadingTimer = window.setTimeout(() => {
      setDashboardLoading(false);
    }, 1400);

    return () => window.clearTimeout(loadingTimer);
  }, []);

  const showHeader = ["/dashboard", "/dashboard/analytics", "/dashboard/profile"].includes(location.pathname);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_85%_10%,rgba(20,184,166,0.10),transparent_28rem),linear-gradient(135deg,#f8fafc_0%,#eef7f4_100%)]">
      {dashboardLoading && (
        <Loader message="Loading your dashboard" />
      )}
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
    const [showIntro, setShowIntro] = useState(() => {
        const path = window.location.pathname;
        return path !== "/dashboard" && !path.startsWith("/dashboard/");
    });

    return (
        <>
            {showIntro && (
                <Intro
                    onFinish={() => setShowIntro(false)}
                    minDuration={3600}
                />
            )}

            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<PublicLayout />}>
                        <Route index element={<Landing />} />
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
                        <Route path="staff" element={<Staff />} />
                        <Route path="registerbook" element={<RegisterBook />} />
                        <Route path="products" element={<Products />} />
                        <Route path="companies" element={<ProtectedCompanyDirectory />} />
                        <Route path="sale" element={<Sales />} />
                        <Route path="purchase-sale" element={<Purchase_Sale />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}