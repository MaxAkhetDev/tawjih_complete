import React, { useEffect } from "react";
import Content from "../../layout/content/Content";
import Head from "../../layout/head/Head";
import {
  Table,
  Block,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  BlockDes,
  BackTo,
  PreviewCard,
  CodeBlock,
  UserAvatar,
} from "../../components/Component";
import { basicData } from "../../pages/components/table/TableData";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useParams } from "react-router";
import { getEtudiant } from "../Slices/etudiantSlice";
import { Col, Spinner } from "reactstrap";

function DetailsEtudiant() {

    const { loading,etudiantInfo,parents,tuteur,baccalaureat,error } = useSelector(st => st.etudiant);
    const dispatch = useDispatch();
    const {param} = useParams()

    useEffect(()=>{
      dispatch(getEtudiant(param));
    }, [])

     useEffect(()=>{
      console.log("Etudiant Info:", etudiantInfo);
      
    }, [etudiantInfo])
    
    return (
        <React.Fragment>
            <Head title="Basic Tables" />
            <Content page="component">
                <BlockHead size="lg" wide="sm">
                    <BlockHeadContent>
                        <BackTo link="/etudiants" icon="arrow-left">
                            Etudiants
                        </BackTo>
                        <BlockTitle tag="h3" className="fw-normal">
                            Détails de l'étudiant
                        </BlockTitle>
                    </BlockHeadContent>
                </BlockHead>
                {
                    loading ? (
                        <Spinner type="grow" color="dark" />
                    ) : (
                        <>
                            <Block size="lg">
                                <BlockHead>
                                    <BlockHeadContent>
                                        <BlockTitle tag="h4">Informations personnels</BlockTitle>
                                    </BlockHeadContent>
                                </BlockHead>
                                <PreviewCard>
                                    <UserAvatar theme="primary" icon="user-alt" className="sq xl mx-auto mb-3"></UserAvatar>
                                    <table className="table table-bordered">
                                        <tbody>
                                            <tr className="row">
                                                <td className="col bg-light"> Nom</td>
                                                <td className="col"> {etudiantInfo?.nom}</td>
                                                <td className="col" align="right"> {etudiantInfo?.nom_ar}</td>
                                                <td className="col bg-light" align="right"> الإسم العائلي </td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Prénom</td>
                                                <td className="col"> {etudiantInfo?.prenom}</td>
                                                <td className="col" align="right"> {etudiantInfo?.prenom_ar}</td>
                                                <td className="col bg-light" align="right"> الإسم الشخصي </td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Lieu de naissance</td>
                                                <td className="col"> {etudiantInfo?.lieu_naissance_fr}</td>
                                                <td className="col" align="right"> {etudiantInfo?.lieu_naissance_ar}</td>
                                                <td className="col bg-light" align="right"> مكان الازدياد </td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Ville de résidence</td>
                                                <td className="col"> {etudiantInfo?.ville_fr}</td>
                                                <td className="col" align="right"> {etudiantInfo?.ville_ar}</td>
                                                <td className="col bg-light" align="right"> مدينة الإقامة </td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Adresse de résidence</td>
                                                <td className="col"> {etudiantInfo?.adresse_fr}</td>
                                                <td className="col" align="right"> {etudiantInfo?.adresse_ar}</td>
                                                <td className="col bg-light" align="right"> عنوان الإقامة </td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Genre</td>
                                                <td className="col"> {etudiantInfo?.genre}</td>
                                                <td className="col bg-light"> Date de naissance</td>
                                                <td className="col"> {etudiantInfo?.date_naissance}</td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Code Postale</td>
                                                <td className="col"> {etudiantInfo?.code_postale}</td>
                                                <td className="col bg-light"> Couverture médicale</td>
                                                <td className="col"> {etudiantInfo?.couverture_medicale}</td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> CNE</td>
                                                <td className="col"> {etudiantInfo?.cne}</td>
                                                <td className="col bg-light"> Identifiant digital civil et social </td>
                                                <td className="col"> {etudiantInfo?.identifiant_digitale_cs}</td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> CIN</td>
                                                <td className="col"> {etudiantInfo?.cin}</td>
                                                <td className="col bg-light"> Date de fin de validité de CIN</td>
                                                <td className="col"> {etudiantInfo?.dfv_cin}</td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Téléphone</td>
                                                <td className="col"> {etudiantInfo?.tel}</td>
                                                <td className="col bg-light"> Téléphone Secondaire</td>
                                                <td className="col"> {etudiantInfo?.tel_sec}</td>
                                            </tr>
                                            <tr className="row">
                                        
                                                <td className="col bg-light"> Téléphone fixe</td>
                                                <td className="col"> {etudiantInfo?.tel_fixe}</td>
                                                <td className="col bg-light">Téléphone de verification de l'email</td>
                                                <td className="col"> {etudiantInfo?.tel_verf}</td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light">E-mail</td>
                                                <td className="col"> {etudiantInfo?.email}</td>
                                                <td className="col bg-light"> Mot de passe</td>
                                                <td className="col"> {etudiantInfo?.email_mdp}</td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light">Email académique</td>
                                                <td className="col"> {etudiantInfo?.email_aca}</td>
                                                <td className="col bg-light"> Mot de passe académique</td>
                                                <td className="col"> {etudiantInfo?.email_aca_mdp}</td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Poids (kg) </td>
                                                <td className="col"> {etudiantInfo?.taille_poids}</td>
                                                <td className="col bg-light"> Taille (cm) </td>
                                                <td className="col"> {etudiantInfo?.taille_longueure}</td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Affectation des timbres postaux </td>
                                                <td className="col"> {etudiantInfo?.carte_postal ? "oui" : "non"}</td>
                                                <td className="col bg-light"> Avoir un compte bancaire </td>
                                                <td className="col"> {etudiantInfo?.compte_bancaire ? "oui" : "non"}</td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light">Handicap</td>
                                                <td className="col"> {etudiantInfo?.handicap ? "oui" : "non"}</td>
                                                <td className="col" ></td>
                                                <td className="col" ></td>
                                            </tr>
                                    
                                        </tbody>
                                    </table>
                                </PreviewCard>
                            </Block>
                            <Block size="lg">
                                <BlockHead>
                                    <BlockHeadContent>
                                        <BlockTitle tag="h4">Informations des parents</BlockTitle>
                                    </BlockHeadContent>
                                </BlockHead>
                                <PreviewCard>
                                    <table className="table table-bordered">
                                        <tbody>
                                                {
                                                    parents?.map((pr, i) =>
                                                        <React.Fragment key={i}>
                                                         <tr className="row">
                                                            <td colSpan="4" className="bg-blue text-white fw-bold" > informations du {pr?.relation }</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Nom</td>
                                                            <td className="col"> {pr?.nom}</td>
                                                            <td className="col" align="right"> {pr?.nom_ar}</td>
                                                            <td className="col bg-light" align="right"> الإسم العائلي </td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Prénom</td>
                                                            <td className="col"> {pr?.prenom}</td>
                                                            <td className="col" align="right"> {pr?.prenom_ar}</td>
                                                            <td className="col bg-light" align="right"> الإسم الشخصي </td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Profession</td>
                                                            <td className="col"> {pr?.profession_fr}</td>
                                                            <td className="col" align="right"> {pr?.profession_ar}</td>
                                                            <td className="col bg-light" align="right"> المهنة </td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Lieu de travail</td>
                                                            <td className="col"> {pr?.lieu_travail_fr}</td>
                                                            <td className="col" align="right"> {pr?.lieu_travail_fr}</td>
                                                            <td className="col bg-light" align="right"> مكان العمل </td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Date de naissance </td>
                                                            <td className="col"> {pr?.date_naiss}</td>
                                                            <td className="col bg-light"> CIN </td>
                                                            <td className="col"> {pr?.cin}</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Téléphone </td>
                                                            <td className="col"> {pr?.tel}</td>
                                                            <td className="col bg-light"> E-mail </td>
                                                            <td className="col"> {pr?.email}</td>
                                                        </tr>
                                                        </React.Fragment>
                                                    )
                                                }
                                        </tbody>
                                    </table>
                                </PreviewCard>
                            </Block>
                            {
                                tuteur && Object.keys(tuteur).length > 0 ? 
                                <Block size="lg">
                                <BlockHead>
                                    <BlockHeadContent>
                                        <BlockTitle tag="h4">Informations de tuteur</BlockTitle>
                                    </BlockHeadContent>
                                </BlockHead>
                                <PreviewCard>
                                    <table className="table table-bordered">
                                            <tbody>
                                                <tr className="row">
                                                <td colSpan="4" className="bg-blue text-white fw-bold" > informations du père </td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Nom</td>
                                                <td className="col"> {tuteur?.nom}</td>
                                                <td className="col" align="right"> {tuteur?.nom_ar}</td>
                                                <td className="col bg-light" align="right"> الإسم العائلي </td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Prénom</td>
                                                <td className="col"> {tuteur?.prenom}</td>
                                                <td className="col" align="right"> {tuteur?.prenom_ar}</td>
                                                <td className="col bg-light" align="right"> الإسم الشخصي </td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Profession</td>
                                                <td className="col"> {tuteur?.profession_fr}</td>
                                                <td className="col" align="right"> {tuteur?.profession_ar}</td>
                                                <td className="col bg-light" align="right"> المهنة </td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Lieu de travail</td>
                                                <td className="col"> {tuteur?.lieu_travail_fr}</td>
                                                <td className="col" align="right"> {tuteur?.lieu_travail_ar}</td>
                                                <td className="col bg-light" align="right"> مكان العمل </td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Date de naissance </td>
                                                <td className="col"> {tuteur?.date_naiss}</td>
                                                <td className="col bg-light"> CIN </td>
                                                <td className="col"> {tuteur?.cin}</td>
                                            </tr>
                                            <tr className="row">
                                                <td className="col bg-light"> Téléphone </td>
                                                <td className="col"> {tuteur?.tel}</td>
                                                <td className="col bg-light"> E-mail </td>
                                                <td className="col"> {tuteur?.email}</td>
                                            </tr>
                                            </tbody>
                                        </table>
                                    </PreviewCard>
                                    </Block> : null
                            }
                                
                            <Block size="lg">
                                <BlockHead>
                                    <BlockHeadContent>
                                        <BlockTitle tag="h4">Informations du Baccalaureat</BlockTitle>
                                    </BlockHeadContent>
                                </BlockHead>
                                <PreviewCard>
                                    <table className="table table-bordered">
                                        <tbody>
                                            <tr className="row">
                                                <td colSpan="4" className="bg-blue text-white fw-bold" > Baccalaureat normal</td>
                                            </tr>
                                            {
                                                baccalaureat?.filter(bac => bac?.bac_type === "normal").length > 0 ?
                                                    baccalaureat?.filter(bac => bac?.bac_type === "normal").map((bc, i) =>
                                                        <React.Fragment key={i}>
                                                            <tr className="row">
                                                                <td className="col bg-light"> Année scolaire 1<sup>er</sup> bac </td>
                                                                <td className="col"> {bc?.annee_1bac}</td>
                                                                <td className="col bg-light"> Année scolaire 2<sup>ème</sup> bac </td>
                                                                <td className="col"> {bc?.annee_2bac}</td>
                                                            </tr>
                                                            <tr className="row">
                                                                <td className="col bg-light"> Filière 1<sup>er</sup> bac </td>
                                                                <td className="col"> {bc?.filiere_1bac}</td>
                                                                <td className="col bg-light"> Filière 2<sup>ème</sup> bac </td>
                                                                <td className="col"> {bc?.filiere_2bac}</td>
                                                            </tr>
                                                            <tr className="row">
                                                                <td className="col bg-light"> Etablissement 1<sup>er</sup> bac </td>
                                                                <td className="col"> {bc?.etab_nom_1bac}</td>
                                                                <td className="col bg-light"> Etablissement 2<sup>ème</sup> bac </td>
                                                                <td className="col"> {bc?.etab_nom_2bac}</td>
                                                            </tr>
                                                            <tr className="row">
                                                                <td className="col bg-light"> Type d'établissement du 2<sup>ème</sup> bac</td>
                                                                <td className="col"> {bc?.etab_type}</td>
                                                                <td className="col bg-light"> Adresse d'établissement du 2<sup>ème</sup> bac </td>
                                                                <td className="col"> {bc?.etab_adresse}</td>
                                                            </tr>
                                                            <tr className="row">
                                                                <td className="col bg-light"> Option du baccalaureat</td>
                                                                <td className="col"> {bc?.option}</td>
                                                                <td className="col bg-light">Moyenne de l'examan régional</td>
                                                                <td className="col">{bc?.note?.moy_regional}</td>
                                                            </tr>
                                                            <tr className="row">
                                                                <td className="col bg-light"> Moyenne general cc du 1<sup>er</sup> bac </td>
                                                                <td className="col"> {bc?.note?.moy_general_cc_1bac}</td>
                                                                <td className="col bg-light"> Moyenne des contrôles continus du 2<sup>ème</sup> bac</td>
                                                                <td className="col"> {bc?.note?.moy_cc_s1_2bac}</td>
                                                            </tr>
                                                            <tr className="row">
                                                                <td className="col bg-light"> Note régional de l'arabe </td>
                                                                <td className="col"> {bc?.note?.note_ar_regional}</td>
                                                                <td className="col bg-light"> Note régional du français</td>
                                                                <td className="col"> {bc?.note?.note_fr_regional}</td>
                                                            </tr>
                                                            <tr className="row">
                                                                <td className="col bg-light"> Moyenne des contrôles continus du math (S1/2<sup>ème</sup>bac) </td>
                                                                <td className="col"> {bc?.note?.note_cc_math}</td>
                                                                <td className="col bg-light"> Moyenne des contrôles continus du physique-chimie (S1/2<sup>ème</sup>bac)</td>
                                                                <td className="col"> {bc?.note?.note_cc_pc}</td>
                                                            </tr>
                                                            <tr className="row">
                                                                <td className="col bg-light"> Moyenne des contrôles continus du français (S1/2<sup>ème</sup>bac) </td>
                                                                <td className="col"> {bc?.note?.note_cc_fr}</td>
                                                                <td className="col bg-light"> Moyenne des contrôles continus de l'anglais (S1/2<sup>ème</sup>bac)</td>
                                                                <td className="col"> {bc?.note?.note_cc_ang}</td>
                                                            </tr>
                                                            <tr className="row">
                                                                <td className="col bg-light"> Moyenne des contrôles continus de l'éducation physique (S1/2<sup>ème</sup>bac) </td>
                                                                <td className="col"> {bc?.note?.note_cc_sp}</td>
                                                                <td className="col "></td>
                                                                <td className="col"></td>
                                                            </tr>
                                                        </React.Fragment>
                                                    )
                                                    :
                                                    <tr className="row">
                                                        <td colSpan="4" className=" text-center"> Aucun enregistrement</td>
                                                    </tr>
                                            }
                                            <tr className="row">
                                                <td colSpan="4" className="bg-blue text-white fw-bold" > Baccalaureat Libre</td>
                                            </tr>
                                            {baccalaureat?.filter(bac => bac?.bac_type === "libre").length > 0 ?
                                                baccalaureat?.filter(bac => bac?.bac_type === "libre").map((bc, i) =>
                                                    <React.Fragment key={i}>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Année scolaire 1<sup>er</sup> bac </td>
                                                            <td className="col"> {bc?.annee_sc_1bac}</td>
                                                            <td className="col bg-light"> Année scolaire 2<sup>ème</sup> bac </td>
                                                            <td className="col"> {bc?.annee_sc_2bac}</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Filière 1<sup>er</sup> bac </td>
                                                            <td className="col"> {bc?.filiere_1bac}</td>
                                                            <td className="col bg-light"> Filière 2<sup>ème</sup> bac </td>
                                                            <td className="col"> {bc?.filiere_2bac}</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Etablissement 1<sup>er</sup> bac </td>
                                                            <td className="col"> {bc?.etab_nom_1bac}</td>
                                                            <td className="col bg-light"> Etablissement 2<sup>ème</sup> bac </td>
                                                            <td className="col"> {bc?.etab_nom_2bac}</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Type d'établissement du 2<sup>ème</sup> bac</td>
                                                            <td className="col"> {bc?.etab_type}</td>
                                                            <td className="col bg-light"> Adresse d'établissement du 2<sup>ème</sup> bac </td>
                                                            <td className="col"> {bc?.etab_adresse}</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Option du baccalaureat</td>
                                                            <td className="col"> {bc?.section}</td>
                                                            <td className="col bg-light">Moyenne de l'examan régional</td>
                                                            <td className="col">{bc?.note?.moy_regional}</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Moyenne general cc du 1<sup>er</sup> bac </td>
                                                            <td className="col"> {bc?.note?.moy_regional_1bac}</td>
                                                            <td className="col bg-light"> Moyenne des contrôles continus du 2<sup>ème</sup> bac</td>
                                                            <td className="col"> {bc?.note?.moy_general_prs_2bac}</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Note régional de l'arabe </td>
                                                            <td className="col"> {bc?.note?.note_ar_regional}</td>
                                                            <td className="col bg-light"> Note régional du français</td>
                                                            <td className="col"> {bc?.note?.note_fr_regional}</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Moyenne des contrôles continus du math (S1/2<sup>ème</sup>bac) </td>
                                                            <td className="col"> {bc?.note?.note_cc_math}</td>
                                                            <td className="col bg-light"> Moyenne des contrôles continus du physique-chimie (S1/2<sup>ème</sup>bac)</td>
                                                            <td className="col"> {bc?.note?.note_cc_pc}</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Moyenne des contrôles continus du français (S1/2<sup>ème</sup>bac) </td>
                                                            <td className="col"> {bc?.note?.note_cc_math}</td>
                                                            <td className="col bg-light"> Moyenne des contrôles continus de l'anglais (S1/2<sup>ème</sup>bac)</td>
                                                            <td className="col"> {bc?.note?.note_cc_ang}</td>
                                                        </tr>
                                                        <tr className="row">
                                                            <td className="col bg-light"> Moyenne des contrôles continus de l'éducation physique (S1/2<sup>ème</sup>bac) </td>
                                                            <td className="col"> {bc?.note?.note_cc_sp}</td>
                                                            <td className="col "></td>
                                                            <td className="col"></td>
                                                        </tr>
                                                    </React.Fragment>
                                                ) :
                                                <tr className="row">
                                                    <td colSpan="4" className="col text-center"> Aucun enregistrement</td>
                                                </tr>
                                            }
                                        </tbody>
                                    </table>
                                </PreviewCard>
                                </Block>
                                <Block size="lg">
                                    <BlockHead>
                                        <BlockHeadContent>
                                            <BlockTitle tag="h4">Informations du Baccalaureat</BlockTitle>
                                        </BlockHeadContent>
                                    </BlockHead>
                                    <PreviewCard>
                                        <Col md="12">
                                            <h6 className="bg-blue text-white fw-bold p-2">Photo</h6>
                                            <iframe src={`${process.env.REACT_APP_BASE_URL}/storage/${etudiantInfo?.photo}`} width="600" height="400" className="mx-auto"></iframe>
                                        </Col>
                                        <Col md="12">
                                            <h6 className="bg-blue text-white fw-bold p-2">CIN</h6>
                                            <div className="col-12">
                                                <iframe src={`${process.env.REACT_APP_BASE_URL}/storage/${etudiantInfo?.cin_recto}`} width="600" height="400" className="mx-auto"></iframe>
                                            </div>
                                            <div className="col-12">
                                                <iframe src={`${process.env.REACT_APP_BASE_URL}/storage/${etudiantInfo?.cin_verso}`} width="600" height="400" className="mx-auto"></iframe>
                                            </div>     
                                        </Col>
                                    </PreviewCard>
                                </Block>
                                </>
                                )
                }
            </Content>
        </React.Fragment>
    )
}

export default DetailsEtudiant;