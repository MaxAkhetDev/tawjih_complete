import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Row, Col,  Button, Spinner } from "reactstrap";
import { addPeremere } from "../../../Slices/parentmpSlice";

const ParentsInfo = (props) => {
  
  const dispatch = useDispatch();
  const { idEtud,loading } = useSelector(st => st.etudiant);
  const { pere, mere } = useSelector(st => st.parentmp);
  const [formData, setFormData] = useState({
    pere_vivant: true,
    nom_pere: "",
    nom_ar_pere: "",
    prenom_pere: "",
    prenom_ar_pere: "",
    cin_pere: "",
    profession_pere: "",
    profession_ar_pere: "",
    tel_pere: "",
    email_pere: "",
    lieu_travail_pere: "",
    lieu_ar_pere: "",
    date_naiss_pere: "",
    mere_vivant: true,
    nom_mere: "",
    nom_ar_mere: "",
    prenom_mere: "",
    prenom_ar_mere: "",
    cin_mere: "",
    profession_mere: "",
    profession_ar_mere: "",
    tel_mere: "",
    email_mere: "",
    lieu_travail_mere: "",
    lieu_ar_mere: "",
    date_naiss_mere: "",
    etudiant_id: idEtud,
    id_pere: null,
    id_mere: null,
  });

  

  const onInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const { handleSubmit, register, watch, formState: { errors }, setValue } = useForm();

  useEffect(() => {
    setFormData({ ...formData, etudiant_id: idEtud });
  }, [idEtud]);
  

  
  useEffect(() => {
    if (pere?.id && mere?.id) {
      setFormData(prev => ({
        ...prev,
        pere_vivant: pere.parent_vivant ?? true,
        nom_pere: pere.nom ? pere.nom : "",
        nom_ar_pere: pere.nom_ar ?? "",
        prenom_pere: pere.prenom ?? "",
        prenom_ar_pere: pere.prenom_ar ?? "",
        cin_pere: pere.cin ?? "",
        profession_pere: pere.profession_fr ?? "",
        profession_ar_pere: pere.profession_ar ?? "",
        tel_pere: pere.tel ?? "",
        email_pere: pere.email ?? "",
        lieu_travail_pere: pere.lieu_travail_fr ?? "",
        lieu_ar_pere: pere.lieu_travail_ar ?? "",
        date_naiss_pere: pere.date_naiss ?? "",
        id_pere: pere.id ?? null,
        mere_vivant: mere.parent_vivant ?? true,
        nom_mere: mere.nom ?? "",
        nom_ar_mere: mere.nom_ar ?? "",
        prenom_mere: mere.prenom ?? "",
        prenom_ar_mere: mere.prenom_ar ?? "",
        cin_mere: mere.cin ?? "",
        profession_mere: mere.profession_fr ?? "",
        profession_ar_mere: mere.profession_ar ?? "",
        tel_mere: mere.tel ?? "",
        email_mere: mere.email ?? "",
        lieu_travail_mere: mere.lieu_travail_fr ?? "",
        lieu_ar_mere: mere.lieu_travail_ar ?? "",
        date_naiss_mere: mere.date_naiss ?? "",
        id_mere: mere.id ?? null,
      }));
    }
  }, [pere, mere]);

  useEffect(() => {
      
      Object.entries(formData).forEach(([key, value]) => {
        setValue(key, value || "", { shouldValidate: true, shouldDirty: true });
      });
  }, [formData, setValue]);


  const submitForm = (data) => {
    dispatch(addPeremere(formData));
    console.log(formData);
    props.next();
  };


  const password = useRef();
  password.current = watch("password");

  return (
    <>
      {
        loading ?
          (<Spinner type="grow" color="dark" />) :
          <form className="content clearfix" onSubmit={handleSubmit(submitForm)}>
            <h4>Information du père</h4>
            <Row className="gy-4">
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="nom_pere">
                    Nom
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="nom_pere"
                      className="form-control"
                      {...register('nom_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.nom_pere} />
                    {errors.nom_pere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6" dir="rtl">
                <div className="form-group">
                  <label className="form-label" htmlFor="nom_ar_pere">
                    الإسم العائلي
                  </label>
                  <div className="form-control-wrap">
                    <input
                      dir="rtl"
                      type="text"
                      id="nom_ar_pere"
                      className="form-control"
                      {...register('nom_ar_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.nom_ar_pere} />
                    {errors.nom_ar_pere && <span className="text-danger"> هذا الحقل إلزامي </span>}
                  </div>
                </div>
              </Col>

              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="prenom_pere">
                    Prenom
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="prenom_pere"
                      className="form-control"
                      {...register('prenom_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.prenom_pere} />
                    {errors.prenom_pere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6" dir="rtl">
                <div className="form-group">
                  <label className="form-label" htmlFor="prenom_ar_pere">
                    الإسم الشخصي
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      dir="rtl"
                      id="prenom_ar_pere"
                      className="form-control"
                      {...register('prenom_ar_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.prenom_ar_pere} />
                    {errors.prenom_ar_pere && <span className=" text-danger">هذا الحقل إلزامي</span>}
                  </div>
                </div>
              </Col>
              
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="profession_pere">
                    Profession
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="profession_pere"
                      className="form-control"
                      {...register('profession_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.profession_pere} />
                    {errors.profession_pere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6" dir="rtl">
                <div className="form-group">
                  <label className="form-label" htmlFor="profession_ar_pere">
                    المهنة
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      dir="rtl"
                      id="profession_ar_pere"
                      className="form-control"
                      {...register('profession_ar_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.profession_ar_pere} />
                    {errors.profession_ar_pere && <span className=" text-danger">هذا الحقل إلزامي</span>}
                  </div>
                </div>
              </Col>
              
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="lieu_travail_pere">
                    Lieu de travail
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="lieu_travail_pere"
                      className="form-control"
                      {...register('lieu_travail_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.lieu_travail_pere} />
                    {errors.lieu_travail_pere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6" dir="rtl">
                <div className="form-group">
                  <label className="form-label" htmlFor="lieu_ar_pere">
                    مكان العمل
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      dir="rtl"
                      id="lieu_ar_pere"
                      className="form-control"
                      {...register('lieu_ar_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.lieu_ar_pere} />
                    {errors.lieu_ar_pere && <span className="text-danger">هذا الحقل إلزامي</span>}
                  </div>
                </div>
              </Col>
              
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="date_naiss_pere">
                    Date de naissance
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="date"
                      id="date_naiss_pere"
                      className="form-control"
                      {...register('date_naiss_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.date_naiss_pere} />
                    {errors.date_naiss_pere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="cin_pere">
                    CIN
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="cin_pere"
                      className="form-control"
                      {...register('cin_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.cin_pere} />
                    {errors.cin_pere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="tel_pere">
                    Téléphone
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="number"
                      id="tel_pere"
                      className="form-control"
                      {...register('tel_pere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.tel_pere} />
                    {errors.tel_pere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="email_pere">
                    E-mail (s'il existe)
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="email"
                      id="email_pere"
                      className="form-control"
                      {...register('email_pere')}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.email_pere} />
                    {errors.email_pere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>

              <Col md="6">
                <label className="form-label">Vivant</label>
                <ul className="d-flex flex-wrap g-2">
                  <li>
                    <div className="custom-control custom-radio">
                      <input
                        type="radio"
                        name="pere_vivant"
                        className="custom-control-input"
                        id="oui_vi_pere"
                        defaultChecked={true}
                        checked={formData.pere_vivant}
                        onChange={() => setFormData({ ...formData, pere_vivant: true })} />
                      <label className="custom-control-label" htmlFor="oui_vi_pere">
                        Oui
                      </label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-control custom-radio">
                      <input
                        type="radio"
                        name="pere_vivant"
                        className="custom-control-input"
                        id="non_vi_pere"
                        checked={!formData.pere_vivant}
                        onChange={() => setFormData({ ...formData, pere_vivant: false })} />
                      <label className="custom-control-label" htmlFor="non_vi_pere">
                        Non
                      </label>
                    </div>
                  </li>
                </ul>
              </Col>
            </Row>
            <h4 className="mt-3">Information de la mère</h4>
            <Row className="gy-4">
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="nom_mere">
                    Nom
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="nom_mere"
                      className="form-control"
                      {...register('nom_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.nom_mere} />
                    {errors.nom_mere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6" dir="rtl">
                <div className="form-group">
                  <label className="form-label" htmlFor="nom_ar_mere">
                    الإسم العائلي
                  </label>
                  <div className="form-control-wrap">
                    <input
                      dir="rtl"
                      type="text"
                      id="nom_ar_mere"
                      className="form-control"
                      {...register('nom_ar_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.nom_ar_mere} />
                    {errors.nom_ar_mere && <span className="text-danger"> هذا الحقل إلزامي </span>}
                  </div>
                </div>
              </Col>

              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="prenom_mere">
                    Prenom
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="prenom_mere"
                      className="form-control"
                      {...register('prenom_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.prenom_mere} />
                    {errors.prenom_mere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6" dir="rtl">
                <div className="form-group">
                  <label className="form-label" htmlFor="prenom_ar_mere">
                    الإسم الشخصي
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      dir="rtl"
                      id="prenom_ar_mere"
                      className="form-control"
                      {...register('prenom_ar_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.prenom_ar_mere} />
                    {errors.prenom_ar_mere && <span className=" text-danger">هذا الحقل إلزامي</span>}
                  </div>
                </div>
              </Col>
              
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="profession_mere">
                    Profession
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="profession_mere"
                      className="form-control"
                      {...register('profession_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.profession_mere} />
                    {errors.profession_mere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6" dir="rtl">
                <div className="form-group">
                  <label className="form-label" htmlFor="profession_ar_mere">
                    المهنة
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      dir="rtl"
                      id="profession_ar_mere"
                      className="form-control"
                      {...register('profession_ar_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.profession_ar_mere} />
                    {errors.profession_ar_mere && <span className=" text-danger">هذا الحقل إلزامي</span>}
                  </div>
                </div>
              </Col>
              
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="lieu_travail_mere">
                    Lieu de travail
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="lieu_travail_mere"
                      className="form-control"
                      {...register('lieu_travail_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.lieu_travail_mere} />
                    {errors.lieu_travail_mere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6" dir="rtl">
                <div className="form-group">
                  <label className="form-label" htmlFor="lieu_ar_mere">
                    مكان العمل
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      dir="rtl"
                      id="lieu_ar_mere"
                      className="form-control"
                      {...register('lieu_ar_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.lieu_ar_mere} />
                    {errors.lieu_ar_mere && <span className=" text-danger">هذا الحقل إلزامي</span>}
                  </div>
                </div>
              </Col>
              
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="date_naiss_mere">
                    Date de naissance
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="date"
                      id="date_naiss_mere"
                      className="form-control"
                      {...register('date_naiss_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.date_naiss_mere} />
                    {errors.date_naiss_mere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="cin_mere">
                    CIN
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="cin_mere"
                      className="form-control"
                      {...register('cin_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.cin_mere} />
                    {errors.cin_mere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="tel_mere">
                    Téléphone
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="number"
                      id="tel_mere"
                      className="form-control"
                      {...register('tel_mere', { required: true })}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.tel_mere} />
                    {errors.tel_mere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label" htmlFor="email_mere">
                    E-mail (s'il existe)
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="email"
                      id="email_mere"
                      className="form-control"
                      {...register('email_mere')}
                      onChange={(e) => onInputChange(e)}
                      defaultValue={formData.email_mere} />
                    {errors.email_mere && <span className="text-danger">Ce champ est obligtoire</span>}
                  </div>
                </div>
              </Col>
              <Col md="6">
                <label className="form-label">Vivant</label>
                <ul className="d-flex flex-wrap g-2">
                  <li>
                    <div className="custom-control custom-radio">
                      <input
                        type="radio"
                        name="mere_vivant"
                        className="custom-control-input"
                        id="oui_vi_mere"
                        defaultChecked={true}
                        checked={formData.mere_vivant}
                        onChange={() => setFormData({ ...formData, mere_vivant: true })} />
                      <label className="custom-control-label" htmlFor="oui_vi_mere">
                        Oui
                      </label>
                    </div>
                  </li>
                  <li>
                    <div className="custom-control custom-radio">
                      <input
                        type="radio"
                        name="mere_vivant"
                        className="custom-control-input"
                        id="non_vi_mere"
                        checked={!formData.mere_vivant}
                        onChange={() => setFormData({ ...formData, mere_vivant: false })} />
                      <label className="custom-control-label" htmlFor="non_vi_mere">
                        Non
                      </label>
                    </div>
                  </li>
                </ul>
              </Col>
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

export default ParentsInfo;