import React, { useEffect, useState } from "react";
import Content from "../../../layout/content/Content";
import Head from "../../../layout/head/Head";
import {
  Block,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  PreviewCard,
  UserAvatar,
} from "../../../components/Component";
import { useSelector, useDispatch } from "react-redux";
import { getEtudiant } from "../../Slices/etudiantSlice";
import { Card, CardBody, CardHeader, Collapse, Container, Row, Col, Spinner } from "reactstrap";
import styled from "styled-components";

// Styled components for custom styling
const StyledCard = styled(Card)`
  margin-bottom: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
`;

const CardHeaderStyled = styled(CardHeader)`
  background-color: #f5f6fa;
  padding: 1rem;
  font-weight: 600;
  font-size: 1.1rem;
  color: #1a73e8;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;

  @media (max-width: 576px) {
    font-size: 1rem;
    padding: 0.75rem;
  }
`;

const InfoRow = styled(Row)`
  padding: 0.75rem 0;
  border-bottom: 1px solid #e9ecef;

  &:last-child {
    border-bottom: none;
  }
`;

const InfoLabel = styled(Col)`
  font-weight: 500;
  color: #333;
  font-size: 0.95rem;
  padding: 0.5rem 1rem;

  @media (max-width: 576px) {
    font-size: 0.9rem;
    padding: 0.5rem 0.75rem;
  }
`;

const InfoValue = styled(Col)`
  font-size: 0.95rem;
  color: #555;
  padding: 0.5rem 1rem;

  &.rtl {
    text-align: right;
    font-family: 'Arial', sans-serif; /* Adjust font for Arabic if needed */
  }

  @media (max-width: 576px) {
    font-size: 0.9rem;
    padding: 0.5rem 0.75rem;
  }
`;

const SectionTitle = styled.div`
  background-color: #1a73e8;
  color: white;
  padding: 0.75rem;
  border-radius: 6px;
  font-weight: 600;
  font-size: 1rem;
  margin-bottom: 1rem;
`;

const ImageStyled = styled.img`
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  margin-top: 0.5rem;
`;

function MesInformations() {
  const { loading, etudiantInfo, parents, tuteur, baccalaureat, error } = useSelector((st) => st.etudiant);
  const dispatch = useDispatch();

  // State for controlling collapse
  const [openSections, setOpenSections] = useState({
    personal: true,
    parents: false,
    tutor: false,
    baccalaureate: false,
    documents: false,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  useEffect(() => {
    dispatch(getEtudiant(etudiantInfo?.id));
  }, [dispatch, etudiantInfo?.id]);

  return (
    <React.Fragment>
      <Head title="Informations de l'étudiant" />
      <Content page="component">
        <BlockHead size="lg" wide="sm">
          <BlockHeadContent>
            <BlockTitle tag="h3" className="fw-normal">
              Détails de l'étudiant
            </BlockTitle>
          </BlockHeadContent>
        </BlockHead>

        {loading ? (
          <div className="d-flex justify-content-center my-5">
            <Spinner type="grow" color="dark" />
          </div>
        ) : (
          <Container fluid className="px-3">
            {/* Carte des informations personnelles */}
            <StyledCard>
              <CardHeaderStyled onClick={() => toggleSection("personal")} role="button" aria-expanded={openSections.personal}>
                Informations personnelles
                <i className={`ni ni-chevron-${openSections.personal ? "up" : "down"}`}></i>
              </CardHeaderStyled>
              <Collapse isOpen={openSections.personal}>
                <CardBody>
                  <UserAvatar theme="primary" icon="user-alt" className="sq xl mx-auto mb-3" />
                  <div>
                    <InfoRow>
                      <InfoLabel xs="12">Nom / الإسم العائلي</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.nom}</InfoValue>
                      <InfoValue xs="12" className="rtl">{etudiantInfo?.nom_ar}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Prénom / الإسم الشخصي</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.prenom}</InfoValue>
                      <InfoValue xs="12" className="rtl">{etudiantInfo?.prenom_ar}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Lieu de naissance / مكان الازدياد</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.lieu_naissance_fr}</InfoValue>
                      <InfoValue xs="12" className="rtl">{etudiantInfo?.lieu_naissance_ar}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Ville de résidence / مدينة الإقامة</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.ville_fr}</InfoValue>
                      <InfoValue xs="12" className="rtl">{etudiantInfo?.ville_ar}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Adresse / عنوان الإقامة</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.adresse_fr}</InfoValue>
                      <InfoValue xs="12" className="rtl">{etudiantInfo?.adresse_ar}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Genre</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.genre}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Date de naissance</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.date_naissance}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Code postal</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.code_postale}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Couverture médicale</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.couverture_medicale}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">CNE</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.cne}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Identifiant numérique</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.identifiant_digitale_cs}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">CIN</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.cin}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Date d'expiration CIN</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.dfv_cin}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Téléphone</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.tel}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Téléphone secondaire</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.tel_sec}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Téléphone fixe</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.tel_fixe}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Téléphone de vérification</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.tel_verf}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Email</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.email}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Mot de passe</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.email_mdp}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Email académique</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.email_aca}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Mot de passe académique</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.email_aca_md}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Poids (kg)</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.taille_poids}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Taille (cm)</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.taille_longueure}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Timbres postaux</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.carte_postal ? "Oui" : "Non"}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Compte bancaire</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.compte_bancaire ? "Oui" : "Non"}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Handicap</InfoLabel>
                      <InfoValue xs="12">{etudiantInfo?.handicap ? "Oui" : "Non"}</InfoValue>
                    </InfoRow>
                  </div>
                </CardBody>
              </Collapse>
            </StyledCard>

            {/* Carte des informations des parents */}
            <StyledCard>
              <CardHeaderStyled onClick={() => toggleSection("parents")} role="banner" aria-expanded={openSections}>
                Informations des parents
                <i className={`ni ni-chevron-${openSections.parents ? "up" : "down"}`}></i>
              </CardHeaderStyled>
              <Collapse isOpen={openSections}>
                <CardBody>
                  {parents?.map((pr, i) => (
                    <div key={i} className="mb-4">
                      <SectionTitle>Informations du {pr?.relation}</SectionTitle>
                      <InfoRow>
                        <InfoLabel xs="12">Nom / الإسم العائلي</InfoLabel>
                        <InfoValue xs="12">{pr?.nom}</InfoValue>
                        <InfoValue xs="12" className="rtl">{pr?.nom_ar}</InfoValue>
                      </InfoRow>
                      <InfoRow>
                        <InfoLabel xs="12">Prénom / الإسم الشخصي</InfoLabel>
                        <InfoValue xs="12">{pr?.prenom}</InfoValue>
                        <InfoValue xs="12" className="rtl">{pr?.prenom_ar}</InfoValue>
                      </InfoRow>
                      <InfoRow>
                        <InfoLabel xs="12">Profession / المهنة</InfoLabel>
                        <InfoValue xs="12">{pr?.profession_fr}</InfoValue>
                        <InfoValue xs="12" className="rtl">{pr?.profession_ar}</InfoValue>
                      </InfoRow>
                      <InfoRow>
                        <InfoLabel xs="12">Lieu de travail / مكان العمل</InfoLabel>
                        <InfoValue xs="12">{pr?.lieu_travail_fr}</InfoValue>
                        <InfoValue xs="12" className="rtl">{pr?.lieu_travail_ar}</InfoValue>
                      </InfoRow>
                      <InfoRow>
                        <InfoLabel xs="12">Date de naissance</InfoLabel>
                        <InfoValue xs="12">{pr?.date_naiss}</InfoValue>
                      </InfoRow>
                      <InfoRow>
                        <InfoLabel xs="12">CIN</InfoLabel>
                        <InfoValue xs="12">{pr?.cin}</InfoValue>
                      </InfoRow>
                      <InfoRow>
                        <InfoLabel xs="12">Téléphone</InfoLabel>
                        <InfoValue xs="12">{pr?.tel}</InfoValue>
                      </InfoRow>
                      <InfoRow>
                        <InfoLabel xs="12">Email</InfoLabel>
                        <InfoValue xs="12">{pr?.email}</InfoValue>
                      </InfoRow>
                    </div>
                  ))}
                </CardBody>
              </Collapse>
            </StyledCard>

            {/* Carte des informations du tuteur */}
            {tuteur && Object.keys(tuteur).length > 0 && (
              <StyledCard>
                <CardHeaderStyled onClick={() => toggleSection("tutor")} role="banner" aria-expanded={openSections}>
                  Informations du tuteur
                  <i className={`ni ni-chevron-${openSections.tutor ? "up" : "down"}`}></i>
                </CardHeaderStyled>
                <Collapse isOpen={openSections}>
                  <CardBody>
                    <SectionTitle>Informations du tuteur</SectionTitle>
                    <InfoRow>
                      <InfoLabel xs="12">Nom / الإسم العائلي</InfoLabel>
                      <InfoValue xs="12">{tuteur?.nom}</InfoValue>
                      <InfoValue xs="12" className="rtl">{tuteur?.nom_ar}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Prénom / الإسم الشخصي</InfoLabel>
                      <InfoValue xs="12">{tuteur?.prenom}</InfoValue>
                      <InfoValue xs="12" className="rtl">{tuteur?.prenom_ar}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Profession / المهنة</InfoLabel>
                      <InfoValue xs="12">{tuteur?.profession_fr}</InfoValue>
                      <InfoValue xs="12" className="rtl">{tuteur?.profession_ar}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Lieu de travail / مكان العمل</InfoLabel>
                      <InfoValue xs="12">{tuteur?.lieu_travail_fr}</InfoValue>
                      <InfoValue xs="12" className="rtl">{tuteur?.lieu_travail_ar}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Date de naissance</InfoLabel>
                      <InfoValue xs="12">{tuteur?.date_naiss}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">CIN</InfoLabel>
                      <InfoValue xs="12">{tuteur?.cin}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Téléphone</InfoLabel>
                      <InfoValue xs="12">{tuteur?.tel}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel xs="12">Email</InfoLabel>
                      <InfoValue xs="12">{tuteur?.email}</InfoValue>
                    </InfoRow>
                  </CardBody>
                </Collapse>
              </StyledCard>
            )}

            {/* Carte des informations du baccalauréat */}
            <StyledCard>
              <CardHeaderStyled onClick={() => toggleSection("baccalaureate")} role="banner" aria-expanded={openSections}>
                Informations du baccalauréat
                <i className={`ni ni-chevron-${openSections.baccalaureate ? "up" : "down"}`}></i>
              </CardHeaderStyled>
              <Collapse isOpen={openSections}>
                <CardBody>
                  <SectionTitle>Baccalauréat normal</SectionTitle>
                  {baccalaureat?.filter((bac) => bac?.bac_type === "normal").length > 0 ? (
                    baccalaureat.filter((bac) => bac?.bac_type === "normal").map((bc, i) => (
                      <div key={i} className="mb-4">
                        <InfoRow>
                          <InfoLabel xs="12">1ère année Bac</InfoLabel>
                          <InfoValue xs="12">{bc?.annee_1bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">2ème année Bac</InfoLabel>
                          <InfoValue xs="12">{bc?.annee_2bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Filière 1ère année</InfoLabel>
                          <InfoValue xs="12">{bc?.filiere_1bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Filière 2ème année</InfoLabel>
                          <InfoValue xs="12">{bc?.filiere_2bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Établissement 1ère année</InfoLabel>
                          <InfoValue xs="12">{bc?.etab_nom_1bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Établissement 2ème année</InfoLabel>
                          <InfoValue xs="12">{bc?.etab_nom_2bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Type d'établissement 2ème année</InfoLabel>
                          <InfoValue xs="12">{bc?.etab_type}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Adresse de l'établissement 2ème année</InfoLabel>
                          <InfoValue xs="12">{bc?.etab_adresse}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Option du baccalauréat</InfoLabel>
                          <InfoValue xs="12">{bc?.option}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne examen régional</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.moy_regional}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne générale CC 1ère année</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.moy_general_cc_1bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC 2ème année</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.moy_cc_s1_2bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Note arabe régional</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_ar_regional}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Note français régional</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_fr_regional}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC mathématiques (S1/2ème année)</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_cc_math}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC physique-chimie</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_cc_pc}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC français (S1/2ème année)</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_cc_fr}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC anglais</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_cc_ang}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC éducation physique</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_cc_sp}</InfoValue>
                        </InfoRow>
                      </div>
                    ))
                  ) : (
                    <InfoRow>
                      <InfoValue xs="12" className="text-center">Aucun enregistrement</InfoValue>
                    </InfoRow>
                  )}
                  <SectionTitle>Baccalauréat libre</SectionTitle>
                  {baccalaureat?.filter((bac) => bac?.bac_type === "libre").length > 0 ? (
                    baccalaureat.filter((bac) => bac?.bac_type === "libre").map((bc, i) => (
                      <div key={i} className="mb-4">
                        <InfoRow>
                          <InfoLabel xs="12">1ère année Bac</InfoLabel>
                          <InfoValue xs="12">{bc?.annee_sc_1bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">2ème année Bac</InfoLabel>
                          <InfoValue xs="12">{bc?.annee_sc_2bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Filière 1ère année</InfoLabel>
                          <InfoValue xs="12">{bc?.filiere_1bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Filière 2ème année</InfoLabel>
                          <InfoValue xs="12">{bc?.filiere_2bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Établissement 1ère année</InfoLabel>
                          <InfoValue xs="12">{bc?.etab_nom_1bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Établissement 2ème année</InfoLabel>
                          <InfoValue xs="12">{bc?.etab_nom_2bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Type d'établissement 2ème année</InfoLabel>
                          <InfoValue xs="12">{bc?.etab_type}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Adresse de l'établissement 2ème année</InfoLabel>
                          <InfoValue xs="12">{bc?.etab_adresse}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Option du baccalauréat</InfoLabel>
                          <InfoValue xs="12">{bc?.section}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne examen régional</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.moy_regional}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne générale CC 1ère année</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.moy_regional_1bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC 2ème année</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.moy_general_prs_2bac}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Note arabe régional</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_ar_regional}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Note français régional</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_fr_regional}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC mathématiques (S1/2ème année)</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_cc_math}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC physique-chimie</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_cc_pc}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC français (S1/2ème année)</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_cc_math}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC anglais</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_cc_ang}</InfoValue>
                        </InfoRow>
                        <InfoRow>
                          <InfoLabel xs="12">Moyenne CC éducation physique</InfoLabel>
                          <InfoValue xs="12">{bc?.note?.note_cc_sp}</InfoValue>
                        </InfoRow>
                      </div>
                    ))
                  ) : (
                    <InfoRow>
                      <InfoValue xs="12" className="text-center">Aucun enregistrement</InfoValue>
                    </InfoRow>
                  )}
                </CardBody>
              </Collapse>
            </StyledCard>

            {/* Carte des documents */}
            <StyledCard>
              <CardHeaderStyled onClick={() => toggleSection("documents")} role="banner" aria-expanded={openSections}>
                Documents
                <i className={`ni ni-chevron-${openSections.documents ? "up" : "down"}`}></i>
              </CardHeaderStyled>
              <Collapse isOpen={openSections}>
                <CardBody>
                  <div className="mb-3">
                    <SectionTitle>Photo</SectionTitle>
                    <ImageStyled
                      src={`${process.env.REACT_APP_BASE_URL}/storage/${etudiantInfo?.photo}`}
                      alt="Photo de l'étudiant"
                    />
                  </div>
                  <div className="mb-3">
                    <SectionTitle>CIN (Recto)</SectionTitle>
                    <ImageStyled
                      src={`${process.env.REACT_APP_BASE_URL}/storage/${etudiantInfo?.cin_recto}`}
                      alt="CIN Recto"
                    />
                  </div>
                  <div>
                    <SectionTitle>CIN (Verso)</SectionTitle>
                    <ImageStyled
                      src={`${process.env.REACT_APP_BASE_URL}/storage/${etudiantInfo?.cin_verso}`}
                      alt="CIN Verso"
                    />
                  </div>
                </CardBody>
              </Collapse>
            </StyledCard>
          </Container>
        )}
      </Content>
    </React.Fragment>
  );

}

export default MesInformations;