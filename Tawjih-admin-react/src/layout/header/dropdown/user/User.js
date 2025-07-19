import React, { useEffect, useState } from "react";
import UserAvatar from "../../../../components/user/UserAvatar";
import { DropdownToggle, DropdownMenu, Dropdown } from "reactstrap";
import { Icon } from "../../../../components/Component";
import { LinkList, LinkItem } from "../../../../components/links/Links";
import { useTheme, useThemeUpdate } from "../../../provider/Theme";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { logoutUser } from "../../../../mes-composants/Slices/authSlice";
import { use } from "react";

const User = () => {
  const theme = useTheme();
  const themeUpdate = useThemeUpdate();
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((prevState) => !prevState);

  const dispatch = useDispatch();
  const { authUser } = useSelector((state) => state.auth);

  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(logoutUser());
    navigate(`${process.env.PUBLIC_URL}/auth-login`);
  };

  return (
    <Dropdown isOpen={open} className="user-dropdown" toggle={toggle}>
      <DropdownToggle
        tag="a"
        href="#toggle"
        className="dropdown-toggle"
        onClick={(ev) => {
          ev.preventDefault();
        }}
      >
        <div className="user-toggle">
          <UserAvatar icon="user-alt" className="sm" />
        </div>
      </DropdownToggle>
      <DropdownMenu end className="dropdown-menu-md">
        <div className="dropdown-inner user-card-wrap bg-lighter d-none d-md-block">
          <div className="user-card sm">
            <div className="user-avatar">
              <span>{authUser?.first_name?.[0] || "U"}</span>
            </div>
            <div className="user-info">
              <span className="lead-text">
                {authUser?.first_name} {authUser?.last_name}
              </span>
              <span className="sub-text">{authUser?.email}</span>
            </div>
          </div>
        </div>
        <div className="dropdown-inner">
          <LinkList>
            <LinkItem link="/user-profile-regular" icon="user-alt" onClick={toggle}>
              Voir le profil
            </LinkItem>
            <LinkItem link="/user-profile-setting" icon="setting-alt" onClick={toggle}>
              Paramètres du compte
            </LinkItem>
            <LinkItem link="/user-profile-activity" icon="activity-alt" onClick={toggle}>
              Activité de connexion
            </LinkItem>
            <li>
              <a className={`dark-switch ${theme.skin === 'dark' ? 'active' : ''}`} href="#"
                onClick={(ev) => {
                  ev.preventDefault();
                  themeUpdate.skin(theme.skin === 'dark' ? 'light' : 'dark');
                }}>
                {theme.skin === 'dark' ?
                  <>
                    <em className="icon ni ni-sun"></em>
                    <span>Mode clair</span>
                  </>
                  :
                  <>
                    <em className="icon ni ni-moon"></em>
                    <span>Mode sombre</span>
                  </>
                }
              </a>
            </li>
          </LinkList>
        </div>
        <div className="dropdown-inner">
          <LinkList>
            <a href="#logout" onClick={(e) => {
              e.preventDefault();
              handleLogout();
            }}>
              <Icon name="signout"></Icon>
              <span>Déconnexion</span>
            </a>
          </LinkList>
        </div>
      </DropdownMenu>
    </Dropdown>
  );
};
export default User;
