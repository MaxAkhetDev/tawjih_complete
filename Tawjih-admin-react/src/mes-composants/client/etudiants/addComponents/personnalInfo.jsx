import React, { useState, useRef, useEffect } from "react";
import { set, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Row, Col,  Button } from "reactstrap";
import { Icon } from "../../../../components/Component";
// import { currentTime } from "../../../utils/Utils";
import { addEtudiant } from "../../../Slices/etudiantSlice";
import { use } from "react";
import { useSelector } from "react-redux";

const PersonnalInfo = (props) => {
  const { authUser } = useSelector((state) => state.auth);
  const { etudiantInfo, error } = useSelector((state) => state.etudiant);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    nom_ar: "",
    prenom_ar: "",
    cne: "",
    cin: "",
    user_id: "",
    dfv_cin: "",
    date_naissance: "",
    genre: "masculin",
    lieu_naissance_fr: "",
    lieu_naissance_ar: "",
    ville_ar: "",
    ville_fr: "",
    email: "",
    email_mdp: "",
    email_aca: "",
    email_aca_mdp: "",
    tel: "",
    tel_fixe: "",
    tel_sec: "",
    tel_verf: "",
    adresse_fr: "",
    adresse_ar: "",
    taille_poids: "",
    taille_longueure: "",
    code_postale: "",
    couverture_medicale: "cnops",
    carte_postal: 1,
    compte_bancaire: 1,
    handicap: null,
    identifiant_digitale_cs: "",
    display1: "none",
    display2: "none",
    id: "",
  });
  
  const [files, setFiles] = useState([]);
  const dispatch = useDispatch();
  const [selectedFileType, setSelectedFileType] = useState("");
  const [fileInputValue, setFileInputValue] = useState("");

  const onInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const { reset, register, handleSubmit, formState: { errors,isSubmitted } } = useForm();

  const submitForm = (data) => {

    const dataToSend = new FormData();

    dataToSend.append("date_creation", Date.now().toString())
    
    Object.keys(formData).forEach(key => {
      dataToSend.append(key, formData[key]);
    });

    files.forEach((file) =>
      dataToSend.append(file.type, file.file)
    );

    if (files.length < 3) {
      // Don't proceed with submission
      return;
    };
    
    dispatch(addEtudiant(dataToSend))
      .unwrap()
      .then(() => {
        props.next(); // success, go to next step
      })
      .catch((err) => {
        console.error("Submission error:", err);
        // Optionally set local error state here
      });

  };

  const options = [
    { value: "photo", label: "Photo" },
    { value: "cin_recto", label: "CIN recto" },
    { value: "cin_verso", label: "CIN verso" },
  ];

  const availableOptions = options.filter(opt => 
    !files.some(file => file.type === opt.value)
  );

  const handleFileChange = (e) => {
    if (e.target.files.length > 0 && selectedFileType!="") {
      setFiles([...files, { type: selectedFileType, file: e.target.files[0] }]);
      setFileInputValue("")
    }
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  useEffect(() => {
    reset(formData)
  }, [formData]);
  
  useEffect(() => {
    if (authUser && authUser.id && authUser.role === "etudiant") {
      if (etudiantInfo && etudiantInfo.id) {
        setFormData({
          ...formData,
          ...etudiantInfo,
          user_id: authUser.id,
          date_naissance: etudiantInfo.date_naissance ? etudiantInfo.date_naissance.split("T")[0] : "",
          dfv_cin: etudiantInfo.dfv_cin ? etudiantInfo.dfv_cin.split("T")[0] : "",
          display1: etudiantInfo.couverture_medicale !== "cnops" && etudiantInfo.couverture_medicale !== "cnss" && etudiantInfo.couverture_medicale !== "amo cnss" && etudiantInfo.couverture_medicale !== "aucun" ? "block" : "none",
          display2: etudiantInfo.handicap ? "block" : "none"
        });

        setFiles([
          { type: "photo", file: etudiantInfo.photo },
          { type: "cin_recto", file: etudiantInfo.cin_recto },
          { type: "cin_verso", file: etudiantInfo.cin_verso }
        ]);
      } else {
        setFormData({
          ...formData,
          user_id: authUser.id
        });
      }

    }
  }, [authUser, etudiantInfo]);

  // useEffect(() => {
  //   const storedData = sessionStorage.getItem("etudiantData");
  //   if (storedData) {
  //     const parsedData = JSON.parse(storedData);
  //     setFormData(parsedData);
  //   }
  //   // reset(formData)
  // }, []);
  

  return (
    <form className="content clearfix" onSubmit={handleSubmit(submitForm)}>
      <Row className="gy-4">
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
                defaultValue={formData.nom} />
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
                defaultValue={formData.nom_ar} />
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
                defaultValue={formData.prenom} />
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
                defaultValue={formData.prenom_ar} />
              {errors.prenom_ar && <span className=" text-danger">هذا الحقل إلزامي</span>}
            </div>
          </div>
        </Col>

        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="lieu_naissance_fr">
            Lieu de naissance
            </label>
            <div className="form-control-wrap">
              <input
                type="text"
                id="lieu_naissance_fr"
                className="form-control"
                {...register('lieu_naissance_fr', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.lieu_naissance_fr} />
              {errors.lieu_naissance_fr && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6" dir="rtl">
          <div className="form-group">
            <label className="form-label" htmlFor="lieu_naissance_ar">
            مكان الازدياد 
            </label>
            <div className="form-control-wrap">
              <input
                dir="rtl"
                type="text"
                id="lieu_naissance_ar"
                className="form-control"
                {...register('lieu_naissance_ar', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.lieu_naissance_ar} />
              {errors.lieu_naissance_ar && <span className="text-danger"> هذا الحقل إلزامي </span>}
            </div>
          </div>
        </Col>

        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="ville_fr">
            Ville de résidence
            </label>
            <div className="form-control-wrap">
              <input
                type="text"
                id="ville_fr"
                className="form-control"
                {...register('ville_fr', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.ville_fr} />
              {errors.ville_fr && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6" dir="rtl">
          <div className="form-group">
            <label className="form-label" htmlFor="ville_ar">
            مدينة الإقامة 
            </label>
            <div className="form-control-wrap">
              <input
                dir="rtl"
                type="text"
                id="ville_ar"
                className="form-control"
                {...register('ville_ar', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.ville_ar} />
              {errors.ville_ar && <span className="text-danger"> هذا الحقل إلزامي </span>}
            </div>
          </div>
        </Col>

        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="adresse_fr">
            Adresse de résidence
            </label>
            <div className="form-control-wrap">
              <input
                type="text"
                id="adresse_fr"
                className="form-control"
                {...register('adresse_fr', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.adresse_fr} />
              {errors.adresse_fr && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6" dir="rtl">
          <div className="form-group">
            <label className="form-label" htmlFor="adresse_ar">
            عنوان الإقامة 
            </label>
            <div className="form-control-wrap">
              <input
                dir="rtl"
                type="text"
                id="adresse_ar"
                className="form-control"
                {...register('adresse_ar', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.adresse_ar} />
              {errors.adresse_ar && <span className="text-danger"> هذا الحقل إلزامي </span>}
            </div>
          </div>
        </Col>

        <Col md="6">
          <label className="form-label">Genre</label>
          <ul className="d-flex flex-wrap g-2">
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="genre"
                  className="custom-control-input"
                  id="masculin"
                  checked={formData.genre === "masculin"}
                  defaultChecked={true}
                  onChange={() => setFormData({ ...formData, genre: "masculin" })} />
                <label className="custom-control-label" htmlFor="masculin">
                  Masculin
                </label>
              </div>
            </li>
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="genre"
                  className="custom-control-input"
                  id="feminin"
                  checked={formData.genre === "feminin"}
                  onChange={() => setFormData({ ...formData, genre: "feminin" })} />
                <label className="custom-control-label" htmlFor="feminin">
                  Féminin
                </label>
              </div>
            </li>
          </ul>
        </Col>
        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="date_naissance">
            Date de naissance
            </label>
            <div className="form-control-wrap">
              <input
                type="date"
                id="date_naissance"
                className="form-control"
                {...register('date_naissance', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.date_naissance} />
              {errors.date_naissance && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>

        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="code_postale">
            Code Postale
            </label>
            <div className="form-control-wrap">
              <input
                type="number"
                id="code_postale"
                className="form-control"
                {...register('code_postale', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.code_postale} />
              {errors.code_postale && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6">
          <label className="form-label">Couverture médicale</label>
          <ul className="d-flex flex-wrap g-2">
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="couverture_medicale"
                  className="custom-control-input"
                  id="cnops"
                  checked={formData.couverture_medicale === "cnops"}
                  defaultChecked
                  onChange={() => setFormData({ ...formData, couverture_medicale: "cnops",display1:"none" })} />
                <label className="custom-control-label" htmlFor="cnops">
                  CNOPS
                </label>
              </div>
            </li>
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="couverture_medicale"
                  className="custom-control-input"
                  id="cnss"
                  checked={formData.couverture_medicale === "cnss"}
                  onChange={() => setFormData({ ...formData, couverture_medicale: "cnss",display1:"none" })} />
                <label className="custom-control-label" htmlFor="cnss">
                  CNSS
                </label>
              </div>
            </li>
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="couverture_medicale"
                  className="custom-control-input"
                  id="amo cnss"
                  checked={formData.couverture_medicale === "amo cnss"}
                  onChange={() => setFormData({ ...formData, couverture_medicale: "amo cnss",display1:"none" })} />
                <label className="custom-control-label" htmlFor="amo cnss">
                  AMO CNSS
                </label>
              </div>
            </li>
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="couverture_medicale"
                  className="custom-control-input"
                  id="aucun"
                  checked={formData.couverture_medicale === "aucun"}
                  onChange={() => setFormData({ ...formData, couverture_medicale: "aucun",display1:"none" })} />
                <label className="custom-control-label" htmlFor="aucun">
                  Aucun
                </label>
              </div>
            </li>
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="couverture_medicale"
                  className="custom-control-input"
                  id="autre"
                  checked={formData.couverture_medicale !== "cnops" && formData.couverture_medicale !== "cnss" && formData.couverture_medicale !== "amo cnss" && formData.couverture_medicale !== "aucun"}
                  onChange={() => setFormData({ ...formData, display1: "block" })} />
                <label className="custom-control-label" htmlFor="autre">
                  Autre
                </label>
              </div>
            </li>
          </ul>
          <div className="form-control-wrap" style={{display:formData.display1}}>
            <input
              type="text"
              id="autre_c"
              className="form-control mt-1"
              {...register('couverture_medicale', { required: true })}
              onChange={(e) => onInputChange(e)} />
              {errors.couverture_medicale && <span className="text-danger"> Ce champ est obligtoire</span>}
          </div>
        </Col>

        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="cne">
            CNE
            </label>
            <div className="form-control-wrap">
              <input
                type="text"
                id="cne"
                className="form-control"
                {...register('cne', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.cne} />
              {errors.cne && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="identifiant_digitale_cs">
            Identifiant digital civil et social
            </label>
            <div className="form-control-wrap">
              <input
                type="number"
                id="identifiant_digitale_cs"
                className="form-control"
                {...register('identifiant_digitale_cs', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.identifiant_digitale_cs} />
              {errors.identifiant_digitale_cs && <span className="text-danger">Ce champ est obligtoire</span>}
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
                defaultValue={formData.cin} />
              {errors.cin && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="dfv_cin">
            Date de fin de validité de CIN
            </label>
            <div className="form-control-wrap">
              <input
                type="date"
                id="dfv_cin"
                className="form-control"
                {...register('dfv_cin', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.dfv_cin} />
              {errors.dfv_cin && <span className="text-danger">Ce champ est obligtoire</span>}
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
                type="number"
                id="tel"
                className="form-control"
                {...register('tel', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.tel} />
              {errors.tel && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="tel_sec">
            Téléphone Secondaire
            </label>
            <div className="form-control-wrap">
              <input
                type="number"
                id="tel_sec"
                className="form-control"
                {...register('tel_sec', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.tel_sec} />
              {errors.tel_sec && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>

        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="tel_fixe">
            Téléphone fixe
            </label>
            <div className="form-control-wrap">
              <input
                type="number"
                id="tel_fixe"
                className="form-control"
                {...register('tel_fixe', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.tel_fixe} />
              {errors.tel_fixe && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="tel_verf">
            Téléphone de verification de l'email
            </label>
            <div className="form-control-wrap">
              <input
                type="number"
                id="tel_verf"
                className="form-control"
                {...register('tel_verf', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.tel_verf} />
              {errors.tel_verf && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>

        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="email">
            E-mail
            </label>
            <div className="form-control-wrap">
              <input
                type="email"
                id="email"
                className="form-control"
                {...register('email', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.email} />
              {errors.email && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="email_mdp">
            Mot de passe
            </label>
            <div className="form-control-wrap">
              <input
                type="password"
                id="email_mdp"
                className="form-control"
                {...register('email_mdp', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.email_mdp} />
              {errors.email_mdp && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>

        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="email_aca">
            Email académique
            </label>
            <div className="form-control-wrap">
              <input
                type="email"
                id="email_aca"
                className="form-control"
                {...register('email_aca', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.email_aca} />
              {errors.email_aca && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="email_aca_mdp">
            Mot de passe académique
            </label>
            <div className="form-control-wrap">
              <input
                type="password"
                id="email_aca_mdp"
                className="form-control"
                {...register('email_aca_mdp', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.email_aca_mdp} />
              {errors.email_aca_mdp && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>

        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="taille_poids">
            Poids (kg)
            </label>
            <div className="form-control-wrap">
              <input
                type="number"
                id="taille_poids"
                className="form-control"
                {...register('taille_poids', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.taille_poids} />
              {errors.taille_poids && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>
        <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="taille_longueure">
            Taille (cm)
            </label>
            <div className="form-control-wrap">
              <input
                type="number"
                id="taille_longueure"
                className="form-control"
                {...register('taille_longueure', { required: true })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.taille_longueure} />
              {errors.taille_longueure && <span className="text-danger">Ce champ est obligtoire</span>}
            </div>
          </div>
        </Col>

        <Col md="6">
          <label className="form-label">Voulez-vous que nous payions les timbres ?</label>
          <ul className="d-flex flex-wrap g-2">
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="carte_postal"
                  className="custom-control-input"
                  id="oui_ca"
                  checked={formData.carte_postal === 1}
                  defaultChecked={true}
                  onChange={() => setFormData({ ...formData, carte_postal: 1 })} />
                <label className="custom-control-label" htmlFor="oui_ca">
                  Oui
                </label>
              </div>
            </li>
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="carte_postal"
                  className="custom-control-input"
                  id="non_ca"
                  checked={formData.carte_postal === 0}
                  onChange={() => setFormData({ ...formData, carte_postal: 0 })} />
                <label className="custom-control-label" htmlFor="non_ca">
                  Non
                </label>
              </div>
            </li>
          </ul>
        </Col>
        <Col md="6">
          <label className="form-label">Avez-vous un compte bancaire ?</label>
          <ul className="d-flex flex-wrap g-2">
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="compte_bancaire"
                  className="custom-control-input"
                  id="oui_co"
                  checked={formData.compte_bancaire === 1}
                  defaultChecked={true}
                  onChange={() => setFormData({ ...formData, compte_bancaire: 1 })} />
                <label className="custom-control-label" htmlFor="oui_co">
                  Oui
                </label>
              </div>
            </li>
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="compte_bancaire"
                  className="custom-control-input"
                  id="non_co"
                  checked={formData.compte_bancaire === 0}
                  onChange={() => setFormData({ ...formData, compte_bancaire: 0 })} />
                <label className="custom-control-label" htmlFor="non_co">
                  Non
                </label>
              </div>
            </li>
          </ul>
        </Col>
        <Col md="6">
          <label className="form-label">Etes-vous handicap ?</label>
          <ul className="d-flex flex-wrap g-2">
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="handicap"
                  className="custom-control-input"
                  defaultChecked={true}
                  id="non_h"
                  checked={formData.handicap === null || formData.handicap === ""}
                  onChange={() => setFormData({ ...formData, handicap: null,display2:"none" })} />
                <label className="custom-control-label" htmlFor="non_h">
                  Non
                </label>
              </div>
            </li>
            <li>
              <div className="custom-control custom-radio">
                <input
                  type="radio"
                  name="handicap"
                  className="custom-control-input"
                  id="oui_h"
                  checked={formData.handicap !== null && formData.handicap !== ""}
                  onChange={() => setFormData({ ...formData, display2: "block" })} />
                <label className="custom-control-label" htmlFor="oui_h">
                  Oui
                </label>
              </div>
            </li>
          </ul>
          <div className="form-control-wrap" style={{display:formData.display2}}>
            <input
              type="text"
              id="handicap"
              className="form-control mt-1"
              placeholder="Type d'hendicap"
              {...register('handicap', formData.display2==="none"?"":{"required":true})}
              onChange={(e) => onInputChange(e)} />
              {errors.handicap && <span className="text-danger"> Ce champ est obligtoire</span>}
          </div>
        </Col>

        <h5>Ajouter vos documents</h5>
        <Col md="6">
          <div className="form-group">
            <label htmlFor="document-type" className="form-label">
              Type de document
            </label>
            <div className="form-control-wrap">
              <select 
                id="document-type"
                className="form-control"
                value={selectedFileType}
                onChange={(e) => e.target.value!=""?setSelectedFileType(e.target.value):""}
                >
                  <option value="" > Sélectionner un document ...</option>
                {availableOptions.map((opt, i) => (
                  <option value={opt.value} key={i}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </Col>
        <Col sm="6">
          <div className="form-group">
            <label className="form-label">Document</label>
            <div className="form-control-wrap">
                <input
                  type="file"
                  className="form-control"
                  value={fileInputValue}
                  disabled={files.length >= 3}
                  onChange={handleFileChange}
              />
            </div>
          </div>
        </Col>
  
        <Col md="12">
            <div className="uploaded-files">
              {files.map((file, index) => {
                const option = options.find(opt => opt.value === file.type);
                return (
                  <div key={index} className="uploaded-file">
                    <Icon name="file-text" />
                    <span>{option ? option.label : file.type} - {file.file.name || file.file}</span>
                    <Button color="link" onClick={() => removeFile(index)}>
                      <Icon name="trash" />
                    </Button>
                  </div>
                );
              })}
              {isSubmitted && (files.length === 0 || files.length<3) && <span className="text-danger">Télécharger tous les documents</span>}
            </div>
          </Col>

        {/* <Col md="6">
          <div className="form-group">
            <label className="form-label" htmlFor="prénom">
              Prénom
            </label>
            <div className="form-control-wrap">
              <input
                type="text"
                id="photo"
                className="form-control"
                {...register('photo', {
                  required: true,
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "text-danger email address",
                  },
                })}
                onChange={(e) => onInputChange(e)}
                defaultValue={formData.email} />
              {errors.email && errors.email.type === "required" && (
                <span className="text-danger">Ce champ est obligtoire</span>
              )}
              {errors.email && errors.email.type === "pattern" && (
                <span className="text-danger">{errors.email.message}</span>
              )}
            </div>
          </div>
        </Col>
        */}
      </Row>
      <div className="actions clearfix">
        <ul>
          <li>
            <Button color="primary" type="submit">
              Next
            </Button>
          </li>
        </ul>
      </div>
    </form>
  );
};

export default PersonnalInfo;
