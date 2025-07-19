import React from 'react';
import { Card } from 'reactstrap';
// import { FaSchool, FaInstagram, FaLaptopHouse, FaUsers, FaEnvelope } from 'react-icons/fa';

const channelData = [
  {
    // icon: <FaSchool size={24} />,
    title: 'Lycées Publics',
    subtitle: 'Inscriptions via orientation scolaire',
    progress: '68%',
    theme: 'success',
  },
  {
    // icon: <FaInstagram size={24} />,
    title: 'Instagram',
    subtitle: 'Campagne Réseaux Sociaux',
    progress: '81%',
    theme: 'primary',
  },
  {
    // icon: <FaLaptopHouse size={24} />,
    title: 'Portails Académiques',
    subtitle: 'Plateformes d’orientation en ligne',
    progress: '74%',
    theme: 'danger',
  },
  {
    // icon: <FaUsers size={24} />,
    title: 'Forums Éducatifs',
    subtitle: 'Salons et foires académiques',
    progress: '59%',
    theme: 'info',
  },
  {
    // icon: <FaEnvelope size={24} />,
    title: 'Campagnes Email',
    subtitle: 'Emails ciblés aux étudiants',
    progress: '65%',
    theme: 'warning',
  }
];

const TopChannels = () => {
  return (
    <Card className={`card-full`}>
      <div className="card-inner">
        <div className="card-title-group">
          <div className="card-title">
            <h6 className="title">Sources d'orientation</h6>
          </div>
          <div className="card-tools">
            <a href="#" className="link">Voir tout</a>
          </div>
        </div>
      </div>
      <div className="card-inner pt-0">
        <ul className="gy-4">
          {channelData.map((item, index) => (
            <li
              key={index}
              className={`justify-between align-center ${index < channelData.length - 1 ? 'border-bottom border-0 border-dashed' : ''}`}
            >
              <div className="align-center">
                {/* <div className="user-avatar sq bg-transparent text-primary">
                  {item.icon}
                </div> */}
                <div className="ms-2">
                  <div className="lead-text">{item.title}</div>
                  <div className="sub-text">{item.subtitle}</div>
                </div>
              </div>
              <div className="align-center">
                <div className="sub-text me-2">{item.progress}</div>
                <div className="progress rounded-pill w-80px">
                  <div
                    className={`progress-bar rounded-pill bg-${item.theme}`}
                    style={{ width: item.progress }}
                  ></div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
};

export default TopChannels;
