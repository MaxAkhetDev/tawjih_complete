import React, { useEffect } from "react";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import {
  Block,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  PreviewCard,
  Icon,
} from "../../../components/Component";
import { Steps, Step } from "react-step-builder";
import PersonnalInfo from "./addComponents/personnalInfo";
import TuteurInfo from "./addComponents/tuteurInfo";
import ParentsInfo from "./addComponents/parentsInfo";
import BacInfo from "./addComponents/bacInfo";
import SupInfo from "./addComponents/supInfo";
import OffreInfo from "./addComponents/offreInfo";
import Logo from "../../../images/logo.png";
import LogoDark from "../../../images/logo.png";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../../context/AuthProvider";

const Header = (props) => {
  const location = useLocation();
  const edit = location.pathname === `${process.env.PUBLIC_URL}/etudiants/inscription`;

  const steps = [
    { key: "personnels", label: "personnels" },
    { key: "parentals", label: "parentals" },
    { key: "tuteur", label: "du tuteur" },
    { key: "baccalaureat", label: "du Baccalaureat" },
    { key: "supplementaires", label: "supplémentaires" },
  ];

  if (edit) {
    steps.push({ key: "offre", label: "d'offre" });
  }

  return (
    <div className="steps clearfix">
      <ul>
        {steps.map((step, index) => (
          <li key={index} className={`${index === 0 ? "first" : index === steps.length - 1 ? "last" : ""} ${props.current >= index ? "done" : ""}`}>
            <a href="#!" onClick={(e) => e.preventDefault()}>
              <span className="number">{String(index + 1).padStart(2, "0")}</span>
              <h5>Informations <br /> {step.label}</h5>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Success = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/etudiant/paiements');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="d-flex justify-content-center align-items-center p-3">
      <Icon name="check-circle" className="text-success" />
      <span className="text-success"> Inscription réussie !</span>
      <BlockTitle tag="h6" className="text-center">
        Merci d'avoir soumis le formulaire
        <br />
        Vous serez redirigé vers la page de paiement dans quelques secondes.
      </BlockTitle>
    </div>
  );
};

const config = {
  before: Header,
};


const Inscription = () => {
  const location = useLocation();
  const edit = location.pathname === `${process.env.PUBLIC_URL}/etudiants/inscription`;
  const { authUser, handleLogout } = useAuth();
  
  // No need for redirect effect as it's handled by AuthProvider

  return (
    <React.Fragment>
      <Head title="Informations de l'étudiant" />

      {edit && (
        <div className="w-full nk-header nk-header-fixed is-light text-end p-3">
          <a href="#logout" onClick={(e) => {
            e.preventDefault();
            handleLogout();
          }}>
            <Icon name="signout"></Icon>
            <span>Déconnexion</span>
          </a>
        </div>
      )}

      {edit && (
        <div className="brand-logo py-4 text-center">
          <Link to={process.env.PUBLIC_URL + "/"} className="logo-link">
            <img className="logo-light logo-img logo-img-lg" src={Logo} alt="logo" style={{ width: "100px", height: "100px" }} />
            <img className="logo logo-img logo-img-lg" src={LogoDark} alt="logo" style={{ width: "100px", height: "100px" }} />
          </Link>
        </div>
      )}

      <Content page="component" className="container pt-5">
        <BlockHead size="lg" className="text-center">
          <BlockHeadContent>
            <BlockTitle tag="h2" className="fw-normal text-center w-full">
              Informations de l'étudiant
            </BlockTitle>
          </BlockHeadContent>
        </BlockHead>

        <Block size="lg">
          <PreviewCard>
            <div className="nk-wizard nk-wizard-simple is-alter wizard clearfix">
              <Steps config={config}>
                {[PersonnalInfo, ParentsInfo, TuteurInfo, BacInfo, SupInfo].map((Cmp, i) => (
                  <Step key={i} component={Cmp} />
                ))}
                {edit && <Step component={OffreInfo} />}
                <Step component={Success} />
              </Steps>
            </div>
          </PreviewCard>
        </Block>
      </Content>
    </React.Fragment>
  );
};

export default Inscription;
