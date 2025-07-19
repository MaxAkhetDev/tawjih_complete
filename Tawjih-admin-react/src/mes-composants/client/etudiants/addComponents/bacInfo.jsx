import React, { useEffect, useState} from "react";
import DatePicker from "react-datepicker";
import { Controller, useForm } from "react-hook-form";
import { Row, Col, Button } from "reactstrap";
import { Icon } from "../../../../components/Component";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { addBacnotes } from "../../../Slices/bacnoteSlice";

const BacInfo = (props) => {
  const [files, setFiles] = useState([]);
  const dispatch=useDispatch()
  const [selectedFileType, setSelectedFileType] = useState("");
  const [fileInputValue, setFileInputValue] = useState("");
  
  const {idEtud}=useSelector(st=>st.etudiant)
  
  const {bacnote}=useSelector(st=>st.bacnote)

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitted },
    control,
    setValue
  } = useForm({
    defaultValues: {
      etab_type: "public",
      option: "arabe",
      bac_Type: "normal",
    }
  });

   const options = [
    { value: "attestation_bac", label: "Attestation original du baccalaureat" },
    { value: "attestation_bac_digital", label: "Attestation digital du baccalaureat" },
    { value: "releve_note_national", label: "Relevé de note de l'examen national" },
    { value: "releve_note_regional", label: "Relevé de note de l'examen régional" },
    { value: "releve_note_s1_2bac", label: "Relevé de note du 1er semestre / 2ème bac" },
    { value: "releve_note_s2_2bac", label: "Relevé de note du 2ème semestre / 2ème bac" },
    { value: "releve_note_s1_1bac", label: "Relevé de note du 1er semestre / 1er bac" },
    { value: "releve_note_s2_1bac", label: "Relevé de note du 2ème semestre / 1er bac" },
  ];


  useEffect(() => {
    if (bacnote) {
      Object.entries(bacnote).forEach(([key, value]) => {
        setValue(key, value);
      });

      
    }
  }, [bacnote, setValue]);

  useEffect(() => {
    if (bacnote) {
      const initialFiles = options
        .filter(opt => bacnote[`${opt.value}_url`])
        .map(opt => ({
          type: opt.value,
          file: {
            name: bacnote[`${opt.value}_url`].split('/').pop(),
            url: bacnote[`${opt.value}_url`],
          },
          fromServer: true, // flag to distinguish preloaded files if needed
        }));

      setFiles(initialFiles);
    }
  }, [bacnote]);

  
  useEffect(() => {
    console.log("Files updated:", files);
    
  }, [files]);


  const submitForm = async (data) => {
    const dataToSend = new FormData();

    Object.keys(data).forEach(key => {
      dataToSend.append(key, data[key]);
    });

    files.forEach(file => {
      dataToSend.append(file.type, file.file);
    });

    dataToSend.append("etudiant_id", idEtud);

    if (files.length < 8) {
      return;
    }

    try {
      const result = await dispatch(addBacnotes(dataToSend));

      // Optional: check for success/failure here
      if (addBacnotes.fulfilled.match(result)) {
        props.next(); // Move to next step only on success
      } else {
        console.error("Failed to save bacnote:", result.error);
      }
    } catch (err) {
      console.error("Dispatch error:", err);
    }
  };
  
  const handleFileChange = (e) => {
    if (e.target.files.length > 0 && selectedFileType!="") {
      setFiles([...files, { type: selectedFileType, file: e.target.files[0] }]);
      setFileInputValue("")
    }
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

 
  const availableOptions = options.filter(opt => 
    !files.some(file => file.type === opt.value)
  );
  
    return (
      <form className="content clearfix" onSubmit={handleSubmit(submitForm)}>
        <Row className="gy-4">
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="annee_1bac">
              Année scolaire 1<sup>er</sup> bac
              </label>
              <div className="form-control-wrap">
              <Controller
                name="annee_1bac"
                control={control}
                rules={{ required: true }}
                defaultValue={new Date()}
                render={({ field }) => (
                  <DatePicker
                    {...field}
                    selected={field.value}
                    onChange={(date) => field.onChange(date?.getFullYear())}
                    dateFormat="yyyy"
                    showYearPicker
                    yearItemNumber={15}
                    className="form-control date-picker"
                  />
                )}
              />
              {errors.annee_1bac && <span className="text-danger">Ce champ est obligatoire</span>}
              </div>
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="annee_2bac">
              Année scolaire 2<sup>ème</sup> bac
              </label>
              <div className="form-control-wrap">
              <Controller
                name="annee_2bac"
                control={control}
                defaultValue={new Date()}
                rules={{ required: true }}
                render={({ field }) => (
                  <DatePicker
                    {...field}
                    selected={field.value}
                    onChange={(date) => field.onChange(date?.getFullYear())}
                    dateFormat="yyyy"
                    showYearPicker
                    yearItemNumber={15}
                    className="form-control date-picker"
                  />
                )}
              />
              {errors.annee_2bac && <span className="text-danger">Ce champ est obligatoire</span>}
              </div>
            </div>
          </Col>
  
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="filiere_1bac">
              Filière 1<sup>er</sup> bac
              </label>
              <div className="form-control-wrap">
                <input
                  type="text"
                  id="filiere_1bac"
                  className="form-control"
                  {...register('filiere_1bac', { required: true })} />
                {errors.filiere_1bac && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="filiere_2bac">
              Filière 2<sup>ème</sup> bac
              </label>
              <div className="form-control-wrap">
                <input
                  type="text"
                  id="filiere_2bac"
                  className="form-control"
                  {...register('filiere_2bac', { required: true })}
                   />
                {errors.filiere_2bac && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
          
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="etab_nom_1bac">
              Etablissement 1<sup>er</sup> bac
              </label>
              <div className="form-control-wrap">
                <input
                  type="text"
                  id="etab_nom_1bac"
                  className="form-control"
                  {...register('etab_nom_1bac', { required: true })}
                   />
                {errors.etab_nom_1bac && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="etab_nom_2bac">
              Etablissement 2<sup>ème</sup> bac
              </label>
              <div className="form-control-wrap">
                <input
                  type="text"
                  id="etab_nom_2bac"
                  className="form-control"
                  {...register('etab_nom_2bac', { required: true })}
                   />
                {errors.etab_nom_2bac && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>

          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="etab_adresse">
              Adresse d'établissement du 2<sup>ème</sup> bac
              </label>
              <div className="form-control-wrap">
                <input
                  type="text"
                  id="etab_adresse"
                  className="form-control"
                  {...register('etab_adresse', { required: true })}
                   />
                {errors.etab_adresse && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
          <Col md="6">
            <label className="form-label">Type d'établissement du 2<sup>ème</sup> bac</label>
            <div className="form-control-wrap">
              <ul className="d-flex flex-wrap g-2">
                <li>
                  <div className="custom-control custom-radio">
                    <input
                      type="radio"
                      className="custom-control-input"
                      id="public"
                      value="public"
                      {...register("etab_type", { required: "Ce champ est obligatoire" })}
                      defaultChecked
                    />
                    <label className="custom-control-label" htmlFor="public">
                      Public
                    </label>
                  </div>
                </li>
                <li>
                  <div className="custom-control custom-radio">
                    <input
                      type="radio"
                      className="custom-control-input"
                      id="privé"
                      value="privé"
                      {...register("etab_type")}
                    />
                    <label className="custom-control-label" htmlFor="privé">
                      Privée
                    </label>
                  </div>
                </li>
              </ul>
              {errors.etab_type && (
                <span className="text-danger">{errors.etab_type.message}</span>
              )}
            </div>
          </Col>

          <Col md="6">
            <label className="form-label">Option du baccalaureat</label>
            <ul className="d-flex flex-wrap g-2">
              <li>
                <div className="custom-control custom-radio">
                  <input
                    type="radio"
                    className="custom-control-input"
                    id="arabe"
                    value="arabe"
                    defaultChecked
                    {...register("option",{required:true})} />
                  <label className="custom-control-label" htmlFor="arabe">
                    arabe
                  </label>
                </div>
              </li>
              <li>
                <div className="custom-control custom-radio">
                  <input
                    type="radio"
                    className="custom-control-input"
                    id="français"
                    value="français"
                    {...register("option")} />
                  <label className="custom-control-label" htmlFor="français">
                    Français
                  </label>
                </div>
              </li>
              <li>
                <div className="custom-control custom-radio">
                  <input
                    type="radio"
                    className="custom-control-input"
                    id="anglais"
                    value="anglais"
                    {...register("option")}  />
                  <label className="custom-control-label" htmlFor="anglais">
                    Anglais
                  </label>
                </div>
              </li>
            </ul>
            {errors.option && (
                <span className="text-danger">{errors.option.message}</span>
              )}
          </Col>
          <Col md="6">
            <label className="form-label">Type du baccalaureat</label>
            <div className="form-control-wrap">
              <ul className="d-flex flex-wrap g-2">
                <li>
                  <div className="custom-control custom-radio">
                    <input
                      type="radio"
                      className="custom-control-input"
                      id="normal"
                      value="normal"
                      {...register("bac_type", { required: true })}
                      defaultChecked
                    />
                    <label className="custom-control-label" htmlFor="normal">
                      Normal
                    </label>
                  </div>
                </li>
                <li>
                  <div className="custom-control custom-radio">
                    <input
                      type="radio"
                      className="custom-control-input"
                      id="libre"
                      value="libre"
                      {...register("bac_type")}
                    />
                    <label className="custom-control-label" htmlFor="libre">
                      libre
                    </label>
                  </div>
                </li>
              </ul>
              {errors.etab_type && (
                <span className="text-danger">Ce champ est obligtoire</span>
              )}
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="moy_regional">
              Moyenne de l'examan régional
              </label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="moy_regional"
                  className="form-control"
                  {...register('moy_regional', { required: true })}
                   />
                {errors.moy_regional && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>

          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="moy_general_cc_1bac">
              Moyenne general des contrôles continus du 1<sup>er</sup> bac
              </label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="moy_general_cc_1bac"
                  className="form-control"
                  {...register('moy_general_cc_1bac', { required: true })}
                   />
                {errors.moy_regional_1bac && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="moy_cc_s1_2bac">
              Moyenne des contrôles continus du 1<sup>er</sup>semestre / 2<sup>ème</sup> bac
              </label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="moy_cc_s1_2bac"
                  className="form-control"
                  {...register('moy_cc_s1_2bac', { required: true })}
                   />
                {errors.moy_cc_s1_2bac && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>

          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="note_ar_regional">
              Note régional de l'arabe
              </label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="note_ar_regional"
                  className="form-control"
                  {...register('note_ar_regional', { required: true })}
                   />
                {errors.note_ar_regional && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="note_fr_regional">
              Note régional du français
              </label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="note_fr_regional"
                  className="form-control"
                  {...register('note_fr_regional', { required: true })}
                   />
                {errors.note_fr_regional && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>

          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="note_cc_math">
              Moyenne des contrôles continus du math (1<sup>er</sup>semestre / 2<sup>ème</sup>bac)
              </label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="note_cc_math"
                  className="form-control"
                  {...register('note_cc_math', { required: true })}
                   />
                {errors.note_cc_math && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="note_cc_pc">
              Moyenne des contrôles continus du physique-chimie (1<sup>er</sup>semestre / 2<sup>ème</sup>bac)
              </label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="note_cc_pc"
                  className="form-control"
                  {...register('note_cc_pc', { required: true })}
                   />
                {errors.note_cc_pc && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
          
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="note_cc_fr">
              Moyenne des contrôles continus du français (1<sup>er</sup>semestre / 2<sup>ème</sup>bac)
              </label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="note_cc_fr"
                  className="form-control"
                  {...register('note_cc_fr', { required: true })}
                  />
                {errors.note_cc_fr && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="note_cc_ang">
              Moyenne des contrôles continus de l'anglais (1<sup>er</sup>semestre / 2<sup>ème</sup>bac)
              </label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="note_cc_ang"
                  className="form-control"
                  {...register('note_cc_ang', { required: true })}
                   />
                {errors.note_cc_ang && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
          
          <Col md="6">
            <div className="form-group">
              <label className="form-label" htmlFor="note_cc_sp">
              Moyenne des contrôles continus de l'éducation physique (1<sup>er</sup>semestre / 2<sup>ème</sup>bac)
              </label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="note_cc_sp"
                  className="form-control"
                  {...register('note_cc_sp', { required: true })}
                   />
                {errors.note_cc_sp && <span className="text-danger">Ce champ est obligtoire</span>}
              </div>
            </div>
          </Col>
        </Row>
        
        <Row className="gy-4 mt-3">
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
                onChange={(e) => e.target.value!="" ?setSelectedFileType(e.target.value):""}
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
                  <span>{option ? option.label : file.type} - {file.file.name}</span>
                  <Button color="link" onClick={() => removeFile(index)}>
                    <Icon name="trash" />
                  </Button>
                </div>
              );
            })}
            {isSubmitted && (files.length === 0 || files.length<8) && <span className="text-danger">Télécharger tous les documents</span>}
          </div>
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
    );
};
  
export default BacInfo;