import React, { useEffect, useState,} from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Row, Col,  Button, Spinner, Card } from "reactstrap";
import { getOffres } from "../../Slices/offreSlice";
import { addAbonnement } from "../../Slices/abonnementSlice";
import PlanS1 from "../../../images/icons/plan-s1.svg";
import CardCredit from "../../../images/icons/card-credit.svg";
import CardDebit from "../../../images/icons/card-debit.svg";
import { Icon } from "../../../components/Component";
import { getOptions } from "../../Slices/optionSlice";

const UniversiteInfo = (props) => {
    const dispatch = useDispatch();
    const { loading, dbOptions } = useSelector(st => st.option);
    const { idEtud } = useSelector(st => st.etudiant);
  
    const [formData, setFormData] = useState({
    });
   
    const { register, handleSubmit, formState: { errors } } = useForm();

    const submitForm = (data) => {
       
        props.next();
    };

    useEffect(() => {
        dispatch(getOptions());
    }, [dispatch]);

    return (
        <>
            {
                loading ?
                    (<Spinner type="grow" color="dark" />) :
                    <form className="content clearfix" onSubmit={handleSubmit(submitForm)}>
                        <Row className="gy-4" >
                            
                        </Row>
                            
                        <div className="actions clearfix">
                            <ul>
                                <li>
                                    <Button color="primary" type="submit">
                                        Next
                                    </Button>
                                </li>
                                <li>
                                    <Button color="primary" onClick={props.prev}>
                                        Previous
                                    </Button>
                                </li>
                            </ul>
                        </div>
                    </form>
            }
        </>
    );
};

export default UniversiteInfo;