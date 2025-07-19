// components/PrivateLayout.jsx
import React, { useEffect } from "react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { get } from "react-hook-form";
import { getEtudiantByUser } from "../mes-composants/Slices/etudiantSlice";
import { getParents } from "../mes-composants/Slices/parentmpSlice";
import { getTuteur } from "../mes-composants/Slices/tuteurSlice";
import { getBacnotes } from "../mes-composants/Slices/bacnoteSlice";
import { getSupinfoById } from "../mes-composants/Slices/supinfoSlice";

const PrivateLayout = () => {
  const { authUser } = useSelector((state) => state.auth);
  const { etudiantInfo, abonnements } = useSelector((state) => state.etudiant);
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authUser) return; // Ne rien faire si déconnecté
    console.log("PrivateLayout mounted. Current user:", authUser);
    if (authUser?.role !== "admin") {
      dispatch(getEtudiantByUser(authUser.id));
    }
  }, [authUser, dispatch]);

  useEffect(() => {
    if (!authUser) return; // Ne rien faire si déconnecté
    if (authUser?.role === "etudiant") {
      console.log("Fetching Etudiant Info for user:", etudiantInfo);
      if (etudiantInfo && etudiantInfo?.id) {
        dispatch(getParents(etudiantInfo.id));
        dispatch(getTuteur(etudiantInfo.id));
        dispatch(getBacnotes(etudiantInfo.id));
        dispatch(getSupinfoById(etudiantInfo.id));
      }

      // Only redirect to /etudiant/inscription if not subscribed
      const isSubscribed = abonnements && abonnements.some(ab => ab.status === 'active');
      if (!isSubscribed) {
        if (location.pathname !== "/etudiant/inscription") {
          navigate("/etudiant/inscription", { replace: true });
        }
      }
      // If subscribed, stay on dashboard or wherever the user is
    }
  }, [authUser, etudiantInfo, abonnements, location.pathname, dispatch, navigate]);


  // Liste blanche des routes publiques accessibles sans connexion
  const publicPaths = [
    '/auth-login', '/auth-register', '/auth-reset', '/auth-success', '/errors/404-modern', '/errors/404-classic', '/errors/504-modern', '/errors/504-classic'
  ];
  const isPublic = publicPaths.some((p) => location.pathname.endsWith(p));

  if (!authUser && !isPublic) {
    // Si pas connecté et pas sur une page publique, redirige vers login
    return <Navigate to={`${process.env.PUBLIC_URL}/auth-login`} state={{ from: location }} replace />;
  }

  // Si route publique, laisse passer même sans connexion
  if (isPublic) {
    return <Outlet />;
  }

  // Si connecté, accès normal
  return <Outlet />;
};

export default PrivateLayout;

