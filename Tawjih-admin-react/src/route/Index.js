import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "../mes-composants/Slices/authSlice";
import PrivateLayout from "../middleware/authMiddleware";
import Layout from "../layout/Index";
import LayoutNoSidebar from "../layout/Index-nosidebar";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import Success from "../pages/auth/Success";
import Error404Modern from "../pages/error/404-modern";
import Error404Classic from "../pages/error/404-classic";
import Error504Modern from "../pages/error/504-modern";
import Error504Classic from "../pages/error/504-classic";
import InvoicePrint from "../pages/pre-built/invoice/InvoicePrint";
import Inscription from "../mes-composants/client/etudiants/Inscription";
import RoleBasedRoutes from "./routes/RoleBasedRoutes";
import CopywriterRoutes from "./routes/CopywriterRoutes";
import MiscRoutes from "./routes/MiscRoutes";
import AdminHomePage from "../pages/Campaign";

const Pages = () => {
  const location = useLocation();
  const { authUser } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  React.useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  React.useEffect(() => {
    // N'appelle fetchUser que si on n'est PAS sur une page publique
    const publicPaths = [
      '/auth-login', '/auth-register', '/auth-reset', '/auth-success', '/errors/404-modern', '/errors/404-classic', '/errors/504-modern', '/errors/504-classic'
    ];
    const isPublic = publicPaths.some((p) => location.pathname.endsWith(p));
    if (!authUser && !isPublic) {
      dispatch(fetchUser());
    }
  }, [dispatch, authUser, location.pathname]);

  return (
    <Routes>
      <Route element={<PrivateLayout />}>
        <Route path={`${process.env.PUBLIC_URL}`} element={<Layout />}>
          <Route index element={<AdminHomePage />} />
          {RoleBasedRoutes()}
          {MiscRoutes}
        </Route>
        {CopywriterRoutes}
      </Route>
      <Route path={`${process.env.PUBLIC_URL}`} element={<LayoutNoSidebar />}>
        <Route path="auth-success" element={<Success />} />
        <Route path="auth-reset" element={<ForgotPassword />} />
        <Route path="auth-register" element={<Register />} />
        <Route path="auth-login" element={<Login />} />
        <Route path="errors">
          <Route path="404-modern" element={<Error404Modern />} />
          <Route path="404-classic" element={<Error404Classic />} />
          <Route path="504-modern" element={<Error504Modern />} />
          <Route path="504-classic" element={<Error504Classic />} />
        </Route>
        <Route path="*" element={<Error404Modern />} />
        <Route path="invoice-print/:invoiceId" element={<InvoicePrint />} />
      </Route>
    </Routes>
  );
};

export default Pages;
