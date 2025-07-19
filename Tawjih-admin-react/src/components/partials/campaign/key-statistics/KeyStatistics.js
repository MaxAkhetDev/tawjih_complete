import React from 'react';
import { Card, UncontrolledDropdown, DropdownMenu, DropdownToggle } from 'reactstrap';
import { Icon } from '../../../Component';

const data = [
  {
    title: "Étudiants inscrits",
    amount: "1.2K",
    progress: "67%",
    theme: "primary",
    daterange: "Avr 24 - Juin 24",
  },
  {
    title: "Consultations réalisées",
    amount: "830",
    progress: "74%",
    theme: "success",
    daterange: "Avr 24 - Juin 24",
  },
  {
    title: "Offres actives",
    amount: "15",
    progress: "93%",
    theme: "warning",
    daterange: "Avr 24 - Juin 24",
  },
];

const KeyStatistics = () => {
  return (
    <Card className="card-full">
      <div className="card-inner">
        <div className="card-title-group">
          <div className="card-title">
            <h6 className="title">Statistiques principales</h6>
          </div>
          <div className="card-tools me-n1 mt-n1">
            <UncontrolledDropdown>
              <DropdownToggle className="btn btn-icon" color="trigger">
                <Icon name="more-h" />
              </DropdownToggle>
              <DropdownMenu end className="dropdown-menu-sm">
                <ul className="link-list-opt no-bdr">
                  <li><a href="#" className="active"><span>15 Jours</span></a></li>
                  <li><a href="#"><span>30 Jours</span></a></li>
                  <li><a href="#"><span>3 Mois</span></a></li>
                </ul>
              </DropdownMenu>
            </UncontrolledDropdown>
          </div>
        </div>
      </div>
      <div className="card-inner pt-0">
        <ul className="gy-4">
          {data.map((item, index) => (
            <li
              key={index}
              className={index < data.length - 1 ? "border-bottom border-0 border-dashed" : ""}
            >
              <div className="mb-1">
                <span className="fs-2 lh-1 mb-1 text-head">{item.amount}</span>
                <div className="sub-text">{item.title}</div>
              </div>
              <div className="align-center">
                <div className={`small text-${item.theme} me-2`}>{item.progress}</div>
                <div
                  className={`progress progress-md rounded-pill w-100 bg-${item.theme}-dim`}
                >
                  <div
                    className={`progress-bar bg-${item.theme} rounded-pill`}
                    style={{ width: item.progress }}
                  ></div>
                </div>
                <UncontrolledDropdown className="ms-3">
                  <DropdownToggle
                    tag="a"
                    type="button"
                    className="dropdown dropdown-toggle dropdown-indicator sub-text"
                    offset="0, 10"
                  >
                    {item.daterange}
                  </DropdownToggle>
                  <DropdownMenu end className="text-right">
                    <ul className="link-list-opt">
                      <li><a href="#"><span>Avr 24 - Juin 24</span></a></li>
                      <li><a href="#"><span>Jan 24 - Mar 24</span></a></li>
                      <li><a href="#"><span>Oct 23 - Déc 23</span></a></li>
                    </ul>
                  </DropdownMenu>
                </UncontrolledDropdown>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
};

export default KeyStatistics;
