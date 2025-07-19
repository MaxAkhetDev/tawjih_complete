import React, { useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { Row, Col,  Label, Form } from "reactstrap";
import { useForm } from "react-hook-form";
import { Button, Icon } from "../../components/Component";
import { useDispatch, useSelector } from "react-redux";
import { addArticle } from "../Slices/articleSlice";
import Swal from "sweetalert2";
import Dropzone from "react-dropzone";


const ArticleForm = ({ alter, id }) => {


const {  reset, register, watch, handleSubmit, formState: { errors } } = useForm();
const [formData, setFormData] = useState({
    titre: "",
    created_at: "",
    image: "",
    contenu: "",
});
const formulaire=useRef()
useEffect(() => {
    reset(formData)
    console.log(formData);

}, [formData]);
const dispatch=useDispatch();

const onFormSubmit = (e) => {
    console.log(e);
    dispatch(addArticle(e))
    // reset(formData)
    
    // formulaire.reset();
    Swal.fire({
        icon: "success",
        title: "Bon travail",
        text: "Votre article a été ajouté",
        focusConfirm: false,
    });
    

};
const formClass = classNames({
    "form-validate": true,
    "is-alter": alter,
});
// const password = useRef()

// const [passState, setPassState] = useState(false);

// const password_confirmation = useRef()
// password.current = watch("password");

const onInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });    
};

    <React.Fragment>
        <Form className={formClass} onSubmit={handleSubmit(onFormSubmit)}>
            <Row className="g-gs">
            <Col md="6">
                <div className="form-group">
                <Label className="form-label" htmlFor="fv-full-name">
                    Titre
                </Label>
                <div className="form-control-wrap">
                    <input
                    defaultValue={formData.titre}
                    type="text"
                    // id="fv-full-name"
                    {...register('titre', { required: true })}
                    onChange={(e) => onInputChange(e)}
                    className="form-control" />
                    {errors.titre && <span className="invalid">Ce champs est obligatoire</span>}
                </div>
                </div>
            </Col>
            {/* <Col sm="6">
                <label className="form-label">Zone de dépôt des pièces jointes (images, documents)</label>
                <Dropzone onDrop={(acceptedFiles) => handleDropChange(acceptedFiles, setFiles)}>
                    {({ getRootProps, getInputProps }) => (
                    <section>
                        <div {...getRootProps()} className="dropzone upload-zone dz-clickable">
                        <input {...getInputProps()} />
                        {documents.length === 0 && (
                            <div className="dz-message">
                            <span className="dz-message-text">Glisser et déposer le fichier</span>
                            <span className="dz-message-or">ou</span>
                            <Button color="primary">SÉLECTIONNER</Button>
                            </div>
                        )}
                        {documents.map((doc) => (
                            <div
                            key={doc.name}
                            className="dz-preview dz-processing dz-image-preview dz-error dz-complete"
                            >
                            <div className="dz-image">
                                <img src={doc.preview} alt="preview" />
                            </div>
                            </div>
                        ))}
                        </div>
                    </section>
                    )}
                </Dropzone>
            </Col> */}
            <Col md="12">
                <div className="form-group">
                <Button color="primary" size="lg">
                    Enregistrer
                </Button>
                </div>
            </Col>
            </Row>
        </Form>
    </React.Fragment>
}
export default ArticleForm;