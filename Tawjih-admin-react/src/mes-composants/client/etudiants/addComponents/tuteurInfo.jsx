import React, { useEffect, useState, } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Row, Col, Button, Spinner } from "reactstrap";
// import { getParentmps } from "../../Slices/parentmpSlice";
import { addTuteur } from "../../../Slices/tuteurSlice";

const TuteurInfo = (props) => {
  const dispatch = useDispatch();
  const { loading, pere, mere } = useSelector(st => st.parentmp);
  const { idEtud } = useSelector(st => st.etudiant);
  const { tuteurInfo } = useSelector(st => st.tuteur);


  const tuteur = {
    relation: "",
    nom: "",
    nom_ar: "",
    prenom: "",
    prenom_ar: "",
    cin: "",
    profession_ar: "",
    profession_fr: "",
    ville_ar: "",
    ville_fr: "",
    tel: "",
    email: "",
    lieu_travail_fr: "",
    lieu_travail_ar: "",
    date_naiss: "",
    id: "",
    etudiant_id: idEtud
  }
  const [formData, setFormData] = useState(tuteur);

  const onInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  useEffect(() => {
      if (tuteurInfo?.id) {
        setFormData(prev => ({
          ...prev,
          ...tuteurInfo,
        }));
      }
    }, [pere, mere]);
  

  const { register, handleSubmit, formState: { errors }, setValue } = useForm();

  useEffect(() => {
    Object.entries(formData).forEach(([key, value]) => {
      setValue(key, value || "", { shouldValidate: true, shouldDirty: true });
    });
  }, [formData, setValue]);

  const submitForm = () => {
    dispatch(addTuteur(formData))
    props.next();
  };

  return (
    <>
      {
        loading ?
          (<Spinner type="grow" color="dark" />) :
          <form className="content clearfix" onSubmit={handleSubmit(submitForm)}>
            <Row className="gy-4">
              <Col md="12">
                <label className="form-label">qui est votre tuteur ?</label>
                <ul className="d-flex flex-wrap g-2">
                  <li>
                    <div className="custom-control custom-radio">
                      <input
                        type="radio"
                        name="tuteur"
                        className="custom-control-input"
                        id="autre"
                        checked={formData.relation !== "pere" && formData.relation !== "mere"}
                        defaultChecked={true}
                        onChange={() => { setFormData(tuteur) }} />
                      <label className="custom-control-label" htmlFor="autre">
                        Autre
                      </label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-control custom-radio">
                      <input
                        type="radio"
                        name="tuteur"
                        className="custom-control-input"
                        id="pere"
                        checked={formData.relation === "pere"}
                        onChange={() => { setFormData(pere) }} />
                      <label className="custom-control-label" htmlFor="pere">
                        Père
                      </label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-control custom-radio">
                      <input
                        type="radio"
                        name="tuteur"
                        className="custom-control-input"
                        id="mere"
                        checked={formData.relation === "mere"}
                        onChange={() => { setFormData(mere) }} />
                      <label className="custom-control-label" htmlFor="mere">
                        Mère
                      </label>
                    </div>
                  </li>
                </ul>
              </Col>
              <Row>
                <Col md="6">
                  <div className="form-group">
                    <label className="form-label" htmlFor="nom">
                      Nom
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        id="nom"
                        className="form-control"

                        {...register('nom', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.nom && <span className="text-danger">Ce champ est obligtoire</span>}
                    </div>
                  </div>
                </Col>
                <Col md="6" dir="rtl">
                  <div className="form-group">
                    <label className="form-label" htmlFor="nom_ar">
                      الإسم العائلي
                    </label>
                    <div className="form-control-wrap">
                      <input
                        dir="rtl"
                        type="text"
                        id="nom_ar"
                        className="form-control"
                        {...register('nom_ar', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.nom_ar && <span className="text-danger"> هذا الحقل إلزامي </span>}
                    </div>
                  </div>
                </Col>

                <Col md="6">
                  <div className="form-group">
                    <label className="form-label" htmlFor="prenom">
                      Prenom
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        id="prenom"
                        className="form-control"
                        {...register('prenom', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.prenom && <span className="text-danger">Ce champ est obligtoire</span>}
                    </div>
                  </div>
                </Col>
                <Col md="6" dir="rtl">
                  <div className="form-group">
                    <label className="form-label" htmlFor="prenom_ar">
                      الإسم الشخصي
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        dir="rtl"
                        id="prenom_ar"
                        className="form-control"
                        {...register('prenom_ar', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.prenom_ar && <span className=" text-danger">هذا الحقل إلزامي</span>}
                    </div>
                  </div>
                </Col>

                <Col md="6">
                  <div className="form-group">
                    <label className="form-label" htmlFor="profession_fr">
                      Profession
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        id="profession_fr"
                        className="form-control"
                        {...register('profession_fr', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.profession_fr && <span className="text-danger">Ce champ est obligtoire</span>}
                    </div>
                  </div>
                </Col>
                <Col md="6" dir="rtl">
                  <div className="form-group">
                    <label className="form-label" htmlFor="profession_ar">
                      المهنة
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        dir="rtl"
                        id="profession_ar"
                        className="form-control"
                        {...register('profession_ar', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.profession_ar && <span className=" text-danger">هذا الحقل إلزامي</span>}
                    </div>
                  </div>
                </Col>

                <Col md="6">
                  <div className="form-group">
                    <label className="form-label" htmlFor="lieu_travail_fr">
                      Lieu de travail
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        id="lieu_travail_fr"
                        className="form-control"
                        {...register('lieu_travail_fr', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.lieu_travail_fr && <span className="text-danger">Ce champ est obligtoire</span>}
                    </div>
                  </div>
                </Col>
                <Col md="6" dir="rtl">
                  <div className="form-group">
                    <label className="form-label" htmlFor="lieu_travail_ar">
                      مكان العمل
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        dir="rtl"
                        id="lieu_travail_ar"
                        className="form-control"
                        {...register('lieu_travail_ar', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.lieu_travail_ar && <span className=" text-danger">هذا الحقل إلزامي</span>}
                    </div>
                  </div>
                </Col>

                <Col md="6">
                  <div className="form-group">
                    <label className="form-label" htmlFor="date_naiss">
                      Date de naissance
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        id="date_naiss"
                        className="form-control"
                        {...register('date_naiss', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.date_naiss && <span className="text-danger">Ce champ est obligtoire</span>}
                    </div>
                  </div>
                </Col>
                <Col md="6">
                  <div className="form-group">
                    <label className="form-label" htmlFor="cin">
                      CIN
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        id="cin"
                        className="form-control"
                        {...register('cin', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.cin && <span className="text-danger">Ce champ est obligtoire</span>}
                    </div>
                  </div>
                </Col>

                <Col md="6">
                  <div className="form-group">
                    <label className="form-label" htmlFor="tel">
                      Téléphone
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        id="tel"
                        className="form-control"
                        {...register('tel', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.tel && <span className="text-danger">Ce champ est obligtoire</span>}
                    </div>
                  </div>
                </Col>
                <Col md="6">
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">
                      E-mail (s'il existe)
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        id="email"
                        className="form-control"
                        {...register('email')}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.email && <span className="text-danger">Ce champ est obligtoire</span>}
                    </div>
                  </div>
                </Col>

                <Col md="6">
                  <div className="form-group">
                    <label className="form-label" htmlFor="relation">
                      Relation avec l'étudiant
                    </label>
                    <div className="form-control-wrap">
                      <input
                        type="text"
                        id="relation"
                        className="form-control"
                        {...register('relation', { required: true })}
                        onChange={(e) => onInputChange(e)}
                      />
                      {errors.relation && <span className="text-danger">Ce champ est obligtoire</span>}
                    </div>
                  </div>
                </Col>
              </Row>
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

export default TuteurInfo;