import React from "react";
import FrenchFlag from "../../../../images/flags/french.png";
import ArabicFlag from "../../../../images/flags/arabic.png";
import { DropdownToggle, UncontrolledDropdown, DropdownMenu, DropdownItem } from "reactstrap";
import { useLanguage } from "../../../../context/i18n";

const LanguageHead = () => {
  const { changeLanguage, language } = useLanguage();

  return (
    <UncontrolledDropdown>
      <DropdownToggle
        tag="a"
        href="#toggle"
        onClick={(ev) => ev.preventDefault()}
        className="dropdown-toggle nk-quick-nav-icon"
      >
        <div className="quick-icon border border-light">
          <img className="icon" src={language === 'fr' ? FrenchFlag : ArabicFlag} alt="" />
        </div>
      </DropdownToggle>
      <DropdownMenu right className="dropdown-menu-s1">
        <ul className="language-list">
          <li>
            <DropdownItem
              tag="a"
              href="#fr"
              onClick={(ev) => {
                ev.preventDefault();
                changeLanguage('fr');
              }}
              className={`language-item ${language === 'fr' ? 'active' : ''}`}
            >
              <img src={FrenchFlag} alt="" className="language-flag" />
              <span className="language-name">Français</span>
            </DropdownItem>
          </li>
          <li>
            <DropdownItem
              tag="a"
              href="#ar"
              onClick={(ev) => {
                ev.preventDefault();
                changeLanguage('ar');
              }}
              className={`language-item ${language === 'ar' ? 'active' : ''}`}
            >
              <img src={ArabicFlag} alt="" className="language-flag" />
              <span className="language-name">العربية</span>
            </DropdownItem>
          </li>
        </ul>
      </DropdownMenu>
    </UncontrolledDropdown>
  );
};

export default LanguageHead;
