import React, { useEffect, useState,} from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Row, Col,  Button, Spinner, Card } from "reactstrap";
import { getOffres } from "../../../Slices/offreSlice";
import { addAbonnement } from "../../../Slices/abonnementSlice";
import PlanS1 from "../../../../images/icons/plan-s1.svg";
import CardCredit from "../../../../images/icons/card-credit.svg";
import CardDebit from "../../../../images/icons/card-debit.svg";
import { Icon } from "../../../../components/Component";

const OffreInfo = (props) => {
    const dispatch = useDispatch();
    const { loading, dbOffres } = useSelector(st => st.offre);
    const { idEtud } = useSelector(st => st.etudiant);
  
    const [formData, setFormData] = useState({
        offre_id: "",
        etudiant_id:idEtud,
        status: "Approuvé",
        methode:""
    });
  
    const { register, handleSubmit, formState: { errors } } = useForm();

    const submitForm = (data) => {
        if (formData.methode==="" || formData.offre_id=="") {
            return;
        }
        console.log(formData);
        dispatch(addAbonnement(formData))
        props.next();
    };

    useEffect(() => {
        dispatch(getOffres());
    }, [dispatch]);

    return (
        <>
            {
                loading ?
                    (<Spinner type="grow" color="dark" />) :
                    <form className="content clearfix" onSubmit={handleSubmit(submitForm)}>
                        <Row className="gy-4" >
                            <h4>Offres</h4>
                        {
                            dbOffres.map((of,i) => 
                                
                                    <Card className={formData.offre_id==of.id?`pricing text-center bg-light col-12 col-md-3 me-3`:`pricing text-center col-12 col-md-3 me-3`}  key={i}>
                                        <div className="pricing-body">
                                            <div className="pricing-media">
                                                <img src={PlanS1} alt="" />
                                            </div>
                                            <div className="pricing-title w-220px mx-auto">
                                                <h5 className="title">{ of.titre }</h5>
                                            </div>
                                            <div className="pricing-amount">
                                                <div className="amount">
                                                    { of.prix }<span>DH</span>
                                                </div>
                                            </div>
                                            <div className="pricing-action">
                                            <Button color="primary" onClick={(e) => setFormData({ ...formData,offre_id:of.id })}>Sélectionner l'offre</Button>
                                            </div>
                                        </div>
                                    </Card>
                                
                            )
                            }
                        </Row>
                        <Row className="gy-4 my-3" >
                            <h4>Méthode de paiement</h4>
                            <Col className="d-flex justify-content-evenly align-items-center flex-wrap">
                                <Card className={formData.methode==="cash"?`pricing text-center bg-light  col-6 col-md-3 `:`pricing text-center  col-6 col-md-3`} >
                                        <div className="pricing-body">
                                            <div className="pricing-media">
                                                <img src={CardCredit} alt="" />
                                            </div>
                                            <div className="pricing-title w-220px mx-auto">
                                                <h5 className="title">Espèces</h5>
                                            </div>
                                            <div className="pricing-action">
                                                <Button color="primary" onClick={(e)=>setFormData({ ...formData,methode:"cash" })}>Sélectionner l'option</Button>
                                            </div>
                                        </div>
                                </Card>
                                <Card className={formData.methode==="carte"?`pricing text-center bg-light  col-6 col-md-3 `:`pricing text-center  col-6 col-md-3`}  >
                                        <div className="pricing-body">
                                            <div className="pricing-media">
                                                <img src={CardDebit} alt="" />
                                            </div>
                                            <div className="pricing-title w-220px mx-auto">
                                                <h5 className="title">Carte</h5>
                                            </div>
                                            <div className="pricing-action">
                                                <Button color="primary" onClick={(e)=>setFormData({ ...formData,methode:"carte" })}>Sélectionner l'option</Button>
                                            </div>
                                        </div>
                                    </Card>
                            </Col>
                        </Row>
                            
                        <div className="actions clearfix">
                            <ul>
                                <li>
                                    <Button color="primary" type="submit">
                                        Suivant
                                    </Button>
                                </li>
                                <li>
                                    <Button color="primary" onClick={props.prev}>
                                        Précédent
                                    </Button>
                                </li>
                            </ul>
                        </div>
                    </form>
            }
        </>
    );
};

export default OffreInfo;