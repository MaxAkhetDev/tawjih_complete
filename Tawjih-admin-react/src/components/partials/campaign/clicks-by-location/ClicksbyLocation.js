import React from 'react';
import { Card, UncontrolledDropdown, DropdownMenu, DropdownToggle } from 'reactstrap';
import { Icon } from '../../../Component';

const data = [
  { name: 'Casablanca', amount: '3,420' },
  { name: 'Rabat', amount: '2,980' },
  { name: 'Fès', amount: '2,340' },
  { name: 'Marrakech', amount: '2,190' },
  { name: 'Tanger', amount: '1,850' },
  { name: 'Agadir', amount: '1,320' },
  { name: 'Oujda', amount: '970' },
  { name: 'Meknès', amount: '840' },
];

const ClicksbyLocation = () => {
  return (
    <Card className="card-full">
      <div className="card-inner">
        <div className="card-title-group">
          <div className="card-title">
            <h6 className="title">Inscriptions par ville</h6>
          </div>
          <div className="card-tools me-n1 mt-n1">
            <UncontrolledDropdown>
              <DropdownToggle className="btn-icon" color="trigger">
                <Icon name="more-h"></Icon>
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
        <ul className="my-n2">
          {data.map((item, index) => (
            <li
              key={index}
              className={`align-center justify-between py-1 gx-1 ${
                index < data.length - 1 ? 'border-bottom border-0 border-dashed' : ''
              }`}
            >
              <div className="lead-text">{item.name}</div>
              <div className="sub-text">{item.amount}</div>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
};

export default ClicksbyLocation;