import React from "react";
import classNames from "classnames";
import SimpleBar from "simplebar-react";
import Logo from "../logo/Logo";
import Menu from "../menu/Menu";
import Toggle from "./Toggle";

import { useTheme, useThemeUpdate } from '../provider/Theme';
import { useSelector } from "react-redux";
import { adminMenu, etudiantMenu, secretaireMenu, employeeMenu } from "../menu/MenuDataByRole";

const Sidebar = ({ fixed, className, ...props }) => {
  const { authUser } = useSelector((state) => state.auth);

  
  const theme = useTheme();
  const themeUpdate = useThemeUpdate();

  const classes = classNames({
    "nk-sidebar": true,
    "nk-sidebar-fixed": fixed,
    "nk-sidebar-active": theme.sidebarVisibility,
    "nk-sidebar-mobile": theme.sidebarMobile,
    [`is-light`]: theme.sidebar === "white",
    [`is-${theme.sidebar}`]: theme.sidebar !== "white" && theme.sidebar !== "light",
    [`${className}`]: className,
  });

  return (
    <>
    <div className={classes}>
      <div className="nk-sidebar-element nk-sidebar-head" style={{ height: "auto" }}>
        <div className="nk-sidebar-brand">
          <Logo />
        </div>
        <div className="nk-menu-trigger me-n2">
          <Toggle className="nk-nav-toggle nk-quick-nav-icon d-xl-none" icon="arrow-left" click={themeUpdate.sidebarVisibility} />
        </div>
      </div>
      <SimpleBar className="nk-sidebar-body">
        <div className="nk-sidebar-content">
          <div className="nk-sidebar-menu">
            {console.log("auhtUser", authUser)}
            
            {
              (() => {
                switch (authUser?.role) {
                  case 'admin':
                    return <Menu menuData={adminMenu} />;
                  case 'etudiant':
                    return <Menu menuData={etudiantMenu} />;
                  case 'secretaire':
                    return <Menu menuData={secretaireMenu} />;
                  case 'employee':
                    return <Menu menuData={employeeMenu} />;
                  default:
                    return null;
                }
              })()
            }
          </div>
        </div>
      </SimpleBar>
    </div>
    {theme.sidebarVisibility && <div 
      onClick={themeUpdate.sidebarVisibility}
       className="nk-sidebar-overlay"></div>}
    </>
  );
};
export default Sidebar;
