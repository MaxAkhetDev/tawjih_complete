import React from 'react';
import { Card, Badge } from 'reactstrap';
import avatarE from "../../../../images/avatar/e-sm.jpg";
import avatarF from "../../../../images/avatar/f-sm.jpg";
import avatarG from "../../../../images/avatar/g-sm.jpg";
import avatarH from "../../../../images/avatar/h-sm.jpg";
import avatarI from "../../../../images/avatar/i-sm.jpg";

const data = [
  {
    subject: "Orientation Bac+3",
    created: "01 Mai 24",
    channels: ["université", "présentiel", "enligne"],
    status: "Ouvert",
    assignee: [avatarE, avatarF, avatarG],
    daterange: "01 Mai - 07 Mai",
  },
  {
    subject: "Journées Portes Ouvertes",
    created: "15 Avr 24",
    channels: ["présentiel", "affichage"],
    status: "Suspendu",
    assignee: [avatarH, avatarI, avatarE, avatarF],
    daterange: "15 Avr - 20 Avr",
  },
  {
    subject: "Webinaires d'orientation",
    created: "22 Mar 24",
    channels: ["enligne", "email"],
    status: "Clôturé",
    assignee: [avatarI, avatarE, avatarG],
    daterange: "22 Mar - 28 Mar",
  },
  {
    subject: "Ateliers d’aide au choix",
    created: "05 Fév 24",
    channels: ["présentiel"],
    status: "Ouvert",
    assignee: [avatarF, avatarG, avatarH],
    daterange: "05 Fév - 12 Fév",
  }
];

const ActiveCampaign = () => {
  return (
    <Card className="card-full">
      <div className="card-inner">
        <div className="card-title-group">
          <div className="card-title">
            <h6 className="title">Activités d’orientation en cours</h6>
          </div>
          <div className="card-tools">
            <a href="#" className="link">Voir tout</a>
          </div>
        </div>
      </div>
      <div className="card-inner py-0 mt-n2">
        <div className="nk-tb-list nk-tb-flush nk-tb-dashed">
          <div className="nk-tb-item nk-tb-head">
            <div className="nk-tb-col"><span>Intitulé</span></div>
            <div className="nk-tb-col tb-col-mb"><span>Canaux</span></div>
            <div className="nk-tb-col tb-col-sm"><span>Statut</span></div>
            <div className="nk-tb-col tb-col-md"><span>Responsables</span></div>
            <div className="nk-tb-col text-end"><span>Période</span></div>
          </div>
          {data.map((item, index) => (
            <div key={index} className="nk-tb-item">
              <div className="nk-tb-col">
                <span className="tb-lead">
                  {item.subject}{" "}
                  <span
                    className={`dot dot-${
                      item.status === "Ouvert"
                        ? "success"
                        : item.status === "Suspendu"
                        ? "warning"
                        : "secondary"
                    } d-sm-none ms-1`}
                  ></span>
                </span>
                <span className="tb-sub">Créée le {item.created}</span>
              </div>
              <div className="nk-tb-col tb-col-mb">
                <ul className="d-flex gx-1">
                  {item.channels.map((channel, i) => (
                    <li key={i} className={`text-${channel}`}>
                      <span className="badge bg-light text-dark small">{channel}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="nk-tb-col tb-col-sm">
                <Badge className="badge-dim" color={
                  item.status === "Ouvert"
                    ? "success"
                    : item.status === "Suspendu"
                    ? "warning"
                    : "secondary"
                }>
                  {item.status}
                </Badge>
              </div>
              <div className="nk-tb-col tb-col-md">
                <div className="user-avatar-group">
                  {item.assignee.slice(0, 3).map((avatar, i) => (
                    <div key={i} className="user-avatar xs">
                      <img src={avatar} alt="avatar" />
                    </div>
                  ))}
                  {item.assignee.length > 3 && (
                    <div className="user-avatar xs">
                      <span>+{item.assignee.length - 3}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="nk-tb-col text-end">
                <span>{item.daterange}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default ActiveCampaign;
